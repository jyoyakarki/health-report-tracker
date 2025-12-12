// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getDatabase, ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";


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

let currentUserRecords = [];


// --- Register New User ---
window.registerUser = function(userData, msgEl) {
  const usersRef = ref(db, 'users/' + userData.username);
  
  onValue(usersRef, (snapshot) => {
    if (snapshot.exists()) {
      msgEl.className = 'message error';
      msgEl.innerText = '❌ Patient ID already exists! Please choose another.';
    } else {
      set(usersRef, userData)
        .then(() => {
          msgEl.className = 'message success';
          msgEl.innerText = '✅ Account created successfully! Please login.';
          
          setTimeout(() => {
            document.getElementById('regName').value = '';
            document.getElementById('regUsername').value = '';
            document.getElementById('regPassword').value = '';
            document.getElementById('regAge').value = '';
            document.getElementById('regGender').value = 'Male';
            document.getElementById('regBloodType').value = '';
            document.getElementById('regPhone').value = '';
            
            document.getElementById('registerSection').classList.add('hidden');
            document.getElementById('loginSection').classList.remove('hidden');
          }, 1500);
        })
        .catch((error) => {
          msgEl.className = 'message error';
          msgEl.innerText = '❌ Error: ' + error.message;
        });
    }
  }, { onlyOnce: true });
};


// --- Login User ---
window.loginUser = function(username, password, msgEl) {
  const userRef = ref(db, 'users/' + username);
  
  onValue(userRef, (snapshot) => {
    if (snapshot.exists()) {
      const userData = snapshot.val();
      
      if (userData.password === password) {
        msgEl.className = 'message success';
        msgEl.innerText = '✅ Login successful!';
        
        window.setCurrentUser(userData);
        
        setTimeout(() => {
          document.getElementById('authContainer').classList.add('hidden');
          document.getElementById('dashboardContainer').classList.remove('hidden');
          window.loadDashboard();
        }, 1000);
      } else {
        msgEl.className = 'message error';
        msgEl.innerText = '❌ Incorrect password!';
      }
    } else {
      msgEl.className = 'message error';
      msgEl.innerText = '❌ Patient ID not found! Please register first.';
    }
  }, { onlyOnce: true });
};


// --- Load Dashboard ---
window.loadDashboard = function() {
  const user = window.getCurrentUser();
  if (!user) return;
  
  const profileDisplay = document.getElementById('profileDisplay');
  profileDisplay.innerHTML = `
    <h2>👤 ${user.name}</h2>
    <div class="profile-info">
      <div class="profile-item">
        <div class="profile-label">Patient ID</div>
        <div class="profile-value">${user.username}</div>
      </div>
      <div class="profile-item">
        <div class="profile-label">Age</div>
        <div class="profile-value">${user.age} years</div>
      </div>
      <div class="profile-item">
        <div class="profile-label">Gender</div>
        <div class="profile-value">${user.gender}</div>
      </div>
      <div class="profile-item">
        <div class="profile-label">Blood Type</div>
        <div class="profile-value">${user.bloodType}</div>
      </div>
      <div class="profile-item">
        <div class="profile-label">Phone</div>
        <div class="profile-value">${user.phone}</div>
      </div>
    </div>
  `;
  
  loadStats(user.username);
};


// --- Load Stats ---
function loadStats(username) {
  const recordsRef = ref(db, 'records/' + username);
  
  onValue(recordsRef, (snapshot) => {
    let totalRecords = 0;
    let totalVisits = 0;
    
    if (snapshot.exists()) {
      snapshot.forEach(() => {
        totalRecords++;
        totalVisits++;
      });
    }
    
    const statsDisplay = document.getElementById('statsDisplay');
    statsDisplay.innerHTML = `
      <div class="stat-card">
        <div class="stat-number">${totalRecords}</div>
        <div class="stat-label">Total Records</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${totalVisits}</div>
        <div class="stat-label">Doctor Visits</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${new Date().getFullYear()}</div>
        <div class="stat-label">Current Year</div>
      </div>
    `;
  }, { onlyOnce: true });
}


