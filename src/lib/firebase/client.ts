"use client";

import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function isFirebaseClientConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );
}

let cachedApp: FirebaseApp | null = null;

export function getFirebaseAppClient(): FirebaseApp | null {
  if (typeof window === "undefined" || !isFirebaseClientConfigured()) {
    return null;
  }
  if (cachedApp) return cachedApp;
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return cachedApp;
}

export function getFirebaseAuthClient(): Auth | null {
  const app = getFirebaseAppClient();
  return app ? getAuth(app) : null;
}

export function getFirebaseFirestoreClient(): Firestore | null {
  const app = getFirebaseAppClient();
  return app ? getFirestore(app) : null;
}

export async function signInWithGooglePopup(): Promise<User | null> {
  const auth = getFirebaseAuthClient();
  if (!auth) return null;
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutFirebase(): Promise<void> {
  const auth = getFirebaseAuthClient();
  if (!auth) return;
  await signOut(auth);
}

export function subscribeAuthUser(cb: (user: User | null) => void): () => void {
  const auth = getFirebaseAuthClient();
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, cb);
}
