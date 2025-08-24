import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp 
} from 'firebase/firestore';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, db } from '../config/firebase.js';

export class FirebaseService {
  constructor() {
    this.currentUser = null;
    this.authStateListeners = [];
    
    // Set up auth state listener
    onAuthStateChanged(auth, (user) => {
      this.currentUser = user;
      this.notifyAuthStateListeners(user);
    });
  }

  // Authentication methods
  async signUp(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Create user profile in Firestore
      await this.createUserProfile(user.uid, {
        email: user.email,
        displayName: displayName || email.split('@')[0],
        createdAt: serverTimestamp(),
        stats: {
          gamesPlayed: 0,
          gamesWon: 0,
          highScore: 0,
          totalMoney: 0
        }
      });
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async signOutUser() {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  onAuthStateChange(callback) {
    this.authStateListeners.push(callback);
    // Call immediately with current state
    callback(this.currentUser);
  }

  notifyAuthStateListeners(user) {
    this.authStateListeners.forEach(callback => callback(user));
  }

  // User profile methods
  async createUserProfile(userId, profileData) {
    try {
      await setDoc(doc(db, 'users', userId), profileData);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getUserProfile(userId) {
    try {
      const docSnap = await getDoc(doc(db, 'users', userId));
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data() };
      } else {
        return { success: false, error: 'User profile not found' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateUserStats(userId, stats) {
    try {
      await updateDoc(doc(db, 'users', userId), {
        stats: stats,
        lastUpdated: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Game session methods
  async createGameSession(gameData) {
    if (!this.currentUser) {
      return { success: false, error: 'User not authenticated' };
    }

    try {
      const sessionData = {
        userId: this.currentUser.uid,
        startTime: serverTimestamp(),
        ...gameData
      };
      
      const sessionRef = doc(collection(db, 'gameSessions'));
      await setDoc(sessionRef, sessionData);
      
      return { success: true, sessionId: sessionRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateGameSession(sessionId, gameState) {
    try {
      await updateDoc(doc(db, 'gameSessions', sessionId), {
        gameState: gameState,
        lastUpdated: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async endGameSession(sessionId, finalState) {
    try {
      await updateDoc(doc(db, 'gameSessions', sessionId), {
        endTime: serverTimestamp(),
        finalState: finalState,
        completed: true
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getGameSessions(userId, limitCount = 10) {
    try {
      const q = query(
        collection(db, 'gameSessions'),
        where('userId', '==', userId),
        orderBy('startTime', 'desc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(q);
      const sessions = [];
      querySnapshot.forEach((doc) => {
        sessions.push({ id: doc.id, ...doc.data() });
      });
      
      return { success: true, sessions };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Leaderboard methods
  async getLeaderboard(limitCount = 10) {
    try {
      const q = query(
        collection(db, 'users'),
        orderBy('stats.highScore', 'desc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(q);
      const leaderboard = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        leaderboard.push({
          userId: doc.id,
          displayName: data.displayName,
          highScore: data.stats.highScore,
          gamesWon: data.stats.gamesWon
        });
      });
      
      return { success: true, leaderboard };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Save game methods
  async saveGame(saveData) {
    if (!this.currentUser) {
      return { success: false, error: 'User not authenticated' };
    }

    try {
      const saveGameData = {
        userId: this.currentUser.uid,
        savedAt: serverTimestamp(),
        ...saveData
      };
      
      const saveRef = doc(collection(db, 'savedGames'));
      await setDoc(saveRef, saveGameData);
      
      return { success: true, saveId: saveRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async loadSavedGames(userId) {
    try {
      const q = query(
        collection(db, 'savedGames'),
        where('userId', '==', userId),
        orderBy('savedAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const saves = [];
      querySnapshot.forEach((doc) => {
        saves.push({ id: doc.id, ...doc.data() });
      });
      
      return { success: true, saves };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async deleteSavedGame(saveId) {
    try {
      await deleteDoc(doc(db, 'savedGames', saveId));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}