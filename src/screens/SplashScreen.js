import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { healthCheck } from '../services/api';

export default function SplashScreen({ navigation }) {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('Checking backend connection...');

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const result = await healthCheck();
        if (result && result.status === 'ok') {
          setStatus('connected');
          setMessage('✅ Connected to backend!');
          setTimeout(() => {
            navigation.replace('Home');
          }, 1500);
        } else {
          setStatus('error');
          setMessage('❌ Backend connection failed');
        }
      } catch (error) {
        setStatus('error');
        setMessage('❌ Cannot reach backend\n(Make sure backend is running)');
      }
    };

    checkConnection();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🕊️ Mediation App</Text>

      {status === 'checking' && <ActivityIndicator size="large" color="#6366f1" />}

      <Text style={[styles.message, { color: status === 'error' ? '#ef4444' : '#10b981' }]}>
        {message}
      </Text>

      {status === 'error' && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setStatus('checking');
            setMessage('Checking backend connection...');
          }}
        >
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#1f2937',
  },
  message: {
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
    lineHeight: 24,
  },
  button: {
    marginTop: 30,
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: '#6366f1',
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
