import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// REPLACE WITH YOUR FIREBASE CONFIGURATION
// You can find this in your Firebase Console -> Project Settings -> General -> Your apps
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBkL_FgRnmCkNgVFUbWHc1wpazlRfy4Dc8",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "it-department-2k26.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "it-department-2k26",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "it-department-2k26.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "375887553983",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123451:375887553983:web:b8be622ef76ee1730b2d0a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
