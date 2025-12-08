import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDkHq5CykwaKXTanbPI19DoGzFOixOklCg",
  authDomain: "healthtracker-1581f.firebaseapp.com",
  projectId: "healthtracker-1581f",
  storageBucket: "healthtracker-1581f.appspot.com",
  messagingSenderId: "301899830572",
  appId: "1:301899830572:web:e9601086767a9bf5148889",
  measurementId: "G-VZ5F72VBHQ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);


