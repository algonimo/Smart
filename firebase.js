const firebase = require('firebase/compat/app');
require('firebase/compat/firestore');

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
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

console.log("Firebase Connected via Web SDK");

module.exports = db;
