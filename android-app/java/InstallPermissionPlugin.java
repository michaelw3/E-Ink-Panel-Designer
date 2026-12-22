package io.github.michaelw3.labelstudio;

import android.content.Intent;
import android.net.Uri;
import android.provider.Settings;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * The "install unknown apps" permission, needed once so the app can install its own updates.
 * Android has no dialog for it: the user turns it on in a settings screen, which this opens.
 * Only in the APK from GitHub, not in the Google Play build (see permissions.mjs).
 */
@CapacitorPlugin(name = "InstallPermission")
public class InstallPermissionPlugin extends Plugin {

    private JSObject state() {
        JSObject r = new JSObject();
        r.put("allowed", getContext().getPackageManager().canRequestPackageInstalls());
        return r;
    }

    @PluginMethod
    public void check(PluginCall call) {
        call.resolve(state());
    }

    @PluginMethod
    public void request(PluginCall call) {
        Uri app = Uri.parse("package:" + getContext().getPackageName());
        startActivityForResult(call, new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, app), "returned");
    }

    @ActivityCallback
    private void returned(PluginCall call, ActivityResult result) {
        if (call != null) call.resolve(state());
    }
}
