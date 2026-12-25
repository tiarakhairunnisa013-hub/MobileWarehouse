
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@student_app_user';

export default function RegisterScreen({
  onRegisterSuccess,
  onBackToLogin,
}) {
  const [name, setName] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = async () => {
    if (
      name.trim() === '' ||
      nim.trim() === '' ||
      email.trim() === '' ||
      password.trim() === '' ||
      confirmPassword.trim() === ''
    ) {
      Alert.alert('Validasi', 'Semua field wajib diisi.');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Validasi',
        'Password minimal 6 karakter.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Validasi',
        'Konfirmasi password tidak sesuai.'
      );
      return;
    }

    try {
      const storedUser = await AsyncStorage.getItem(USER_KEY);

      if (storedUser) {
        const existingUser = JSON.parse(storedUser);

        if (
          existingUser.email.toLowerCase() ===
          email.trim().toLowerCase()
        ) {
          Alert.alert(
            'Registrasi Gagal',
            'Email sudah terdaftar.'
          );
          return;
        }
      }

      const newUser = {
        name: name.trim(),
        nim: nim.trim(),
        email: email.trim(),
        password,
        prodi: 'Teknik Informatika',
      };

      await AsyncStorage.setItem(
        USER_KEY,
        JSON.stringify(newUser)
      );

      Alert.alert(
        'Berhasil',
        'Registrasi berhasil. Silakan login.',
        [
          {
            text: 'OK',
            onPress: onRegisterSuccess,
          },
        ]
      );
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Registrasi gagal.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>📦</Text>
        <Text style={styles.title}>Buat Akun</Text>
        <Text style={styles.subtitle}>
          Mobile Warehouse Management System
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nama Lengkap</Text>
        <TextInput
          style={styles.input}
          placeholder="Nama lengkap"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>NIM</Text>
        <TextInput
          style={styles.input}
          placeholder="Nomor induk mahasiswa"
          value={nim}
          onChangeText={setNim}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Minimal 6 karakter"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={styles.label}>Konfirmasi Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Ulangi password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <Pressable
          style={styles.registerButton}
          onPress={handleRegister}
        >
          <Text style={styles.registerButtonText}>
            Register
          </Text>
        </Pressable>

        <Pressable
          style={styles.backButton}
          onPress={onBackToLogin}
        >
          <Text style={styles.backButtonText}>
            Kembali ke Login
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f7fb',
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  icon: {
    fontSize: 55,
    marginBottom: 8,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center',
  },
  form: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  label: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
  },
  registerButton: {
    height: 50,
    backgroundColor: '#2563eb',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  registerButtonText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 14,
  },
  backButton: {
    height: 48,
    backgroundColor: '#f3f4f6',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  backButtonText: {
    color: '#374151',
    fontWeight: '700',
    fontSize: 13,
  },
});
