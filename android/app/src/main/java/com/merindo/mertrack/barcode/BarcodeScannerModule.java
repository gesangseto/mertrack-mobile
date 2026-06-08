package com.merindo.mertrack.barcode;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;
import android.util.Log;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class BarcodeScannerModule extends ReactContextBaseJavaModule {

    private final ReactApplicationContext reactContext;

    public BarcodeScannerModule(
            ReactApplicationContext reactContext
    ) {
        super(reactContext);

        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "BarcodeScanner";
    }

    @Override
    public void initialize() {
        super.initialize();

        try {
            registerScannerReceiver();

            Log.d(
                    "BARCODE_SCANNER",
                    "Receiver Registered"
            );

        } catch (Exception e) {

            Log.e(
                    "BARCODE_SCANNER",
                    e.toString()
            );
        }
    }

    private final BroadcastReceiver scanReceiver =
            new BroadcastReceiver() {

                @Override
                public void onReceive(
                        Context context,
                        Intent intent
                ) {

                    try {

                        if (intent == null)
                            return;

                        String action =
                                intent.getAction();

                        String barcode = null;

                        /*
                         * UROVO
                         */
                        barcode =
                                intent.getStringExtra(
                                        "barcode_string"
                                );

                        /*
                         * Chainway
                         */
                        if (barcode == null) {
                            barcode =
                                    intent.getStringExtra(
                                            "scannerdata"
                                    );
                        }

                        /*
                         * Honeywell
                         */
                        if (barcode == null) {
                            barcode =
                                    intent.getStringExtra(
                                            "data"
                                    );
                        }

                        /*
                         * iData
                         */
                        if (barcode == null) {
                            barcode =
                                    intent.getStringExtra(
                                            "value"
                                    );
                        }

                        /*
                         * Zebra DataWedge
                         */
                        if (barcode == null) {
                            barcode =
                                    intent.getStringExtra(
                                            "com.symbol.datawedge.data_string"
                                    );
                        }

                        if (barcode == null)
                            return;

                        Log.d(
                                "BARCODE_SCANNER",
                                "SCAN = " + barcode
                        );

                        WritableMap map =
                                Arguments.createMap();

                        map.putString(
                                "barcode",
                                barcode
                        );

                        map.putString(
                                "action",
                                action
                        );

                        sendEvent(
                                "onBarcodeScanned",
                                map
                        );

                    } catch (Exception e) {

                        Log.e(
                                "BARCODE_SCANNER",
                                e.toString()
                        );
                    }
                }
            };

    private void registerScannerReceiver() {

        IntentFilter filter =
                new IntentFilter();

        /*
         * UROVO
         */
        filter.addAction(
                "android.intent.ACTION_DECODE_DATA"
        );

        /*
         * Chainway
         */
        filter.addAction(
                "com.android.server.scannerservice.broadcast"
        );

        /*
         * iData
         */
        filter.addAction(
                "android.intent.action.SCANRESULT"
        );

        /*
         * Honeywell
         */
        filter.addAction(
                "com.honeywell.decode.intent.action.EDIT_DATA"
        );

        filter.addAction(
                "com.ehsy.warehouse.action.BARCODE_DATA"
        );

        /*
         * Zebra DataWedge
         */
        filter.addAction(
                "com.symbol.datawedge.data"
        );

        if (Build.VERSION.SDK_INT >= 33) {

            reactContext.registerReceiver(
                    scanReceiver,
                    filter,
                    Context.RECEIVER_NOT_EXPORTED
            );

        } else {

            reactContext.registerReceiver(
                    scanReceiver,
                    filter
            );
        }
    }

    private void sendEvent(
            String eventName,
            WritableMap params
    ) {

        reactContext
                .getJSModule(
                        DeviceEventManagerModule
                                .RCTDeviceEventEmitter.class
                )
                .emit(
                        eventName,
                        params
                );
    }

    @ReactMethod
    public void addListener(
            String eventName
    ) {
    }

    @ReactMethod
    public void removeListeners(
            double count
    ) {
    }

    @Override
    public void invalidate() {

        super.invalidate();

        try {

            reactContext.unregisterReceiver(
                    scanReceiver
            );

        } catch (Exception ignored) {
        }
    }
}