// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    doc,
    getDoc,
    setDoc,
    query,
    where,
    orderBy,
    initializeFirestore,
    persistentLocalCache,
    persistentMultipleTabManager
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDDhze4q8T08S4dhTMcS76BRCnhjPvWq1E",
    authDomain: "smart-attendance-system-6b836.firebaseapp.com",
    projectId: "smart-attendance-system-6b836",
    storageBucket: "smart-attendance-system-6b836.firebasestorage.app",
    messagingSenderId: "7041538082",
    appId: "1:7041538082:web:34b0b9ab154397a3f9d27b",
    measurementId: "G-3G1GVLRZWD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore with settings to avoid "Offline" issues on some networks
// We use a specific settings object to force long polling if needed or improve stability
const db = initializeFirestore(app, {
    experimentalForceLongPolling: true, // Helps with firewall/proxy issues
    // localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) // Optional: offline persistence
});

const auth = getAuth(app);

export { app, db, auth, collection, addDoc, getDocs, doc, getDoc, setDoc, query, where, orderBy, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged };
