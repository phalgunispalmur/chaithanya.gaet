// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

// Firebase configuration object
// Your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDpfyn1cc_6GIvI7955XQLtMkOEUfzfXaw",
  authDomain: "cgaet-5a6a7.firebaseapp.com",
  projectId: "cgaet-5a6a7",
  storageBucket: "cgaet-5a6a7.firebasestorage.app",
  messagingSenderId: "177277783730",
  appId: "1:177277783730:web:c60f1098fd48a73715c3ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Connect to emulators in development (optional)
if (process.env.NODE_ENV === 'development' && !auth.emulatorConfig) {
  try {
    // Uncomment these lines if you want to use Firebase emulators for development
    // connectAuthEmulator(auth, 'http://localhost:9099');
    // connectFirestoreEmulator(db, 'localhost', 8080);
    // connectStorageEmulator(storage, 'localhost', 9199);
  } catch (error) {
    console.log('Emulator connection failed:', error);
  }
}

export default app;