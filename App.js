// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";


// --- Firebase Config ---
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
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


// --- Submit Form Function ---
window.submitForm = function () {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const address = document.getElementById("address").value;
  const gender = document.getElementById("gender").value;
  const phone = document.getElementById("phone").value;

  if (!name || !age || !address || !gender || !phone) {
    document.getElementById("msg").innerText = "❌ Please fill all fields!";
    return;
  }

  const patientData = {
    name,
    age,
    address,
    gender,
    phone,
    createdAt: new Date().toISOString(),
  };

  const patientsRef = ref(db, "patients");

  push(patientsRef, patientData)
    .then(() => {
      document.getElementById("msg").innerText = "✅ Patient Saved Successfully!";
      document.getElementById("name").value = "";
      document.getElementById("age").value = "";
      document.getElementById("address").value = "";
      document.getElementById("gender").value = "Male";
      document.getElementById("phone").value = "";
    })
    .catch((error) => {
      document.getElementById("msg").innerText = "❌ Error: " + error.message;
    });
};
