import { MMKVLoader } from 'react-native-mmkv-storage';
import * as RootNavigation from '../utils/RootNavigation';
export const MMKV = new MMKVLoader().initialize(); // Returns an MMKV Instance

export const getDeviceConfig = () => {
  try {
    return JSON.parse(MMKV.getString('app_config'));
  } catch (error) {
    return null;
  }
};

export const setMenu = data => {
  try {
    MMKV.setString('menus', JSON.stringify(data));
  } catch (error) {
    return null;
  }
};
export const getMenu = () => {
  try {
    return JSON.parse(MMKV.getString('menus'));
  } catch (error) {
    return null;
  }
};
export const setProfile = data => {
  try {
    MMKV.setString('profile', JSON.stringify(data));
  } catch (error) {
    return null;
  }
};
export const getProfile = () => {
  try {
    return JSON.parse(MMKV.getString('profile'));
  } catch (error) {
    return null;
  }
};

export const getConfiguration = () => {
  try {
    return JSON.parse(MMKV.getString('configuration'));
  } catch (error) {
    return null;
  }
};

export const setConfiguration = data => {
  MMKV.setString('configuration', JSON.stringify(data));
};
