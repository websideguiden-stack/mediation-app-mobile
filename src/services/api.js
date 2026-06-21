import axios from 'axios';

const API_BASE_URL = 'https://mediation-app-backend-production.up.railway.app';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const authService = {
  // Generate a pairing link for initiator
  generateLink: async (userId, email) => {
    const response = await api.post('/auth/generate-link', { userId, email });
    return response.data;
  },

  // Join conversation with link
  pairWithLink: async (sessionToken, password, userId, email) => {
    const response = await api.post('/auth/pair-with-link', {
      sessionToken,
      password,
      userId,
      email,
    });
    return response.data;
  },

  // Validate existing session
  validateSession: async (conversationId, userId) => {
    const response = await api.get(`/auth/validate-session/${conversationId}/${userId}`);
    return response.data;
  },
};

export const messageService = {
  // Save draft message
  saveDraft: async (conversationId, senderId, content) => {
    const response = await api.post('/messages/draft', {
      conversationId,
      senderId,
      content,
    });
    return response.data;
  },

  // Get Claude's sounding board questions
  getSoundingBoard: async (draftId, conversationId, userId, content, personName) => {
    const response = await api.post('/messages/ai-sounding-board', {
      draftId,
      conversationId,
      userId,
      content,
      personName,
    });
    return response.data;
  },

  // Get Claude's reformatted message
  getReformattedMessage: async (draftId, revisedContent, senderName) => {
    const response = await api.post('/messages/ai-reformat', {
      draftId,
      revisedContent,
      senderName,
    });
    return response.data;
  },

  // Send approved message
  approveAndSend: async (conversationId, senderId, reformattedText, finalEdits) => {
    const response = await api.post('/messages/approve-and-send', {
      conversationId,
      senderId,
      reformattedText,
      finalEdits,
    });
    return response.data;
  },

  // Get all messages in conversation
  getMessages: async (conversationId) => {
    const response = await api.get(`/messages/${conversationId}`);
    return response.data;
  },
};

export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error.message);
    return null;
  }
};

export default api;
