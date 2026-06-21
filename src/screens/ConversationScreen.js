import React, { useState, useContext, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { ConversationContext } from '../context/ConversationContext';
import { messageService } from '../services/api';

export default function ConversationScreen({ route, navigation }) {
  const { conversationId, userId, name, email, isInitiator, partnerId } = route.params;
  const context = useContext(ConversationContext);

  const [draftText, setDraftText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [stage, setStage] = useState('draft'); // 'draft', 'sounding-board', 'reformat', 'review'
  const [aiResponse, setAiResponse] = useState(null);

  const handleSubmitDraft = async () => {
    if (!draftText.trim()) {
      Alert.alert('Error', 'Please enter a message');
      return;
    }

    setIsProcessing(true);
    try {
      // Save draft
      const draftResult = await messageService.saveDraft(conversationId, userId, draftText);

      // Get sounding board questions
      const soundingBoardResult = await messageService.getSoundingBoard(
        draftResult.message.id,
        conversationId,
        userId,
        draftText,
        name
      );

      setAiResponse(soundingBoardResult);
      setStage('sounding-board');
    } catch (error) {
      Alert.alert('Error', 'Failed to process message: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleProceedToReformat = async () => {
    setIsProcessing(true);
    try {
      const reformatResult = await messageService.getReformattedMessage(
        null,
        draftText,
        name
      );

      setAiResponse(reformatResult);
      setStage('reformat');
    } catch (error) {
      Alert.alert('Error', 'Failed to reformat: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendMessage = async () => {
    setIsProcessing(true);
    try {
      await messageService.approveAndSend(
        conversationId,
        userId,
        aiResponse.reformatted_message,
        null
      );

      Alert.alert('Success', 'Message sent!');
      setDraftText('');
      setAiResponse(null);
      setStage('draft');
    } catch (error) {
      Alert.alert('Error', 'Failed to send message: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = () => {
    setDraftText('');
    setAiResponse(null);
    setStage('draft');
  };

  if (stage === 'draft') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>💬 {name}</Text>
        <Text style={styles.subtitle}>Conversation with {partnerId ? 'your partner' : 'waiting for partner...'}</Text>

        <TextInput
          style={styles.textInput}
          placeholder="What's on your mind? Share your feelings here..."
          value={draftText}
          onChangeText={setDraftText}
          multiline
          numberOfLines={6}
          placeholderTextColor="#9ca3af"
        />

        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={handleSubmitDraft}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>🤔 Get AI Help</Text>
          )}
        </TouchableOpacity>
      </View>
    );
  }

  if (stage === 'sounding-board') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>💭 Think Deeper</Text>
        <Text style={styles.subtitle}>Claude's follow-up questions</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Message:</Text>
          <Text style={styles.cardText}>{draftText}</Text>
        </View>

        <View style={styles.questionsContainer}>
          <Text style={styles.questionsTitle}>Questions to reflect on:</Text>
          {aiResponse?.followup_questions?.map((question, idx) => (
            <View key={idx} style={styles.question}>
              <Text style={styles.questionNumber}>{idx + 1}.</Text>
              <Text style={styles.questionText}>{question}</Text>
            </View>
          ))}
        </View>

        {aiResponse?.suggestion && (
          <View style={styles.suggestionBox}>
            <Text style={styles.suggestionTitle}>💡 Suggestion:</Text>
            <Text style={styles.suggestionText}>{aiResponse.suggestion}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={handleProceedToReformat}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>Continue to Reformat</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={handleCancel}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (stage === 'reformat') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>✨ Ready to Send</Text>
        <Text style={styles.subtitle}>AI-mediated version</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Original Message:</Text>
          <Text style={styles.cardText}>{draftText}</Text>
        </View>

        <View style={[styles.card, styles.reformattedCard]}>
          <Text style={styles.cardTitle}>Mediated Message:</Text>
          <Text style={styles.reformattedText}>{aiResponse?.reformatted_message}</Text>
        </View>

        {aiResponse?.tone_score && (
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreTitle}>Message Quality:</Text>
            <View style={styles.scoreRow}>
              <Text>Empathy: {aiResponse.tone_score.empathy}/10</Text>
              <Text>Clarity: {aiResponse.tone_score.clarity}/10</Text>
            </View>
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={handleSendMessage}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>📤 Send Message</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={handleCancel}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 20,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: 'white',
    minHeight: 120,
    textAlignVertical: 'top',
  },
  card: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#1f2937',
    lineHeight: 20,
  },
  reformattedCard: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
  },
  reformattedText: {
    fontSize: 14,
    color: '#166534',
    lineHeight: 20,
    fontWeight: '500',
  },
  questionsContainer: {
    marginBottom: 20,
  },
  questionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  question: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  questionNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
    marginRight: 10,
  },
  questionText: {
    flex: 1,
    fontSize: 14,
    color: '#1f2937',
    lineHeight: 20,
  },
  suggestionBox: {
    backgroundColor: '#fef3c7',
    borderWidth: 1,
    borderColor: '#fcd34d',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  suggestionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400e',
    marginBottom: 8,
  },
  suggestionText: {
    fontSize: 14,
    color: '#78350f',
    lineHeight: 20,
  },
  scoreContainer: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  scoreTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    backgroundColor: '#e5e7eb',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
