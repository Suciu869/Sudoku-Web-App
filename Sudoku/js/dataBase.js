// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAz5gJtolV_Lj_tRjTfBomyyYey3vc-bco",
  authDomain: "sudokuapp-12bf6.firebaseapp.com",
  projectId: "sudokuapp-12bf6",
  storageBucket: "sudokuapp-12bf6.firebasestorage.app",
  messagingSenderId: "638531312179",
  appId: "1:638531312179:web:cdd60d5153adbc0a38e146",
  measurementId: "G-MTFJTXG5PH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);