// --- Submit Medical Record ---
window.submitRecord = function() {
  const user = window.getCurrentUser();
  if (!user) return;
  
  // Visit Information
  const hospitalName = document.getElementById('hospitalName').value.trim();
  const doctorName = document.getElementById('doctorName').value.trim();
  const department = document.getElementById('department').value;
  const visitDate = document.getElementById('visitDate').value || new Date().toLocaleDateString();
  
  // Symptoms
  const chiefComplaint = document.getElementById('chiefComplaint').value.trim();
  const symptoms = document.getElementById('symptoms').value.trim();
  const duration = document.getElementById('duration').value.trim();
  
  // Vital Signs
  const bloodPressure = document.getElementById('bloodPressure').value.trim();
  const temperature = document.getElementById('temperature').value.trim();
  const heartRate = document.getElementById('heartRate').value.trim();
  const weight = document.getElementById('weight').value.trim();
  const otherVitals = document.getElementById('otherVitals').value.trim();
  
  // Diagnosis
  const diagnosis = document.getElementById('diagnosis').value.trim();
  const severity = document.getElementById('severity').value;
  
  // Prescription
  const prescription = document.getElementById('prescription').value.trim();
  const medicineInstructions = document.getElementById('medicineInstructions').value.trim();
  
  // Lab Tests
  const labTests = document.getElementById('labTests').value.trim();
  const testResults = document.getElementById('testResults').value.trim();
  
  // Follow-up
  const followupRequired = document.getElementById('followupRequired').value;
  const followupDate = document.getElementById('followupDate').value;
  const doctorAdvice = document.getElementById('doctorAdvice').value.trim();
  const notes = document.getElementById('notes').value.trim();
  const billAmount = document.getElementById('billAmount').value.trim();
  
  // Get scanned reports
  const scannedReports = window.getScannedReports();
  
  const msgEl = document.getElementById('recordMsg');
  
  // Validation
  if (!hospitalName || !doctorName || !department || !chiefComplaint || !symptoms || !diagnosis) {
    msgEl.className = 'message error';
    msgEl.innerText = '❌ Please fill all required fields (marked with *)';
    return;
  }
  
  const recordData = {
    patientId: user.username,
    patientName: user.name,
    
    // Visit Info
    hospitalName,
    doctorName,
    department,
    visitDate,
    
    // Symptoms
    chiefComplaint,
    symptoms,
    duration: duration || 'Not specified',
    
    // Vital Signs
    vitals: {
      bloodPressure: bloodPressure || 'Not recorded',
      temperature: temperature || 'Not recorded',
      heartRate: heartRate || 'Not recorded',
      weight: weight || 'Not recorded',
      other: otherVitals || 'None'
    },
    
    // Diagnosis
    diagnosis,
    severity: severity || 'Not specified',
    
    // Prescription
    prescription: prescription || 'No prescription',
    medicineInstructions: medicineInstructions || 'No special instructions',
    
    // Lab Tests
    labTests: labTests || 'No tests ordered',
    testResults: testResults || 'Pending',
    
    // Follow-up
    followupRequired,
    followupDate: followupDate || 'Not scheduled',
    doctorAdvice: doctorAdvice || 'None',
    notes: notes || 'None',
    billAmount: billAmount || 'Not recorded',
    
    // Scanned Reports
    scannedReports: scannedReports || [],
    
    // Metadata
    recordDate: new Date().toLocaleDateString(),
    recordTime: new Date().toLocaleTimeString(),
    createdAt: new Date().toISOString()
  };
  
  const recordsRef = ref(db, 'records/' + user.username);
  
  push(recordsRef, recordData)
    .then(() => {
      msgEl.className = 'message success';
      msgEl.innerText = '✅ Medical record saved successfully!';
      
      // Clear all fields
      clearRecordForm();
      
      setTimeout(() => {
        msgEl.style.display = 'none';
        document.getElementById('addRecordContainer').classList.add('hidden');
        document.getElementById('dashboardContainer').classList.remove('hidden');
        loadDashboard();
      }, 2000);
    })
    .catch((error) => {
      msgEl.className = 'message error';
      msgEl.innerText = '❌ Error: ' + error.message;
    });
};


