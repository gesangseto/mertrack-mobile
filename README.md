## Requirement:

1. Nodejs 22.11.0
2. Java 17

## Build and run your app in device

npm run android

## BUILD to Apk

1. rm -rf android/app/build && rm -rf android/.gradle android/build android/app/build && rm -rf android/app/src/main/assets/index.android.bundle
2. cd android/ && ./gradlew clean && cd ..
3. cd android/ && ./gradlew app:assembleRelease && cd ..

## Install Apk Direct to Android

$ adb install -r android/app/build/outputs/apk/release/app-release.apk <!-- INSTALL APK VIA ADB DRIVER -->
