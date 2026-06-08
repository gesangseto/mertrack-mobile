# ==============================================================================
# ATURAN STANDAR REACT NATIVE (Mencegah Crash Saat Aplikasi Dirilis)
# ==============================================================================

# Menjaga agar class bawaan React Native tidak diacak atau dihapus oleh ProGuard
-keep class com.facebook.react.** { *; }
-keep class com.facebook.soloader.** { *; }
-keep class com.facebook.jni.** { *; }
-keep class com.facebook.fresco.** { *; }
-keep class com.facebook.imagepipeline.** { *; }
-keep class com.facebook.imageutils.** { *; }
-keep class com.facebook.drawee.** { *; }
-keep class com.facebook.fbjni.** { *; }

# Menjaga kompatibilitas dengan arsitektur Fabric dan TurboModules (React Native Baru)
-keep class com.facebook.react.fabric.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# Menjaga agar anotasi penting React Native tidak hilang saat build
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod

# Mencegah error pada module internal Java Native Interface (JNI)
-keepclassmembers class * {
    @com.facebook.react.bridge.ReactMethod *;
    @com.facebook.react.bridge.DoNotStrip *;
    @com.facebook.common.internal.DoNotStrip *;
}

# ==============================================================================
# ATURAN MESIN JAVASCRIPT (Hermes / JSC)
# ==============================================================================

# Jika Anda menggunakan mesin Hermes (Standar React Native modern)
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.hermes.instrumentation.** { *; }

# Jika Anda menggunakan mesin JSC (JavaScriptCore - React Native lama)
-keep class org.webkit.android.jsc.** { *; }

# ==============================================================================
# ATURAN UNTUK LIBRARY PIHAK KETIGA YANG ANDA GUNAKAN
# ==============================================================================

# OkHttp & Okio (Digunakan oleh Axios / Fetch Network)
-dontwarn okhttp3.**
-dontwarn okio.**
-keep class okhttp3.** { *; }
-dontwarn javax.annotation.**
-dontwarn org.conscrypt.**

# React Native Safe Area Context & Screens (Penting untuk layout UI)
-keep class com.th3rdwave.safeareacontext.** { *; }
-keep class com.swmansion.rnscreens.** { *; }

# React Native Vector Icons
-keep class com.oblador.vectoricons.** { *; }

# React Native Camera (Jika Anda masih mempertahankan library ini sementara waktu)
-keep class org.reactnative.camera.** { *; }
-dontwarn org.reactnative.camera.**
