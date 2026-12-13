# R8 Obfuscation + Keep Rules for JK Store Native Bridge, Background Push, Biometrics & Firebase
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepclassmembers class com.jkstore.app.MainActivity$NativeAppBridge {
    public *;
}
-keep class com.jkstore.app.JKPushWorker { *; }
-keep class com.jkstore.app.JKBootReceiver { *; }
-keep class com.jkstore.app.JKPushAlarmReceiver { *; }
-keep class com.jkstore.app.JKStoreWidgetProvider { *; }
-keep class androidx.work.** { *; }
-keep class androidx.biometric.** { *; }
-keep class androidx.credentials.** { *; }
-keep class com.google.android.libraries.identity.googleid.** { *; }
-keep class com.google.android.gms.** { *; }
-keep class com.google.firebase.** { *; }
-keep class androidx.webkit.** { *; }
-keep class kotlinx.coroutines.** { *; }
-dontwarn com.google.android.gms.**
-dontwarn androidx.credentials.**
-dontwarn com.google.firebase.**
-dontwarn org.codehaus.mojo.animal_sniffer.IgnoreJRERequirement