// --- Clear Record Form ---
function clearRecordForm() {
  document.getElementById('hospitalName').value = '';
  document.getElementById('doctorName').value = '';
  document.getElementById('department').value = '';
  document.getElementById('visitDate').value = '';
  document.getElementById('chiefComplaint').value = '';
  document.getElementById('symptoms').value = '';
  document.getElementById('duration').value = '';
  document.getElementById('bloodPressure').value = '';
  document.getElementById('temperature').value = '';
  document.getElementById('heartRate').value = '';
  document.getElementById('weight').value = '';
  document.getElementById('otherVitals').value = '';
  document.getElementById('diagnosis').value = '';
  document.getElementById('severity').value = '';
  document.getElementById('prescription').value = '';
  document.getElementById('medicineInstructions').value = '';
  document.getElementById('labTests').value = '';
  document.getElementById('testResults').value = '';
  document.getElementById('followupRequired').value = 'No';
  document.getElementById('followupDate').value = '';
  document.getElementById('doctorAdvice').value = '';
  document.getElementById('notes').value = '';
  document.getElementById('billAmount').value = '';
  
  window.clearScannedReports();
}


// --- Load All Records ---
window.loadRecords = function() {
  const user = window.getCurrentUser();
  if (!user) return;
  
  const recordsList = document.getElementById('recordsList');
  recordsList.innerHTML = '<div style="text-align: center; padding: 20px; color: #667eea;">Loading your medical history...</div>';
  
  const recordsRef = ref(db, 'records/' + user.username);
  
  onValue(recordsRef, (snapshot) => {
    currentUserRecords = [];
    
    if (snapshot.exists()) {
      snapshot.forEach((childSnapshot) => {
        const record = childSnapshot.val();
        record.id = childSnapshot.key;
        currentUserRecords.push(record);
      });
      
      currentUserRecords.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      displayRecords(currentUserRecords);
    } else {
      recordsList.innerHTML = `
        <div class="no-records">
          <div class="no-records-icon">📋</div>
          <h3>No Medical Records Yet</h3>
          <p>Start adding your doctor visits to build your complete health history.</p>
        </div>
      `;
    }
  });
};


