import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { setToastHandler } from '../utils/Toaster';

const COLORS = {
  success: '#4CAF50',
  error: '#F44336',
  info: '#2196F3',
  warning: '#FF9800',
};

const DURATION = 3000;

export default function ToastComponent() {
  const [toast, setToast] = useState(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const timerRef = useRef(null);

  useEffect(() => {
    setToastHandler(({ message, type }) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      opacity.setValue(0);
      setToast({ message, type });

      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();

      timerRef.current = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }).start(() => setToast(null));
      }, DURATION);
    });

    return () => setToastHandler(null);
  }, [opacity]);

  if (!toast) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity, backgroundColor: COLORS[toast.type] || COLORS.info },
      ]}
      pointerEvents="none"
    >
      <Text style={styles.message}>{toast.message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    alignSelf: 'center',
    maxWidth: '90%',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    zIndex: 9999,
  },
  message: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
