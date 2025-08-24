# Setup Firebase Config

Configure Firebase integration for the vanilla JavaScript FCS game app.

## Firebase Configuration:
Use this exact configuration data from the Firebase console:

```javascript
const firebaseConfig = {
  "projectId": "providergame-app",
  "appId": "1:124369973999:web:9656df0d70b7110683a11a",
  "storageBucket": "providergame-app.firebasestorage.app",
  "apiKey": "AIzaSyD3qkt7_L2lLKwpXh0wwu29DI3THhjdSrA",
  "authDomain": "providergame-app.firebaseapp.com",
  "messagingSenderId": "124369973999"
};
```

## Implementation Tasks:

### 1. Create Firebase Configuration File:
- Create `js/firebase-config.js` with the config above
- Initialize Firebase app using vanilla JS SDK
- Set up any needed Firebase services (Analytics, etc.)

### 2. Firebase SDK Integration:
- Use Firebase CDN links (no npm packages)
- Include Firebase scripts in HTML head
- Initialize Firebase in main app

### 3. Potential Firebase Features:
- **Analytics**: Track learning module usage and completion rates
- **Performance Monitoring**: Monitor game load times and interactions
- **Remote Config**: A/B test different learning approaches (future)
- **Hosting**: Deploy static files (already configured)

### 4. Firebase CDN Script Tags:
```html
<!-- Firebase v9+ modular SDK -->
<script type="module">
  import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
  import { getAnalytics } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js';
</script>
```

## Privacy Considerations:
- Ensure any analytics comply with healthcare privacy requirements
- Consider making analytics opt-in for users
- No personal or client information should be tracked

## Testing:
- Verify Firebase initialization works locally
- Test that analytics events fire correctly
- Ensure no console errors related to Firebase

Keep Firebase integration lightweight - focus on basic analytics and hosting only.