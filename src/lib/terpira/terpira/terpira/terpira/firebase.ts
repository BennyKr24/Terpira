"use client";

import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
};

const hasFirebaseConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);

// Exported mutable `auth` so we can initialize conditionally at runtime.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export let auth: any = null;

if (hasFirebaseConfig) {
  if (!getApps().length) {
    initializeApp(firebaseConfig);
  }
  auth = getAuth();
} else {
  // Helpful dev-time warning only during development
  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.warn("Firebase not initialized: missing NEXT_PUBLIC_FIREBASE_* env vars. Auth functions will be no-ops.");
  }
}
