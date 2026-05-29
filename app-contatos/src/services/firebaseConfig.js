import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAEMsdZxJ05pNqRKhaGXRaXVM-Z4r0Qidw",
  authDomain: "app-contatos-81b68.firebaseapp.com",
  projectId: "app-contatos-81b68",
  storageBucket: "app-contatos-81b68.firebasestorage.app",
  messagingSenderId: "895992038162",
  appId: "1:895992038162:web:2245c69126f1d43d5ce9cb"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);