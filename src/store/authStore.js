import { useEffect, useState } from 'react';
import { storage } from './authStorage';

let state = {
  token: storage.getToken(),
  user: storage.getUser(),
  isLoggedIn: !!storage.getToken(),
  baseURL: storage.getBaseURL(),
};

const listeners = new Set();

const setState = partial => {
  state = { ...state, ...partial };
  listeners.forEach(fn => fn(state));
};

export const getState = () => state;

const subscribe = fn => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const useAuthStore = (selector = s => s) => {
  const [selected, setSelected] = useState(() => selector(state));

  useEffect(() => {
    return subscribe(s => {
      const next = selector(s);
      setSelected(next);
    });
  }, [selector]);

  return selected;
};

useAuthStore.getState = getState;

export const setUser = (token, user) => {
  storage.setToken(token);
  storage.setUser(user);
  setState({ token, user, isLoggedIn: true });
};

export const clearUser = () => {
  storage.clearAuth();
  setState({ token: null, user: null, isLoggedIn: false });
};

export const setBaseURL = url => {
  storage.setBaseURL(url);
  setState({ baseURL: url });
};

export const resetBaseURL = () => {
  storage.removeBaseURL();
  setState({ baseURL: storage.getBaseURL() });
};
