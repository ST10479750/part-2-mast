// screens/LoginScreen.tsx

import React, { useState } from 'react'; //
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from 'react-native';

const CHEF_USERNAME = 'chef';
const CHEF_PASSWORD = 'password123'; 
const THEME_ACCENT = '#FFD700';

const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Authentication Logic
    if (username === CHEF_USERNAME && password === CHEF_PASSWORD) {
      Alert.alert("Login Successful", "Welcome back, Chef! Proceeding to the Recipe Book.");
      // Navigate to the screen for adding items (Screen 5) after successful login
      navigation.navigate('AddDish'); 
    } else {
      Alert.alert("Login Failed", "Incorrect credentials. Try 'chef'/'password123'.");
    }
  };

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CHEF LOGIN</Text>
      
      {/* Input Field: Username */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      {/* Input Field: Password */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      {/* Login Button */}
      <CustomButton title="LOGIN" onPress={handleLogin} style={styles.loginButton} />
      
    </View>
  );
};

const styles = StyleSheet.create({
  // Styling implementation to match provided screens
  container: { flex: 1, padding: 30, backgroundColor: '#1E1E1E', justifyContent: 'center' },
  header: { fontSize: 30, fontWeight: 'bold', color: THEME_ACCENT, textAlign: 'center', marginBottom: 50, textTransform: 'uppercase' },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 16, color: 'white', marginBottom: 5 },
  input: { height: 50, backgroundColor: '#333', color: 'white', paddingHorizontal: 15, borderRadius: 8, borderBottomColor: THEME_ACCENT, borderBottomWidth: 1 },
  button: { paddingVertical: 15, borderRadius: 25 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', fontSize: 18, textTransform: 'uppercase' },
  loginButton: { backgroundColor: THEME_ACCENT, marginTop: 30 },
});

export default LoginScreen;