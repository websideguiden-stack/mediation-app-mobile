import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Alert, ScrollView } from 'react-native';

export default function LinkGeneratedScreen({ route, navigation }) {
  const { sessionToken, password, conversationId, userId, name, email } = route.params;
  const [copied, setCopied] = useState(false);

  const shareableLink = `mediate://pair?token=${sessionToken}&pw=${password}`;

  const handleCopyLink = async () => {
    try {
      await Share.share({
        message: `Join my mediation conversation! Link: ${shareableLink}`,
        title: 'Join Mediation',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share');
    }
  };

  const handleContinueToChat = () => {
    navigation.navigate('Conversation', {
      conversationId,
      userId,
      name,
      email,
      isInitiator: true,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Pairing Link Created! 🎉</Text>
      <Text style={styles.subtitle}>Share this with your partner</Text>

      <View style={styles.linkContainer}>
        <Text style={styles.linkLabel}>Share Link:</Text>
        <View style={styles.linkBox}>
          <Text style={styles.linkText}>{shareableLink}</Text>
        </View>
      </View>

      <View style={styles.credentialsContainer}>
        <Text style={styles.credentialLabel}>Password:</Text>
        <View style={styles.credentialBox}>
          <Text style={styles.credentialText}>{password}</Text>
        </View>
      </View>

      <Text style={styles.instruction}>
        📱 Your partner can scan the QR code or paste the link in their app to join this conversation.
      </Text>

      <TouchableOpacity style={[styles.button, styles.buttonPrimary]} onPress={handleCopyLink}>
        <Text style={styles.buttonText}>📤 Share Link</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.buttonSecondary]}
        onPress={handleContinueToChat}
      >
        <Text style={styles.buttonText}>💬 Go to Chat (Waiting for partner...)</Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Your partner will join the conversation once they scan the QR code or enter the link.
      </Text>
    </ScrollView>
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
  linkContainer: {
    marginBottom: 20,
  },
  linkLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  linkBox: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
  },
  linkText: {
    fontSize: 13,
    color: '#1f2937',
    fontFamily: 'Courier New',
  },
  credentialsContainer: {
    marginBottom: 20,
  },
  credentialLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  credentialBox: {
    backgroundColor: '#fef3c7',
    borderWidth: 1,
    borderColor: '#fcd34d',
    borderRadius: 8,
    padding: 12,
  },
  credentialText: {
    fontSize: 16,
    color: '#92400e',
    fontWeight: '600',
    fontFamily: 'Courier New',
  },
  instruction: {
    fontSize: 14,
    color: '#6b7280',
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    lineHeight: 20,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#6366f1',
  },
  buttonSecondary: {
    backgroundColor: '#dbeafe',
    borderWidth: 1,
    borderColor: '#93c5fd',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  note: {
    fontSize: 13,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
});
