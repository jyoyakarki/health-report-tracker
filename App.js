import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Modal,
  Pressable,
  Alert,
  Platform,
} from 'react-native';

// Health Report Tracker - Homepage with Patient Registration Form

export default function HomePage() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [search, setSearch] = useState('');
  
  // Patient form states
  const [formVisible, setFormVisible] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');

  const categories = [
    { id: '1', title: 'Blood Pressure', subtitle: 'Track BP readings' },
    { id: '2', title: 'Blood Sugar', subtitle: 'Log glucose levels' },
    { id: '3', title: 'Medications', subtitle: 'Manage doses & times' },
    { id: '4', title: 'Appointments', subtitle: 'Upcoming visits' },
    { id: '5', title: 'Weight', subtitle: 'Weight progress' },
  ];

  function openMenu() {
    setMenuVisible(true);
  }

  function closeMenu() {
    setMenuVisible(false);
  }

  function onCategoryPress(cat) {
    Alert.alert('Category selected', `You tapped ${cat.title}`);
  }

  function onQuickAdd() {
    Alert.alert('Quick Add', 'Open quick add form (not implemented)');
  }

  // Patient form functions
  function openForm() {
    setFormVisible(true);
  }

  function closeForm() {
    setFormVisible(false);
  }

  function submitForm() {
    if (!patientName || !age || !address || !gender || !phone) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    Alert.alert(
      'Patient Registered Successfully!',
      `Name: ${patientName}\nAge: ${age}\nAddress: ${address}\nGender: ${gender}\nPhone: ${phone}`,
      [
        {
          text: 'OK',
          onPress: () => {
            // Clear form
            setPatientName('');
            setAge('');
            setAddress('');
            setGender('');
            setPhone('');
            closeForm();
          }
        }
      ]
    );
  }

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <SafeAreaView style={styles.container}>
        {/* Navbar */}
        <View style={styles.navbar}>
          <View style={styles.logoRow}>
            <Image
              source={{ uri: 'https://picsum.photos/seed/hrt/80/80' }}
              style={styles.logo}
            />
            <Text style={styles.appTitle}>Health Report Tracker</Text>
          </View>

          <TouchableOpacity onPress={openMenu} accessibilityLabel="Open menu">
            <View style={styles.hamburger}>
              <View style={styles.bar} />
              <View style={[styles.bar, { width: 20 }]} />
              <View style={[styles.bar, { width: 24 }]} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Modal for hamburger menu */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={menuVisible}
          onRequestClose={closeMenu}
        >
          <Pressable style={styles.modalOverlay} onPress={closeMenu}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Menu</Text>
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  closeMenu();
                  Alert.alert('Profile', 'Open profile screen');
                }}
              >
                <Text style={styles.modalItemText}>Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  closeMenu();
                  Alert.alert('Settings', 'Open settings');
                }}
              >
                <Text style={styles.modalItemText}>Settings</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  closeMenu();
                  Alert.alert('Help', 'Open help / docs');
                }}
              >
                <Text style={styles.modalItemText}>Help</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalItem, styles.signOutBtn]}
                onPress={() => {
                  closeMenu();
                  Alert.alert('Sign out', 'You have been signed out');
                }}
              >
                <Text style={[styles.modalItemText, { color: '#fff' }]}>Sign Out</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Modal>

        {/* Patient Registration Form Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={formVisible}
          onRequestClose={closeForm}
        >
          <Pressable style={styles.modalOverlay} onPress={closeForm}>
            <Pressable style={styles.formModalContent} onPress={(e) => e.stopPropagation()}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.formTitle}>Patient Registration</Text>
                
                <Text style={styles.label}>Patient Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter patient name"
                  value={patientName}
                  onChangeText={setPatientName}
                />

                <Text style={styles.label}>Age *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter age"
                  value={age}
                  onChangeText={setAge}
                  keyboardType="numeric"
                />

                <Text style={styles.label}>Address *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter address"
                  value={address}
                  onChangeText={setAddress}
                  multiline
                />

                <Text style={styles.label}>Gender *</Text>
                <View style={styles.genderContainer}>
                  <TouchableOpacity
                    style={[
                      styles.genderButton,
                      gender === 'Male' && styles.genderButtonActive
                    ]}
                    onPress={() => setGender('Male')}
                  >
                    <Text style={[
                      styles.genderButtonText,
                      gender === 'Male' && styles.genderButtonTextActive
                    ]}>
                      Male
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.genderButton,
                      gender === 'Female' && styles.genderButtonActive
                    ]}
                    onPress={() => setGender('Female')}
                  >
                    <Text style={[
                      styles.genderButtonText,
                      gender === 'Female' && styles.genderButtonTextActive
                    ]}>
                      Female
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.genderButton,
                      gender === 'Other' && styles.genderButtonActive
                    ]}
                    onPress={() => setGender('Other')}
                  >
                    <Text style={[
                      styles.genderButtonText,
                      gender === 'Other' && styles.genderButtonTextActive
                    ]}>
                      Other
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.label}>Phone Number *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter phone number"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />

                <View style={styles.buttonRow}>
                  <TouchableOpacity style={styles.cancelBtn} onPress={closeForm}>
                    <Text style={styles.cancelBtnText}>Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.submitBtn} onPress={submitForm}>
                    <Text style={styles.submitBtnText}>Register Patient</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </Pressable>
          </Pressable>
        </Modal>

        {/* Main content */}
        <ScrollView contentContainerStyle={styles.content}>
          {/* Add Patient Button */}
          <TouchableOpacity style={styles.addPatientBtn} onPress={openForm}>
            <Text style={styles.addPatientBtnText}>+ Add New Patient</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Search your reports</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search by category, date or note"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            onSubmitEditing={() => Alert.alert('Search', `Searching for "${search}"`)}
          />

          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity style={styles.quickAdd} onPress={onQuickAdd}>
              <Text style={styles.quickAddText}>+ Quick add</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.grid}>
            {categories.map((c) => (
              <CategoryCard key={c.id} item={c} onPress={() => onCategoryPress(c)} />
            ))}
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Recent Reports</Text>
          <TouchableOpacity
            style={[styles.reportCard, styles.shadow]}
            onPress={() => Alert.alert('Report', 'Open report details')}
          >
            <View>
              <Text style={styles.reportTitle}>BP - Oct 10, 2025</Text>
              <Text style={styles.reportSubtitle}>120/80 · Normal</Text>
            </View>
            <Text style={styles.chev}>&gt;</Text>
          </TouchableOpacity>

          <View style={{ height: 60 }} />
        </ScrollView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

