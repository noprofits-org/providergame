# Deploy Firebase

Deploy the FCS game to Firebase Hosting from the connected GitHub repository.

## Pre-deployment Checklist:
- ✅ All game modules work locally
- ✅ No console errors in browser dev tools
- ✅ Mobile responsiveness tested
- ✅ All assets load correctly with relative paths

## Firebase Deployment Steps:
1. Ensure `firebase.json` is configured for single-page app
2. Set public directory to root (or wherever index.html lives)
3. Configure rewrites if needed for client-side routing
4. Run firebase deploy to push to hosting
5. Test deployed version thoroughly

## Post-deployment Testing:
- Test all game modules work on live site
- Verify mobile performance on real devices
- Check browser compatibility across Chrome, Firefox, Safari
- Confirm Firebase Analytics tracking (if enabled)

## Common Issues:
- Relative paths may need adjustment for Firebase hosting
- CORS issues if making external API calls
- Mobile performance differences from local development