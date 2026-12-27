package com.hem7.avenjer;

import android.app.Activity;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Bundle;
import android.provider.MediaStore.Images.Media;
import android.util.Base64;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.*;
import java.io.*;

public final class GameActivity extends Activity {
    private WebView game;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        game = new WebView(this);
        game.setBackgroundColor(0xff050916);
        setContentView(game);
        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return true;
            }
        });
        game.addJavascriptInterface(new Photos(), "Hem7Android");
        try (InputStream html = getAssets().open("index.html")) {
            ByteArrayOutputStream bytes = new ByteArrayOutputStream();
            byte[] buffer = new byte[8192];
            int count;
            while ((count = html.read(buffer)) != -1) bytes.write(buffer, 0, count);
            game.loadDataWithBaseURL("https://game.invalid/", bytes.toString("UTF-8"), "text/html", null, null);
        } catch (IOException e) {
            throw new IllegalStateException(e);
        }
    }

    @Override public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (!focus) return;
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController bars = getWindow().getInsetsController();
            bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            bars.hide(WindowInsets.Type.systemBars());
        } else {
            game.setSystemUiVisibility(android.view.View.SYSTEM_UI_FLAG_FULLSCREEN
                | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    @Override protected void onPause() { game.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); game.onResume(); }
    @Override protected void onDestroy() { game.destroy(); super.onDestroy(); }

    public final class Photos {
        @JavascriptInterface public boolean savePhoto(String png) {
            if (png == null || !png.startsWith("iVBORw0KGgo") || png.length() > 16000000) return false;
            ContentValues values = new ContentValues();
            values.put(Media.DISPLAY_NAME, "hem7-" + System.currentTimeMillis() + ".png");
            values.put(Media.MIME_TYPE, "image/png");
            values.put(Media.RELATIVE_PATH, "Pictures/Hem7");
            values.put(Media.IS_PENDING, 1);
            Uri uri = null;
            try {
                uri = getContentResolver().insert(Media.EXTERNAL_CONTENT_URI, values);
                if (uri == null) return false;
                try (OutputStream out = getContentResolver().openOutputStream(uri)) {
                    out.write(Base64.decode(png, Base64.DEFAULT));
                }
                values.clear();
                values.put(Media.IS_PENDING, 0);
                if (getContentResolver().update(uri, values, null, null) == 1) return true;
            } catch (IOException | RuntimeException e) {
                android.util.Log.w("Hem7", "PNG", e);
            }
            if (uri != null) getContentResolver().delete(uri, null, null);
            return false;
        }
    }
}
