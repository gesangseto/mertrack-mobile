import { NativeModules, NativeEventEmitter } from 'react-native';

const { BarcodeScanner } = NativeModules;

const emitter = new NativeEventEmitter(BarcodeScanner);

export const addBarcodeListener = callback => {
  return emitter.addListener('onBarcodeScanned', callback);
};

export const removeBarcodeListener = subscription => {
  subscription?.remove();
};

export default {
  addBarcodeListener,
  removeBarcodeListener,
};
