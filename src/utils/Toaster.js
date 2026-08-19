let handler = null;

export const setToastHandler = fn => {
  handler = fn;
};

export const Toaster = (message, type = 'info') => {
  if (handler) {
    handler({ message, type });
  }
};
