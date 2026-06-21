import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { authService } from '../services/api';

export default function HomeScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedMode, setSelectedMode] = useState(null); // 'initiator' or 'joiner'
  const [isLoading, setIsLoading] = useState(false);

  const handleInitiateConversation = async () => {
    if (!name || !email) {
      Alert.alert('Error', 'Please enter name and email');
      return;
    }

    setIsLoading(true);
    try {
      const userId = uuidv4();
      const result = await authService.generateLink(userId, email);

      navigation.navigate('LinkGenerated', {
        sessionToken: result.sessionToken,
        password: result.password,
        conversationId: result.conversationId,
        userId,
        name,
        email,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to generate link: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoinConversation = () => {
    navigation.navigate('JoinConversation', { name, email });
  };

  if (!selectedMode) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🕊️ Mediation App</Text>
        <Text style={styles.subtitle}>Connect with your partner</Text>

        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={() => setSelectedMode('initiator')}
        >
          <Text style={styles.buttonText}>Start Conversation</Text>
          <Text style={styles.buttonSubtext}>Create a pairing link</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary]}
          onPress={() => setSelectedMode('joiner')}
        >
          <Text style={styles.buttonText}>Join Conversation</Text>
          <Text style={styles.buttonSubtext}>Scan QR code or enter link</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setSelectedMode(null)}>
        <Text style={styles.backButton}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>
        {selectedMode === 'initiator' ? 'Start Conversation' : 'Join Conversation'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Your name"
        value={name}
        onChangeText={setName}
        placeholderTextColor="#9ca3af"
      />

      <TextInput
        style={styles.input}
        placeholder="Your email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="#9ca3af"
        keyboardType="email-address"
      />

      <TouchableOpacity
        style={[styles.button, styles.buttonPrimary, { marginTop: 30 }]}
        onPress={selectedMode === 'initiator' ? handleInitiateConversation : handleJoinConversation}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Loading...' : selectedMode === 'initiator' ? 'Generate Link' : 'Continue'}
        </Text>
      </TouchableOpacity>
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
    marginTop: 10,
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
    marginBottom: 40,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#6366f1',
  },
  buttonSecondary: {
    backgroundColor: '#e5e7eb',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  buttonSubtext: {
    fontSize: 12,
    color: '#d1d5db',
    marginTop: 4,
  },
});
