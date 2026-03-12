// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhs80BXifEie_DmHyT0YKZbWFmlBh077g",
  authDomain: "auth-integration-practic-44261.firebaseapp.com",
  projectId: "auth-integration-practic-44261",
  storageBucket: "auth-integration-practic-44261.firebasestorage.app",
  messagingSenderId: "626747791997",
  appId: "1:626747791997:web:e52f3f97ac54f94bbc6f14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);