# Firebase Setup Guide for FCS Provider Game

This guide will help you set up Firebase for the FCS Provider Game.

## Prerequisites

- Node.js installed
- A Firebase account (create one at https://firebase.google.com)
- Firebase CLI installed globally: `npm install -g firebase-tools`

## Setup Steps

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter a project name (e.g., "fcs-provider-game")
4. Follow the setup wizard

### 2. Enable Required Services

In your Firebase project, enable:
- **Authentication**: Go to Authentication → Sign-in method → Enable Email/Password
- **Firestore Database**: Go to Firestore → Create database → Start in production mode
- **Hosting** (optional): For web deployment

### 3. Get Your Configuration

1. In Firebase Console, go to Project Settings
2. Under "Your apps", click the web icon (</>)
3. Register your app with a nickname
4. Copy the configuration object

### 4. Set Up Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Firebase configuration in `.env`:
   ```
   FIREBASE_API_KEY=your_actual_api_key
   FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   FIREBASE_APP_ID=your_app_id
   ```

### 5. Deploy Firestore Rules and Indexes

1. Login to Firebase CLI:
   ```bash
   firebase login
   ```

2. Initialize Firebase in your project:
   ```bash
   firebase init
   ```
   - Select Firestore
   - Use existing project
   - Keep default file names

3. Deploy rules and indexes:
   ```bash
   firebase deploy --only firestore
   ```

### 6. Test Firebase Integration

Run the provided test script:
```bash
node src/test-firebase.js
```

## Firebase Features Implemented

### Authentication
- Email/password authentication
- User profile creation
- Auth state management

### Firestore Collections

1. **users**
   - User profiles with game statistics
   - Fields: email, displayName, stats (gamesPlayed, gamesWon, highScore)

2. **gameSessions**
   - Complete game session records
   - Fields: userId, startTime, endTime, gameState, finalState

3. **savedGames**
   - Save/load game functionality
   - Fields: userId, savedAt, gameState, scenarioId

### Security Rules
- Users can only read/write their own data
- Public leaderboard access
- No deletion of user profiles or game history

### Available Methods

```javascript
// Authentication
firebase.signUp(email, password, displayName)
firebase.signIn(email, password)
firebase.signOut()

// User Profile
firebase.getUserProfile(userId)
firebase.updateUserStats(userId, stats)

// Game Sessions
firebase.createGameSession(gameData)
firebase.updateGameSession(sessionId, gameState)
firebase.endGameSession(sessionId, finalState)

// Save/Load Games
firebase.saveGame(saveData)
firebase.loadSavedGames(userId)
firebase.deleteSavedGame(saveId)

// Leaderboard
firebase.getLeaderboard(limit)
```

## Local Development with Emulators

To use Firebase emulators for local development:

1. Start the emulators:
   ```bash
   firebase emulators:start
   ```

2. Access the Emulator UI at http://localhost:4000

3. Your app will automatically connect to emulators when running locally

## Troubleshooting

- **Authentication errors**: Check that Email/Password auth is enabled
- **Firestore permission denied**: Deploy the security rules
- **Missing indexes**: Deploy the indexes or create them in the console
- **Connection issues**: Verify your Firebase configuration in .env

## Next Steps

1. Integrate Firebase authentication into the game menu
2. Add save/load game functionality
3. Implement leaderboard display
4. Add multiplayer features using Firestore real-time updates