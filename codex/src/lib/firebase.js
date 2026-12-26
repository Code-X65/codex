import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBwDKGTs3SM7ClmMHg03vSMS-Jf__1noPI",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "codex-portfolio-2efa4.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "codex-portfolio-2efa4",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "codex-portfolio-2efa4.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1005634469801",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1005634469801:web:671627ac255f380a014eb8",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-MPGCC5RNR3"
};

// Initialize Firebase once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);

// Initialize Analytics conditionally
export let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {
    // Analytics unsupported in this environment
  });
}

export default app;
