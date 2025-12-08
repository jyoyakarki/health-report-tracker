// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkHq5CykwaKXTanbPI19DoGzFOixOklCg",
  authDomain: "healthtracker-1581f.firebaseapp.com",
  projectId: "healthtracker-1581f",
  storageBucket: "healthtracker-1581f.firebasestorage.app",
  messagingSenderId: "301899830572",
  appId: "1:301899830572:web:e9601086767a9bf5148889",
  measurementId: "G-VZ5F72VBHQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

