
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// =================================================================================
// IMPORTANT: ACTION REQUIRED
// =================================================================================
// 1. Go to https://firebase.google.com/ and create a new project.
// 2. In your project settings, find your web app's configuration.
// 3. Replace the placeholder values below with your actual Firebase project credentials.
// =================================================================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a reference to the Firestore database
export const db = getFirestore(app);
