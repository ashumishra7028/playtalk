// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../features/auth/authSlice';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Validation Error', 'Please enter both email and password.');
      return;
    }

    try {
      dispatch(loginStart());

      // MOCK LOGIN LOGIC (Replace with backend API)
      setTimeout(() => {
        if (email === 'test@example.com' && password === '123456') {
          dispatch(loginSuccess({ user: { email }, token: 'mock-token' }));
          Alert.alert('Login Successful');
          navigation.navigate('HomeTab', {
            screen: 'Feed',
          });
          // TODO: navigate to Home
        } else {
          dispatch(loginFailure('Invalid credentials'));
          Alert.alert('Login Failed', 'Incorrect email or password.');
        }
      }, 1500);
    } catch (error) {
      dispatch(loginFailure('Something went wrong'));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login to App</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        onChangeText={setEmail}
        value={email}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Don't have an account? Register</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 26, fontWeight: '600', textAlign: 'center', marginBottom: 30 },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 16,
  },
  button: {
    backgroundColor: '#3897f0', padding: 14, borderRadius: 8, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16 },
  link: { marginTop: 20, color: '#3897f0', textAlign: 'center' },
});