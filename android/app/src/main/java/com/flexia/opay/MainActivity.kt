package com.flexia.opay

import android.annotation.SuppressLint
import android.graphics.Color
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsControllerCompat

// WebView wrapper around the live OPay web app.
// The page sits below the status bar and above the navigation bar, so the camera notch,
// clock, battery icons and gesture bar never overlap the header or the bottom buttons.
class MainActivity : AppCompatActivity() {

    private val appUrl = "https://flexia-website.github.io/opay-static-app/"
    private var webView: WebView? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen() // green splash with logo and coat of arms, before the web page loads
        super.onCreate(savedInstanceState)

        WindowCompat.setDecorFitsSystemWindows(window, true)
        window.statusBarColor = Color.WHITE
        window.navigationBarColor = Color.WHITE
        WindowInsetsControllerCompat(window, window.decorView).apply {
            isAppearanceLightStatusBars = true      // dark clock and battery icons
            isAppearanceLightNavigationBars = true
        }

        val web = WebView(this)
        web.setBackgroundColor(Color.WHITE)
        setContentView(web)
        webView = web

        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            cacheMode = WebSettings.LOAD_DEFAULT
            textZoom = 100 // ignore the phone's font-size setting so the layout is not enlarged
            mediaPlaybackRequiresUserGesture = false
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            useWideViewPort = true
            loadWithOverviewMode = true
        }
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                // Keep the app on its own site; other links are not opened inside the app.
                return !request.url.toString().startsWith("https://flexia-website.github.io/")
            }
        }
        web.webChromeClient = WebChromeClient()
        // Lets the page tint the status bar to match its own background colour.
        web.addJavascriptInterface(StatusBarBridge(), "OPayNative")
        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl(appUrl)
        Updater.check(this) // look for a newer APK once the app starts
    }

    inner class StatusBarBridge {
        @JavascriptInterface
        fun setStatusBar(hex: String) {
            runOnUiThread {
                try {
                    window.statusBarColor = Color.parseColor(hex)
                } catch (_: IllegalArgumentException) {
                    // ignore a bad colour value
                }
            }
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView?.saveState(outState)
    }

    override fun onBackPressed() {
        val web = webView
        if (web != null && web.canGoBack()) web.goBack() else super.onBackPressed()
    }
}
