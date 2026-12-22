package io.github.michaelw3.labelstudio;

import android.nfc.NfcAdapter;
import android.nfc.Tag;
import android.nfc.tech.IsoDep;
import android.os.Bundle;
import android.util.Base64;
import android.view.WindowManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.IOException;

/**
 * Battery-free NFC labels: Santek EZ Sign, four colors. The label is powered by the phone, so everything happens while the two touch.
 * Command set as published by the open-source projects ezsign-nfc (Copyright (c) 2026 Kevin Gomez, MIT License) and
 * ezsign-nfc-tools (Copyright (c) 2026 KOBAYASHI Jun, MIT License).
 */
@CapacitorPlugin(name = "NfcLabel")
public class NfcLabelPlugin extends Plugin implements NfcAdapter.ReaderCallback {

    private static final byte[] SELECT = hex("00A4040007D2760000850101");
    private static final byte[] VERIFY = hex("002000010420091210");
    private static final byte[] INFO = hex("00D1000000");
    private static final byte[] REFRESH = hex("F0D4858000");
    private static final byte[] POLL = hex("F0DE000001");
    private static final int CHUNK = 250;

    private PluginCall waiting; // the read or write the user is holding the phone for
    private byte[] frame; // null while only reading
    private String wanted; // write only to the label with this number

    private static byte[] hex(String s) {
        byte[] b = new byte[s.length() / 2];
        for (int i = 0; i < b.length; i++) b[i] = (byte) Integer.parseInt(s.substring(2 * i, 2 * i + 2), 16);
        return b;
    }

    private static String toHex(byte[] b, int from, int len) {
        StringBuilder s = new StringBuilder();
        for (int i = from; i < from + len && i < b.length; i++) s.append(String.format("%02X", b[i] & 0xFF));
        return s.toString();
    }

    @PluginMethod
    public void status(PluginCall call) {
        NfcAdapter a = NfcAdapter.getDefaultAdapter(getContext());
        JSObject r = new JSObject();
        r.put("supported", a != null);
        r.put("enabled", a != null && a.isEnabled());
        call.resolve(r);
    }

    /** Waits for a label and returns its number and screen details. */
    @PluginMethod
    public void read(PluginCall call) {
        begin(call, null, null);
    }

    /** Waits for the label with number "uid", then sends "frame" (base64) and waits until it is redrawn. */
    @PluginMethod
    public void write(PluginCall call) {
        String f = call.getString("frame");
        if (f == null) {
            call.reject("frame missing", "FAILED");
            return;
        }
        begin(call, Base64.decode(f, Base64.DEFAULT), call.getString("uid"));
    }

    @PluginMethod
    public void cancel(PluginCall call) {
        stop("CANCELLED", "cancelled");
        call.resolve();
    }

    private void begin(PluginCall call, byte[] data, String uid) {
        stop("CANCELLED", "replaced");
        NfcAdapter a = NfcAdapter.getDefaultAdapter(getContext());
        if (a == null || !a.isEnabled()) {
            call.reject("NFC is off", a == null ? "NO_NFC" : "NFC_OFF");
            return;
        }
        synchronized (this) {
            waiting = call;
            frame = data;
            wanted = uid;
        }
        getActivity().runOnUiThread(() -> {
            getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            Bundle o = new Bundle();
            o.putInt(NfcAdapter.EXTRA_READER_PRESENCE_CHECK_DELAY, 5000);
            a.enableReaderMode(getActivity(), this, NfcAdapter.FLAG_READER_NFC_A | NfcAdapter.FLAG_READER_SKIP_NDEF_CHECK, o);
        });
    }

    private synchronized PluginCall take() {
        PluginCall c = waiting;
        waiting = null;
        frame = null;
        return c;
    }

    private void readerOff() {
        getActivity().runOnUiThread(() -> {
            NfcAdapter a = NfcAdapter.getDefaultAdapter(getContext());
            if (a != null) a.disableReaderMode(getActivity());
            getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        });
    }

    private void stop(String code, String message) {
        PluginCall c = take();
        if (c == null) return;
        readerOff();
        c.reject(message, code);
    }

    @Override
    protected void handleOnPause() {
        super.handleOnPause();
        stop("CANCELLED", "the app was closed");
    }

