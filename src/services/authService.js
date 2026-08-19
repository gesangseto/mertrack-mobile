import $axios from './axiosConfig';

export const logoutUser = async (useAlert = true) => {
  let url = '/$axios/v3/authentication/logout';
  console.log(url);
  return new Promise(resolve => {
    $axios
      .post(url)
      .then(result => {
        if (useAlert) {
          Toaster({
            message: `${
              result.data.error
                ? result.data.message
                : 'You have been logged out successfully'
            }`,
            type: result.data.error ? 'error' : 'success',
          });
        }
        return resolve(result.data);
      })
      .catch(e => {
        if (useAlert) Toaster({ message: `${e.message}`, type: 'error' });
        return resolve(false);
      });
  });
};

export const loginUser = async ({
  username = null,
  password = null,
  flat_menu = false,
}) => {
  var body = {
    username: username,
    password: password,
    flat_menu: flat_menu,
  };
  let url = '/$axios/v3/authentication/login';
  console.log(url);
  console.log(body);

  return new Promise(resolve => {
    $axios
      .post(url, body)
      .then(result => {
        if (result.data.error) {
          Toaster({ message: `${result.data.message}`, type: 'error' });
          return resolve(false);
        } else {
          Toaster({ message: `${result.data.message}`, type: 'success' });
          return resolve(result.data.data[0]);
        }
      })
      .catch(e => {
        console.log(e);
        Toaster({ message: `${e.message}`, type: 'error' });
        return resolve(false);
      });
  });
};
export const changePassword = async (props = Object) => {
  let url = '/$axios/v3/authentication/change-password';
  console.log(url);
  return new Promise(resolve => {
    $axios
      .post(url, props)
      .then(result => {
        if (result.data.error) {
          Toaster({ message: `${result.data.message}`, type: 'error' });
          return resolve(false);
        } else {
          Toaster({ message: `${result.data.message}`, type: 'success' });
          return resolve(result.data.data[0]);
        }
      })
      .catch(e => {
        console.log(e);
        Toaster({ message: `${e.message}`, type: 'error' });
        return resolve(false);
      });
  });
};
export const changePasswordFirstTime = async (props = Object) => {
  let url = '/$axios/v3/authentication/change-password/first-time';
  console.log(url);
  return new Promise(resolve => {
    $axios
      .post(url, props)
      .then(result => {
        if (result.data.error) {
          Toaster({ message: `${result.data.message}`, type: 'error' });
          return resolve(false);
        } else {
          Toaster({ message: `${result.data.message}`, type: 'success' });
          return resolve(result.data.data[0]);
        }
      })
      .catch(e => {
        console.log(e);
        Toaster({ message: `${e.message}`, type: 'error' });
        return resolve(false);
      });
  });
};

export const checkToken = async () => {
  let url = '/$axios/v3/authentication/check-token';
  console.log(url);
  return new Promise(resolve => {
    $axios
      .get(url)
      .then(result => {
        let res = result.data;
        if (res && res.status_code && res.status_code == '401') {
          Toaster(error.unathorized);
          resetUserSession();
          RootNavigation.navigateReplace('login');
        }
        return resolve(true);
      })
      .catch(e => {
        console.log('e', e);
        Toaster({ message: `${e.message}`, type: 'error' });
        return resolve(false);
      });
  });
};
