import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { authService } from '../services/api';

export default function JoinConversationScreen({ route, navigation }) {
  const { name, email } = route.params;
  const [sessionToken, setSessionToken] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleJoin = async () => {
    if (!sessionToken || !password) {
      Alert.alert('Error', 'Please enter session token and password');
      return;
    }

    if (!name || !email) {
      Alert.alert('Error', 'Please go back and enter your name and email');
      return;
    }

    setIsLoading(true);
    try {
      const userId = uuidv4();
      const result = await authService.pairWithLink(sessionToken, password, userId, email);

      navigation.navigate('Conversation', {
        conversationId: result.conversationId,
        userId,
        partnerId: result.partnerId,
        name,
        email,
        isInitiator: false,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to join conversation: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Join Conversation</Text>
      <Text style={styles.subtitle}>Enter the pairing details</Text>

      <Text style={styles.label}>Session Token:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter session token"
        value={sessionToken}
        onChangeText={setSessionToken}
        placeholderTextColor="#9ca3af"
      />

      <Text style={styles.label}>Password:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="#9ca3af"
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button, styles.buttonPrimary]}
        onPress={handleJoin}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Join Conversation</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.instruction}>
        💡 Ask your partner for the session token and password from their pairing link.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  backButton: {
    fontSize: 16,
    color: '#6366f1',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: 'white',
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#6366f1',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  instruction: {
    fontSize: 14,
    color: '#6b7280',
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 8,
    lineHeight: 20,
  },
});