    private void step(String stage, int done, int total) {
        JSObject e = new JSObject();
        e.put("stage", stage);
        e.put("done", done);
        e.put("total", total);
        notifyListeners("step", e);
    }

    private static boolean ok(byte[] r) {
        return r.length >= 2 && r[r.length - 2] == (byte) 0x90 && r[r.length - 1] == 0;
    }

    private static byte[] send(IsoDep t, byte[] cmd, String what) throws IOException, Refused {
        byte[] r = t.transceive(cmd);
        if (!ok(r)) throw new Refused(what + " " + toHex(r, 0, r.length));
        return r;
    }

    private static class Refused extends Exception {

        Refused(String m) {
            super(m);
        }
    }

    /** Runs on Android's own NFC thread, so it may take as long as the label needs. */
    @Override
    public void onTagDiscovered(Tag tag) {
        byte[] data;
        String uid;
        synchronized (this) {
            if (waiting == null) return;
            data = frame;
            uid = wanted;
        }
        IsoDep t = IsoDep.get(tag);
        if (t == null) {
            step("other", 0, 0); // some other card or tag: keep waiting
            return;
        }
        try {
            t.connect();
            t.setTimeout(5000);
            JSObject info;
            try {
                info = open(t);
            } catch (Refused e) {
                step("other", 0, 0);
                return;
            }
            if (data == null) {
                finish(info);
                return;
            }
            if (uid != null && !uid.equalsIgnoreCase(info.getString("uid"))) {
                step("wrong", 0, 0);
                return;
            }
            draw(t, data);
            finish(info);
        } catch (Refused e) {
            stop("FAILED", e.getMessage());
        } catch (IOException | RuntimeException e) {
            step("lost", 0, 0); // moved too early: the label starts over when it is touched again
        } finally {
            try {
                t.close();
            } catch (IOException e) {
                // already gone
            }
        }
    }

    private void finish(JSObject result) {
        PluginCall c = take();
        if (c == null) return;
        readerOff();
        c.resolve(result);
    }

    private JSObject open(IsoDep t) throws IOException, Refused {
        send(t, SELECT, "select");
        if (!ok(t.transceive(VERIFY))) {
            pause(300);
            send(t, VERIFY, "verify");
        }
        send(t, SELECT, "select");
        byte[] r = send(t, INFO, "info");
        JSObject o = new JSObject();
        for (int i = 0; i + 2 <= r.length - 2;) { // records: tag, length, value
            int id = r[i] & 0xFF, len = r[i + 1] & 0xFF;
            if (id == 0xA0) o.put("screen", toHex(r, i + 2, len));
            if (id == 0xC1) o.put("uid", toHex(r, i + 2, len));
            i += 2 + len;
        }
        if (o.getString("uid") == null || o.getString("screen") == null) throw new Refused("not an EZ Sign label");
        return o;
    }

    private void draw(IsoDep t, byte[] data) throws IOException, Refused {
        int n = (data.length + CHUNK - 1) / CHUNK;
        for (int k = 0; k < n; k++) {
            int len = Math.min(CHUNK, data.length - k * CHUNK);
            byte[] cmd = new byte[5 + len];
            cmd[0] = (byte) 0xF0;
            cmd[1] = (byte) 0xD2;
            cmd[2] = (byte) (k >> 8);
            cmd[3] = (byte) k;
            cmd[4] = (byte) len;
            System.arraycopy(data, k * CHUNK, cmd, 5, len);
            send(t, cmd, "data");
            step("send", k + 1, n);
        }
        send(t, REFRESH, "refresh");
        long start = System.currentTimeMillis();
        pause(1500);
        int misses = 0;
        while (System.currentTimeMillis() - start < 90000) {
            int s = (int) ((System.currentTimeMillis() - start) / 1000);
            step("draw", s, 28);
            try {
                byte[] r = t.transceive(POLL);
                misses = 0;
                if (ok(r) && r.length > 2 && r[0] == 0) return;
            } catch (IOException e) {
                if (++misses > 3 || !t.isConnected()) throw e;
            }
            pause(500);
        }
        throw new Refused("the label didn't finish redrawing");
    }

    private static void pause(long ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
