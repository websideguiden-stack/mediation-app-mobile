# Mediation App - Mobile Setup Guide

## Prerequisites

**IMPORTANT**: Make sure the backend server is running first!

```bash
cd ../backend
npm run dev
```

Backend should be running on port 5001.

## Run the App

### Option 1: Web (Easiest for testing)
```bash
npm run web
```

Opens at http://localhost:19006 in your browser.

### Option 2: iOS Simulator
```bash
npm run ios
```

Requires Xcode on Mac.

### Option 3: Android Emulator
```bash
npm run android
```

Requires Android Studio.

## How the App Works

1. **Splash Screen**: Checks if backend is running
2. **Home Screen**: Choose "Start Conversation" or "Join Conversation"
3. **Initiator Flow**: 
   - Enter name + email
   - Generate pairing link
   - Share with partner
   - Wait for partner to join

4. **Joiner Flow**:
   - Enter name + email
   - Enter partner's session token + password
   - Join the conversation

5. **Conversation Screen**:
   - Write message
   - Get Claude's follow-up questions (sounding board)
   - Get Claude's mediated version
   - Review and send

## Connected to Backend

All API calls go to: `http://localhost:5001`

Routes used:
- `/auth/generate-link` - Create pairing
- `/auth/pair-with-link` - Join conversation
- `/messages/draft` - Save message draft
- `/messages/ai-sounding-board` - Get follow-up questions
- `/messages/ai-reformat` - Get mediated version
- `/messages/approve-and-send` - Send message

## Next Steps

- [ ] Add voice-to-text (recording + transcription)
- [ ] Add message history display
- [ ] Add real-time updates (WebSocket)
- [ ] Add push notifications
- [ ] Add partner presence indicator
