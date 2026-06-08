import React, { useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';

import { Camera } from 'react-native-camera-kit';

const { width, height } = Dimensions.get('window');

const SCAN_WIDTH = 300;
const SCAN_HEIGHT = 180;

export default function CameraScanner({ onScan, onClose }) {
  const lastScanRef = useRef('');
  const scanningRef = useRef(false);

  const handleScan = event => {
    if (scanningRef.current) {
      return;
    }

    const code = event?.nativeEvent?.codeStringValue;

    if (!code) {
      return;
    }

    if (lastScanRef.current === code) {
      return;
    }

    lastScanRef.current = code;
    scanningRef.current = true;

    onScan(code);

    setTimeout(() => {
      scanningRef.current = false;
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <Camera
        style={styles.camera}
        scanBarcode={true}
        onReadCode={handleScan}
      />

      {/* Overlay Gelap */}
      <View pointerEvents="none" style={styles.overlay}>
        {/* atas */}
        <View style={styles.topOverlay} />

        {/* tengah */}
        <View style={styles.middleRow}>
          <View style={styles.sideOverlay} />

          <View style={styles.scanArea}>
            {/* Corner kiri atas */}
            <View style={[styles.corner, styles.topLeft]} />

            {/* Corner kanan atas */}
            <View style={[styles.corner, styles.topRight]} />

            {/* Corner kiri bawah */}
            <View style={[styles.corner, styles.bottomLeft]} />

            {/* Corner kanan bawah */}
            <View style={[styles.corner, styles.bottomRight]} />
          </View>

          <View style={styles.sideOverlay} />
        </View>

        {/* bawah */}
        <View style={styles.bottomOverlay}>
          <Text style={styles.scanText}>Arahkan barcode ke area scan</Text>
        </View>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Scan Barcode</Text>
      </View>
    </View>
  );
}

const overlayColor = 'rgba(0,0,0,0.65)';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },

  camera: {
    flex: 1,
  },

  header: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  closeButton: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 15,
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  topOverlay: {
    height: (height - SCAN_HEIGHT) / 2,
    backgroundColor: overlayColor,
  },

  middleRow: {
    flexDirection: 'row',
    height: SCAN_HEIGHT,
  },

  sideOverlay: {
    flex: 1,
    backgroundColor: overlayColor,
  },

  scanArea: {
    width: SCAN_WIDTH,
    height: SCAN_HEIGHT,
    position: 'relative',
  },

  bottomOverlay: {
    flex: 1,
    backgroundColor: overlayColor,
    alignItems: 'center',
    paddingTop: 20,
  },

  scanText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },

  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#00FF66',
  },

  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },

  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
});
