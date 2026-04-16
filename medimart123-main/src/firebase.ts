// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDPgM891xNlQ12B1Mc1RrQLSmqw29_9iMM",
    authDomain: "medimartv1.firebaseapp.com",
    databaseURL: "https://medimartv1-default-rtdb.firebaseio.com/",
    projectId: "medimartv1",
    storageBucket: "medimartv1.firebasestorage.app",
    messagingSenderId: "239210765658",
    appId: "1:239210765658:web:8a4d2ed1e8db2b9a97a763",
    measurementId: "G-LMXLKX1SLS"
};

import { getDatabase } from "firebase/database";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

export default app;
