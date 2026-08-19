import React, { useState } from 'react';
import {
  Alert,
  Keyboard,
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { setBaseURL as setBaseURLOrigin } from '../store/authStore';

const SECRET_USERNAME = 'gesang';
const SECRET_PASSWORD = 'P@ssw0rd';

export default function SecretLoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [urlValue, setUrlValue] = useState('127.0.0.1:8081');

  const handleLogin = () => {
    if (username === SECRET_USERNAME && password === SECRET_PASSWORD) {
      setAuthenticated(true);
    } else {
      Alert.alert('Akses Ditolak', 'Username atau password salah');
    }
  };

  const handleSaveURL = () => {
    const trimmed = urlValue.trim();
    if (!trimmed) {
      Alert.alert('Peringatan', 'URL tidak boleh kosong');
      return;
    }
    const fullURL = trimmed.startsWith('http') ? trimmed : `http://${trimmed}`;
    setBaseURLOrigin(fullURL);
    Alert.alert('Tersimpan', `Base URL diatur ke:\n${fullURL}`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Pressable style={styles.content} onPress={Keyboard.dismiss}>
            <View style={styles.headerSection}>
              <Text style={styles.lockIcon}>🔒</Text>
              <Text style={styles.title}>Panel Rahasia</Text>
              <Text style={styles.subtitle}>Akses khusus admin</Text>
            </View>

            <View style={styles.formCard}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Username</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Masukkan username"
                  placeholderTextColor="#AAA"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Masukkan password"
                  placeholderTextColor="#AAA"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>

              <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                <Text style={styles.loginButtonText}>Masuk</Text>
              </TouchableOpacity>
            </View>
        </Pressable>
      </KeyboardAvoidingView>

      <Modal visible={authenticated} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={Keyboard.dismiss}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Konfigurasi Server</Text>
            <Text style={styles.modalSubtitle}>Atur base URL API</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Base URL</Text>
              <TextInput
                style={styles.input}
                placeholder="127.0.0.1:8081"
                placeholderTextColor="#AAA"
                value={urlValue}
                onChangeText={setUrlValue}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <Text style={styles.urlPreview}>
              → http://{urlValue.trim() || '127.0.0.1:8081'}/api/v3
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setAuthenticated(false)}
              >
                <Text style={styles.cancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveURL}
              >
                <Text style={styles.saveText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  lockIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#AAA',
    marginTop: 8,
  },
  formCard: {
    backgroundColor: '#16213E',
    borderRadius: 12,
    padding: 24,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#CCC',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#FFFFFF',
    backgroundColor: '#0F3460',
  },
  loginButton: {
    backgroundColor: '#E94560',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 20,
  },
  urlPreview: {
    fontSize: 12,
    color: '#4A90D9',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  cancelButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#EEE',
  },
  cancelText: {
    color: '#666',
    fontWeight: '600',
  },
  saveButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#4A90D9',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
