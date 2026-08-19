import axios from 'axios';
import moment from 'moment';
import * as RootNavigation from './utils/RootNavigation';
import { resetUserSession, Toaster } from './utils';
import { error } from './constants';
import DeviceInfo from 'react-native-device-info';
import { MMKV } from './store/storage';

const $axios = axios.create();
$axios.defaults.timeout = 120000;
$axios.interceptors.request.use(
  config => {
    let profile = MMKV.getString('profile');
    if (profile) profile = JSON.parse(profile);
    let url = MMKV.getString('API_MERTRACK');
    let deviceProfile = `Android App: ${DeviceInfo.getBrand()}, ${DeviceInfo.getModel()}`;
    config.baseURL = url;
    if (profile) {
      let ses_timeout = parseInt(profile.idletimeout);
      let time_out = moment()
        .add(ses_timeout, 'minutes')
        .format('YYYY-MM-DD HH:mm:ss:SSS');
      MMKV.setString('time_out', `${time_out}`);
      config.headers = {
        'Content-Type': 'application/json',
        'MertrackApi-Token': `${profile.token}`,
        'User-Type': deviceProfile,
      };
    } else {
      config.headers = {
        'Content-Type': 'application/json',
        'MertrackApi-Token': `c71d88f3-e144-49c9-91df-d9a6bd0e3414`,
        'User-Type': deviceProfile,
      };
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

$axios.interceptors.response.use(
  response => {
    let res = response.data;
    if (res && res.status_code && res.status_code == '401') {
      Toaster(error.unathorized);
      resetUserSession();
      RootNavigation.navigateReplace('login');
      return Promise.resolve(response);
    }
    return Promise.resolve(response);
  },
  function (error) {
    console.log(error);
    return Promise.reject(error);
  },
);

export default $axios;
