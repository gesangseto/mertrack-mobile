import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import BarcodeScanner from './src/modules/BarcodeScanner';

import CameraScanner from './src/screens/CameraScanner';
export default function App() {
  const [lastBarcode, setLastBarcode] = useState('');
  const [lastTime, setLastTime] = useState('');
  const [scanList, setScanList] = useState([]);

  const [barcode, setBarcode] = useState('');
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const sub = BarcodeScanner.addBarcodeListener(result => {
      const barcode = result.barcode;
      addScanResult(barcode);
    });

    return () => {
      sub.remove();
    };
  }, []);
  const addScanResult = barcode => {
    const now = new Date().toLocaleString();
    setLastBarcode(barcode);
    setLastTime(now);
    setScanList(prev => [
      {
        id: Date.now().toString(),
        barcode,
        time: now,
      },
      ...prev,
    ]);
  };
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemBarcode}>{item.barcode}</Text>

      <Text style={styles.itemTime}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>Scanner Test</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Total Scan</Text>

        <Text style={styles.summaryValue}>{scanList.length}</Text>
      </View>

      <View style={styles.lastCard}>
        <Text style={styles.cardTitle}>LAST SCAN</Text>

        <Text style={styles.lastBarcode}>{lastBarcode || '-'}</Text>

        <Text style={styles.lastTime}>{lastTime}</Text>
      </View>

      <Text style={styles.historyTitle}>Scan History</Text>

      <TouchableOpacity onPress={() => setVisible(true)}>
        <Text>Buka Kamera</Text>
      </TouchableOpacity>
      <Modal
        visible={visible}
        animationType="slide"
        presentationStyle="fullScreen"
        statusBarTranslucent={true}
      >
        <CameraScanner
          onScan={code => {
            addScanResult(code);
            setVisible(false);
          }}
          onClose={() => {
            setVisible(false);
          }}
        />
      </Modal>

      <FlatList
        data={scanList}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 16,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  summary: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },

  summaryText: {
    fontSize: 14,
  },

  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 5,
  },

  lastCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },

  lastBarcode: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  lastTime: {
    marginTop: 10,
    fontSize: 13,
  },

  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    elevation: 3,
  },

  itemBarcode: {
    fontSize: 18,
    fontWeight: '600',
  },

  itemTime: {
    marginTop: 5,
    fontSize: 12,
  },
});
