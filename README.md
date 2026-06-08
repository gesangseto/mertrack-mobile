## Requirement:

1. Nodejs 22.11.0
2. Java 17

## Step 1: Start Metro

# Using npm

npm start

## Step 2: Build and run your app

# Using npm

npm run android

# Generate Keystore (Sekali Saja)

1. Jalankan di CMD:
   keytool -genkeypair ^
   -v ^
   -keystore mertrack-release.keystore ^
   -alias mertrack ^
   -keyalg RSA ^
   -keysize 2048 ^
   -validity 10000
2. File akan terbentuk:
   mertrack-release.keystore
3. Pindahkan ke:
   android/app/mertrack-release.keystore
4. Buat File android/gradle.properties dengan isi:
   MYAPP_UPLOAD_STORE_FILE=mertrack-release.keystore
   MYAPP_UPLOAD_KEY_ALIAS=mertrack
   MYAPP_UPLOAD_STORE_PASSWORD=passwordanda
   MYAPP_UPLOAD_KEY_PASSWORD=passwordanda
5. Edit android/app/build.gradle
   signingConfigs {
   release {
   if (project.hasProperty('MYAPP_UPLOAD_STORE_FILE')) {
   storeFile file(MYAPP_UPLOAD_STORE_FILE)
   storePassword MYAPP_UPLOAD_STORE_PASSWORD
   keyAlias MYAPP_UPLOAD_KEY_ALIAS
   keyPassword MYAPP_UPLOAD_KEY_PASSWORD
   }
   }
   }
   buildTypes {
   release {
   signingConfig signingConfigs.release
   minifyEnabled false
   shrinkResources false
   }
   }

## BUILD

1. cd android && ./gradlew clean
2. ./gradlew assembleRelease
3. Output: android/app/build/outputs/apk/release/app-release.apk
4. Install: adb install -r android\app\build\outputs\apk\release\app-release.apk
