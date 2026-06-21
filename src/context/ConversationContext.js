import React, { createContext, useState, useCallback } from 'react';

export const ConversationContext = createContext();

export const ConversationProvider = ({ children }) => {
  const [conversationId, setConversationId] = useState(null);
  const [userId, setUserId] = useState(null);
  const [partnerId, setPartnerId] = useState(null);
  const [partnerName, setPartnerName] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draftMessage, setDraftMessage] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [reformattedMessage, setReformattedMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const startNewConversation = useCallback((convId, uid, partner, partnerN) => {
    setConversationId(convId);
    setUserId(uid);
    setPartnerId(partner);
    setPartnerName(partnerN);
  }, []);

  const addMessage = useCallback((message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const clearDraft = useCallback(() => {
    setDraftMessage('');
    setAiSuggestions(null);
    setReformattedMessage(null);
  }, []);

  const value = {
    conversationId,
    userId,
    partnerId,
    partnerName,
    messages,
    draftMessage,
    aiSuggestions,
    reformattedMessage,
    isLoading,
    error,
    setConversationId,
    setUserId,
    setDraftMessage,
    setAiSuggestions,
    setReformattedMessage,
    setIsLoading,
    setError,
    setMessages,
    startNewConversation,
    addMessage,
    clearDraft,
  };

  return (
    <ConversationContext.Provider value={value}>
      {children}
    </ConversationContext.Provider>
  );
};
