// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCQPoI1uzpiGNi9HP1CyumA2oKQ0KSI2Yc",
  authDomain: "auth-03-12-2006.firebaseapp.com",
  projectId: "auth-03-12-2006",
  storageBucket: "auth-03-12-2006.firebasestorage.app",
  messagingSenderId: "942173556795",
  appId: "1:942173556795:web:10ec41153fcef528460c1e",
  measurementId: "G-2YTQ11NPKL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;