// Label Studio — Android app bridge.
// In the Android app (Capacitor) there is no Web Bluetooth, so this gives the web app the same
// navigator.bluetooth calls it already uses, built on the native Bluetooth plugin. Native scanning
// always reports signal strength, and labels seen in a scan are connected to directly, with no picker.
import { Capacitor, registerPlugin } from "@capacitor/core";
import { BleClient, ScanMode } from "@capacitor-community/bluetooth-le";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { FileTransfer } from "@capacitor/file-transfer";
import { FileOpener } from "@capawesome-team/capacitor-file-opener";

if (Capacitor.isNativePlatform()) {
  let ready = null;
  const init = () => (ready ||= BleClient.initialize({ androidNeverForLocation: false }));
  const known = new Map(); // label name -> deviceId, from every scan result
  let scanning = false, scanOwner = null;
  const toDV = v => v instanceof DataView ? v : new DataView(v.buffer ? v.buffer.slice(v.byteOffset, v.byteOffset + v.byteLength) : v);

  // WOLINK labels all have the same name, so their address is added: the web app uses it to tell them apart
  const WOLINK = 0xBBAA, WOLINK_SERVICE = "30323032-4c53-4545-4c42-4b4e494c4f57";
  const isWolink = (name, r) => /^WOLINK/i.test(name || "") || !!(r.manufacturerData && r.manufacturerData[WOLINK]) || (r.uuids || []).some(u => u.toLowerCase() === WOLINK_SERVICE);
  const labelName = (name, r) => r.device && !/^easyTag/i.test(name || "") && isWolink(name, r) ? "WOLINK_" + r.device.deviceId.replace(/:/g, "").toUpperCase() : name;

  async function startScan(onResult) {
    await init();
    if (scanning) { try { await BleClient.stopLEScan(); } catch {} }
    scanning = true; scanOwner = onResult;
    await BleClient.requestLEScan({ allowDuplicates: true, scanMode: ScanMode.SCAN_MODE_LOW_LATENCY }, r => {
      const name = labelName(r.localName || (r.device && r.device.name), r);
      if (name && r.device) known.set(name, r.device.deviceId);
      if (scanOwner === onResult) onResult(r, name);
    });
  }
  async function stopScan(owner) { if (scanOwner !== owner) return; scanning = false; scanOwner = null; try { await BleClient.stopLEScan(); } catch {} }

  // find one label by exact name or name prefix, scanning briefly if it hasn't been seen yet
  function findDevice(filters, ms = 10000) {
    const f = (filters && filters[0]) || {};
    const match = n => n && (f.mac ? n.toUpperCase().endsWith(f.mac) : f.name ? n === f.name : f.namePrefix ? n.startsWith(f.namePrefix) : true);
    if (f.name && known.has(f.name)) return Promise.resolve({ deviceId: known.get(f.name), name: f.name });
    if (f.mac) for (const [n, id] of known) if (match(n)) return Promise.resolve({ deviceId: id, name: n });
    return new Promise((resolve, reject) => {
      const owner = (r, n) => { if (match(n)) { clearTimeout(t); stopScan(owner); resolve({ deviceId: r.device.deviceId, name: n }); } };
      const t = setTimeout(() => { stopScan(owner); reject(Object.assign(new Error("Label not found nearby."), { name: "NotFoundError" })); }, ms);
      startScan(owner).catch(e => { clearTimeout(t); reject(e); });
    });
  }

  function makeDevice({ deviceId, name }) {
    const dev = {
      id: deviceId, name,
      gatt: {
        connected: false,
        async connect() {
          await init();
          await BleClient.connect(deviceId, () => { dev.gatt.connected = false; });
          dev.gatt.connected = true;
          try { await BleClient.requestConnectionPriority(deviceId, 1); } catch {} // high priority: faster image upload
          let mtu = 0; try { mtu = await BleClient.getMtu(deviceId); } catch {}
          return {
            mtu,
            async getPrimaryService(service) {
              return {
                async getCharacteristic(ch) {
                  const listeners = [];
                  const c = {
                    value: null,
                    addEventListener(type, fn) { if (type === "characteristicvaluechanged") listeners.push(fn); },
                    async startNotifications() {
                      await BleClient.startNotifications(deviceId, service, ch, v => { c.value = v; listeners.forEach(fn => fn({ target: c })); });
                      return c;
                    },
                    writeValueWithoutResponse: v => BleClient.writeWithoutResponse(deviceId, service, ch, toDV(v)),
                    writeValue: v => BleClient.write(deviceId, service, ch, toDV(v)),
                    writeValueWithResponse: v => BleClient.write(deviceId, service, ch, toDV(v)),
                    readValue: async () => (c.value = await BleClient.read(deviceId, service, ch)),
                  };
                  return c;
                },
              };
            },
          };
        },
        disconnect() { dev.gatt.connected = false; BleClient.disconnect(deviceId).catch(() => {}); },
      },
    };
    return dev;
  }

  const bt = {
    native: true,
    async getAvailability() { try { await init(); return await BleClient.isEnabled(); } catch { return false; } },
    async requestDevice(opts) {
      await init();
      const f = (opts && opts.filters) || [];
      // a specific label (sending): connect straight to it
      if (f[0] && (f[0].name || f[0].mac)) return makeDevice(await findDevice(f));
      // otherwise the native device list
      const d = await BleClient.requestDevice({ namePrefix: f[0] && f[0].namePrefix, optionalServices: opts && opts.optionalServices });
      if (d.name) known.set(d.name, d.deviceId);
      return makeDevice(d);
    },
    async requestLEScan() {
      const owner = (r, name) => {
        if (!name || r.rssi == null || !bt.onadvertisementreceived) return;
        bt.onadvertisementreceived({ name, rssi: r.rssi, device: { id: r.device.deviceId, name }, manufacturerData: new Map(Object.entries(r.manufacturerData || {}).map(([k, v]) => [+k, toDV(v)])), uuids: r.uuids || [] });
      };
      await startScan(owner);
      return { active: true, stop() { this.active = false; stopScan(owner); } };
    },
    onadvertisementreceived: null,
  };
  Object.defineProperty(navigator, "bluetooth", { value: bt, configurable: true });
  // sharing presets, projects and backups through the phone's share sheet
  // (ZIP files, handed over as base64: without an encoding the plugin writes the decoded bytes)
  window.LS_shareFile = async (name, base64, message) => {
    const w = await Filesystem.writeFile({ path: name, data: base64, directory: Directory.Cache });
    await Share.share({ title: "Label Studio", text: message, files: [w.uri], dialogTitle: "Share" });
  };
  // Updates. The APK from GitHub updates itself; in the Google Play build (PLAY=1) the store does it, as Play requires.
  if (__PLAY__) window.LS_update = { store: true };
  else {
    const Perm = registerPlugin("InstallPermission"); // java/InstallPermissionPlugin.java
    const APK = { path: "LabelStudio-update.apk", directory: Directory.Cache };
    Filesystem.deleteFile(APK).catch(() => {}); // left over from the last update
    window.LS_update = {
      async download(url, size, onProgress) {
        const { uri } = await Filesystem.getUri(APK);
        const l = await FileTransfer.addListener("progress", p => { if (p.url === url && size) onProgress(Math.min(1, p.bytes / size)); });
        try { await FileTransfer.downloadFile({ url, path: uri, progress: true }); } finally { l.remove(); }
        if (size && (await Filesystem.stat(APK)).size !== size) throw new Error("incomplete download");
        return uri;
      },
      canInstall: async () => (await Perm.check()).allowed,
      allowInstall: async () => (await Perm.request()).allowed, // opens the settings screen; resolves on return
      // Android checks the signature itself: an APK signed with another key can't replace the app
      install: path => FileOpener.openFile({ path, mimeType: "application/vnd.android.package-archive" }),
    };
  }
  // battery-free NFC labels (java/NfcLabelPlugin.java)
  const Nfc = registerPlugin("NfcLabel");
  window.LS_nfc = {
    status: () => Nfc.status(),
    async run(kind, opts, onStep) { const l = await Nfc.addListener("step", onStep); try { return await Nfc[kind](opts || {}); } finally { l.remove(); } }, // kind: read | write
    cancel: () => Nfc.cancel().catch(() => {}),
  };
  window.LS_NATIVE = true;
  document.documentElement.classList.add("native");
}
