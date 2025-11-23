// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvF60QT-6BwTJGXaZuRaLS9ZxtC4bR0Os",
  authDomain: "sharebite-mca-sem-1.firebaseapp.com",
  projectId: "sharebite-mca-sem-1",
  storageBucket: "sharebite-mca-sem-1.firebasestorage.app",
  messagingSenderId: "72798651184",
  appId: "1:72798651184:web:c15a7a3fccd7f7f36fbef5",
  measurementId: "G-FCF1M0PN36"
};

// Initialize Firebase
const fireBaseApp = initializeApp(firebaseConfig);

// ✅ Export it so it can be imported elsewhere
export { fireBaseApp };
