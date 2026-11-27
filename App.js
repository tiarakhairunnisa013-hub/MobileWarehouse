import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';

export default function App() {
  const handlePress = () => {
    Alert.alert('Mobile Warehouse', 'Project berhasil dijalankan!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🎀</Text>
      <Text style={styles.title}>Mobile Warehouse</Text>
      <Text style={styles.subtitle}>Management System</Text>
      <Text style={styles.company}>Blossom Beauty Warehouse</Text>

      <View style={styles.identity}>
        <Text style={styles.identityText}>Nama: Tiara Khairunnisa</Text>
        <Text style={styles.identityText}>NIM: 202413005</Text>
        <Text style={styles.identityText}>Program Studi: Sistem Informasi</Text>
      </View>

      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Mulai Aplikasi</Text>
      </Pressable>
    </View>
  );
}

const PRIMARY = '#db2777';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdf2f8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  icon: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: '#831843', textAlign: 'center' },
  subtitle: { fontSize: 17, fontWeight: '600', color: PRIMARY, marginTop: 4 },
  company: { fontSize: 15, fontWeight: '700', color: '#9d174d', marginTop: 10, marginBottom: 24 },
  identity: { alignItems: 'center', marginBottom: 28 },
  identityText: { fontSize: 14, color: '#831843', lineHeight: 22 },
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
});