import { MMKV } from '../../store/storage';
import { Toaster } from '../../utils/Toaster';
import * as RootNavigation from './RootNavigation';

export { Toaster, RootNavigation };

export const resetUserSession = () => {
  try {
    MMKV.removeItem('profile');
    MMKV.removeItem('menus');
    MMKV.removeItem('configuration');
    MMKV.removeItem('auth_token');
    MMKV.removeItem('auth_user');
  } catch (_) {}
  RootNavigation.navigateReplace('Login');
};
