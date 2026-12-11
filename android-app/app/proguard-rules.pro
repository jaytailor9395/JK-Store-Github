# Keep Android WebView JavaScript interfaces & standard support classes
-keepattributes *Annotation*
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