function CategoryCard({ item, onPress }) {
  return (
    <TouchableOpacity style={[styles.card, styles.shadow]} onPress={onPress}>
      <View style={styles.cardIcon}>
        <Text style={styles.cardIconText}>{item.title.charAt(0)}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },
  navbar: {
    height: 64,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e6e6e6',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 10,
    marginRight: 12,
  },
  appTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  hamburger: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bar: {
    height: 3,
    width: 28,
    backgroundColor: '#333',
    marginVertical: 2,
    borderRadius: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  modalItem: {
    paddingVertical: 12,
  },
  modalItemText: {
    fontSize: 16,
  },
  signOutBtn: {
    marginTop: 8,
    backgroundColor: '#e53935',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  content: {
    padding: 16,
  },
  
  // Add Patient Button
  addPatientBtn: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#2196F3',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  addPatientBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  // Patient Form Modal Styles
  formModalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  formTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#555',
  },
  input: {
    backgroundColor: '#f5f5f5',
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    fontSize: 16,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  genderButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    marginHorizontal: 4,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  genderButtonActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  genderButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  genderButtonTextActive: {
    color: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 14,
    borderRadius: 10,
    marginRight: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cancelBtnText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  submitBtn: {
    flex: 1,
    backgroundColor: '#4caf50',
    paddingVertical: 14,
    borderRadius: 10,
    marginLeft: 8,
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  // Existing styles
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  quickAdd: {
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  quickAddText: {
    fontWeight: '600',
  },
  grid: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cardIconText: {
    fontSize: 18,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  reportCard: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reportTitle: {
    fontWeight: '700',
  },
  reportSubtitle: {
    color: '#666',
  },
  chev: {
    fontSize: 18,
    color: '#999',
  },

  // shadows (iOS + Android)
  shadow: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 6,
    },
    android: {
      elevation: 3,
    },
  }),
});
