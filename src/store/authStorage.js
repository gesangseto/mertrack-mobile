import { MMKVLoader } from 'react-native-mmkv-storage';

const mmkv = new MMKVLoader().initialize();

const AUTH_TOKEN = 'auth_token';
const AUTH_USER = 'auth_user';
const BASE_URL = 'base_url';
const DEFAULT_BASE_URL = 'http://127.0.0.1:8081';

export const storage = {
  getToken() {
    return mmkv.getString(AUTH_TOKEN) || null;
  },

  setToken(token) {
    mmkv.setString(AUTH_TOKEN, token);
  },

  removeToken() {
    mmkv.removeItem(AUTH_TOKEN);
  },

  getUser() {
    try {
      return JSON.parse(mmkv.getString(AUTH_USER) || 'null');
    } catch {
      return null;
    }
  },

  setUser(user) {
    mmkv.setString(AUTH_USER, JSON.stringify(user));
  },

  removeUser() {
    mmkv.removeItem(AUTH_USER);
  },

  getBaseURL() {
    return mmkv.getString(BASE_URL) || DEFAULT_BASE_URL;
  },

  setBaseURL(url) {
    mmkv.setString(BASE_URL, url);
  },

  removeBaseURL() {
    mmkv.removeItem(BASE_URL);
  },

  clearAuth() {
    this.removeToken();
    this.removeUser();
  },
};