// --- Display Records ---
function displayRecords(records) {
  const recordsList = document.getElementById('recordsList');
  let html = '';
  
  records.forEach(record => {
    html += `
      <div class="record-card">
        <div class="record-header">
          <div>
            <div class="record-date">📅 ${record.visitDate}</div>
            <div class="record-time">🕐 ${record.recordTime}</div>
          </div>
          <button class="delete-btn" onclick="deleteRecord('${record.id}')">🗑️ Delete</button>
        </div>
        
        <div class="record-section">
          <div class="record-label">🏥 Hospital/Clinic</div>
          <div class="record-value">${record.hospitalName}</div>
        </div>
        
        <div class="record-section">
          <div class="record-label">👨‍⚕️ Doctor & Department</div>
          <div class="record-value">Dr. ${record.doctorName} - ${record.department}</div>
        </div>
        
        <div class="record-section">
          <div class="record-label">😷 Chief Complaint</div>
          <div class="record-value">${record.chiefComplaint}</div>
        </div>
        
        <div class="record-section">
          <div class="record-label">📝 Symptoms</div>
          <div class="record-value">${record.symptoms}${record.duration !== 'Not specified' ? '<br><strong>Duration:</strong> ' + record.duration : ''}</div>
        </div>
        
        ${hasVitals(record.vitals) ? `
          <div class="info-box vitals">
            <div class="box-label vitals">🩺 Vital Signs</div>
            <div class="box-text vitals">
              ${record.vitals.bloodPressure !== 'Not recorded' ? '• BP: ' + record.vitals.bloodPressure + '<br>' : ''}
              ${record.vitals.temperature !== 'Not recorded' ? '• Temp: ' + record.vitals.temperature + '<br>' : ''}
              ${record.vitals.heartRate !== 'Not recorded' ? '• Heart Rate: ' + record.vitals.heartRate + '<br>' : ''}
              ${record.vitals.weight !== 'Not recorded' ? '• Weight: ' + record.vitals.weight + '<br>' : ''}
              ${record.vitals.other !== 'None' ? '• Other: ' + record.vitals.other : ''}
            </div>
          </div>
        ` : ''}
        
        <div class="info-box diagnosis">
          <div class="box-label diagnosis">🔬 Diagnosis</div>
          <div class="box-text diagnosis">${record.diagnosis}${record.severity !== 'Not specified' ? '<br><strong>Severity:</strong> ' + record.severity : ''}</div>
        </div>
        
        ${record.prescription !== 'No prescription' ? `
          <div class="info-box prescription">
            <div class="box-label prescription">💊 Prescription</div>
            <div class="box-text prescription">${record.prescription}${record.medicineInstructions !== 'No special instructions' ? '<br><br><strong>Instructions:</strong><br>' + record.medicineInstructions : ''}</div>
          </div>
        ` : ''}
        
        ${record.labTests !== 'No tests ordered' ? `
          <div class="info-box tests">
            <div class="box-label tests">🧪 Lab Tests</div>
            <div class="box-text tests">${record.labTests}${record.testResults !== 'Pending' ? '<br><br><strong>Results:</strong><br>' + record.testResults : ''}</div>
          </div>
        ` : ''}
        
        ${record.doctorAdvice !== 'None' ? `
          <div class="record-section">
            <div class="record-label">💡 Doctor's Advice</div>
            <div class="record-value">${record.doctorAdvice}</div>
          </div>
        ` : ''}
        
        ${record.followupRequired === 'Yes' ? `
          <div class="record-section">
            <div class="record-label">📆 Follow-up</div>
            <div class="record-value">${record.followupDate}</div>
          </div>
        ` : ''}
        
        ${record.billAmount !== 'Not recorded' ? `
          <div class="record-section">
            <div class="record-label">💰 Bill Amount</div>
            <div class="record-value">${record.billAmount}</div>
          </div>
        ` : ''}
        
        ${record.scannedReports && record.scannedReports.length > 0 ? `
          <div class="record-section">
            <div class="record-label">📄 Scanned Reports (${record.scannedReports.length})</div>
            <div class="report-images">
              ${record.scannedReports.map((img, idx) => `
                <div class="report-image" onclick="window.open('${img}', '_blank')">
                  <img src="${img}" alt="Report ${idx + 1}">
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        ${record.notes !== 'None' ? `
          <div class="record-section">
            <div class="record-label">📝 Additional Notes</div>
            <div class="record-value">${record.notes}</div>
          </div>
        ` : ''}
      </div>
    `;
  });
  
  recordsList.innerHTML = html;
}


// --- Check if vitals were recorded ---
function hasVitals(vitals) {
  return vitals.bloodPressure !== 'Not recorded' || 
         vitals.temperature !== 'Not recorded' || 
         vitals.heartRate !== 'Not recorded' || 
         vitals.weight !== 'Not recorded' || 
         vitals.other !== 'None';
}


// --- Delete Record ---
window.deleteRecord = function(recordId) {
  const user = window.getCurrentUser();
  if (!user) return;
  
  if (confirm('Are you sure you want to delete this medical record?')) {
    const recordRef = ref(db, 'records/' + user.username + '/' + recordId);
    
    set(recordRef, null)
      .then(() => {
        alert('✅ Record deleted successfully!');
        loadRecords();
      })
      .catch((error) => {
        alert('❌ Error deleting record: ' + error.message);
      });
  }
};


// --- Load Profile for Editing ---
window.loadProfileForEdit = function() {
  const user = window.getCurrentUser();
  if (!user) return;
  
  document.getElementById('editName').value = user.name;
  document.getElementById('editAge').value = user.age;
  document.getElementById('editGender').value = user.gender;
  document.getElementById('editBloodType').value = user.bloodType;
  document.getElementById('editPhone').value = user.phone;
};


// --- Save Profile ---
window.saveProfile = function() {
  const user = window.getCurrentUser();
  if (!user) return;
  
  const name = document.getElementById('editName').value.trim();
  const age = document.getElementById('editAge').value;
  const gender = document.getElementById('editGender').value;
  const bloodType = document.getElementById('editBloodType').value;
  const phone = document.getElementById('editPhone').value.trim();
  const msgEl = document.getElementById('editMsg');
  
  if (!name || !age || !phone) {
    msgEl.className = 'message error';
    msgEl.innerText = '❌ Please fill all fields!';
    return;
  }
  
  const updatedUser = {
    ...user,
    name,
    age,
    gender,
    bloodType: bloodType || 'Not specified',
    phone
  };
  
  const userRef = ref(db, 'users/' + user.username);
  
  set(userRef, updatedUser)
    .then(() => {
      msgEl.className = 'message success';
      msgEl.innerText = '✅ Profile updated successfully!';
      
      window.setCurrentUser(updatedUser);
      
      setTimeout(() => {
        document.getElementById('editProfileContainer').classList.add('hidden');
        document.getElementById('dashboardContainer').classList.remove('hidden');
        loadDashboard();
      }, 1500);
    })
    .catch((error) => {
      msgEl.className = 'message error';
      msgEl.innerText = '❌ Error: ' + error.message;
    });
};