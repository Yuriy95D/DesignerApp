import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "predesignsdesignerapp",
  appId: "1:913860834231:web:bc07be235e61b64f19ae32",
  storageBucket: "predesignsdesignerapp.firebasestorage.app",
  apiKey: "AIzaSyDHU3MLkCO2yb1yCCIEM_9zQaqtKQ2bJG0",
  authDomain: "predesignsdesignerapp.firebaseapp.com",
  messagingSenderId: "913860834231",
  measurementId: "G-0Q93YQ76C4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
