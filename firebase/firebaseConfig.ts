import { initializeApp } from "firebase/app";
import {
  getFirestore,
  Firestore,
  collection,
  doc,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_SENDER,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP,
};

const app = initializeApp(firebaseConfig);
const firestore: Firestore = getFirestore(app);

const SHOPPING_ITEMS: string = "shopping_items";

export {
  firestore,
  collection,
  doc,
  addDoc,
  SHOPPING_ITEMS,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  updateDoc,
  deleteDoc,
};
