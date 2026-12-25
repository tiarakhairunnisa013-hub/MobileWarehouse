import React, { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Modal,
} from "react-native";

const C = {
  bg: "#FFF9F7",
  primary: "#C98291",
  dark: "#49343A",
  muted: "#8E7B80",
  soft: "#F6E3E6",
  soft2: "#FBEFF0",
  white: "#FFFFFF",
  line: "#F0DDE1",
};

export default function HomeScreen() {
  const [notificationVisible, setNotificationVisible] = useState(false);
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const loadDashboard = async () => {
        try {
          const productData = await AsyncStorage.getItem(
            "@mobile_warehouse_products",
          );
          const transactionData = await AsyncStorage.getItem(
            "@mobile_warehouse_transactions",
          );

          setProducts(productData ? JSON.parse(productData) : []);
          setTransactions(transactionData ? JSON.parse(transactionData) : []);
        } catch (error) {
          console.log("Gagal mengambil data dashboard:", error);
        }
      };

      loadDashboard();
    }, []),
  );

  const totalBarang = products.length;
  const totalStok = products.reduce(
    (total, item) => total + Number(item.stock || 0),
    0,
  );
  const totalMasuk = transactions.filter(
    (item) => item.type === "Masuk",
  ).length;
  const totalKeluar = transactions.filter(
    (item) => item.type === "Keluar",
  ).length;

  const menuItems = [
    { icon: "📋", title: "Data Barang", desc: "Lihat persediaan" },
    { icon: "📥", title: "Barang Masuk", desc: "Penerimaan stok" },
    { icon: "📤", title: "Barang Keluar", desc: "Pengeluaran stok" },
    { icon: "👤", title: "Profil Saya", desc: "Informasi akun" },
  ];

  return (
    <View style={styles.page}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.company}>PT. 202413005</Text>
            <Text style={styles.title}>Dashboard</Text>
            <Text style={styles.subtitle}>Warehouse overview</Text>
          </View>

          <Pressable
            style={styles.avatar}
            onPress={() => setNotificationVisible(true)}
          >
            <Text style={styles.avatarText}>🔔</Text>
          </Pressable>
        </View>

        <View style={styles.welcomeCard}>
          <View style={styles.welcomeText}>
            <Text style={styles.welcomeSmall}>✨ Welcome back</Text>
            <Text style={styles.welcomeTitle}>Halo, Tiara!</Text>
            <Text style={styles.welcomeDesc}>
              Selamat datang di Mobile Warehouse Management System PT.
              202413005.
            </Text>
          </View>
          <Text style={styles.welcomeIcon}>📦</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ringkasan Gudang</Text>
          <Text style={styles.today}>Data saat ini</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📦</Text>
            <Text style={styles.statNumber}>{totalBarang}</Text>
            <Text style={styles.statLabel}>Total Barang</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📊</Text>
            <Text style={styles.statNumber}>{totalStok}</Text>
            <Text style={styles.statLabel}>Total Stok</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📥</Text>
            <Text style={styles.statNumber}>{totalMasuk}</Text>
            <Text style={styles.statLabel}>Barang Masuk</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📤</Text>
            <Text style={styles.statNumber}>{totalKeluar}</Text>
            <Text style={styles.statLabel}>Barang Keluar</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Menu Utama</Text>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <Pressable key={index} style={styles.menuCard}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuDesc}>{item.desc}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Informasi</Text>
          <Text style={styles.infoDesc}>
            Gunakan aplikasi ini untuk mengelola data barang dan aktivitas
            gudang secara lebih terstruktur.
          </Text>
        </View>

        <Text style={styles.footer}>Mobile Warehouse Management System</Text>
        <Text style={styles.version}>Modul 2 • React Native + Expo</Text>
      </ScrollView>

      <Modal
        visible={notificationVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setNotificationVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIconCircle}>
              <Text style={styles.modalIcon}>🔔</Text>
            </View>

            <Text style={styles.modalTitle}>Notifikasi</Text>
            <Text style={styles.modalMessage}>Belum ada notifikasi baru.</Text>

            <Pressable
              style={styles.modalButton}
              onPress={() => setNotificationVisible(false)}
            >
              <Text style={styles.modalButtonText}>Mengerti</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.bg },
  container: { flex: 1, paddingHorizontal: 18 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 48,
    marginBottom: 20,
  },
  company: {
    color: C.primary,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  title: {
    color: C.dark,
    fontSize: 27,
    fontWeight: "800",
    marginTop: 3,
  },
  subtitle: { color: C.muted, fontSize: 12, marginTop: 2 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#F2D1D8",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: C.dark, fontSize: 18, fontWeight: "800" },
  welcomeCard: {
    minHeight: 132,
    backgroundColor: "#F2D1D8",
    borderRadius: 21,
    padding: 18,
    marginBottom: 23,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  welcomeText: { flex: 1, paddingRight: 6 },
  welcomeSmall: {
    color: "#76565F",
    fontSize: 10,
    fontWeight: "700",
    marginBottom: 10,
  },
  welcomeTitle: {
    color: C.dark,
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 5,
  },
  welcomeDesc: {
    color: "#76565F",
    fontSize: 11,
    lineHeight: 17,
  },
  welcomeIcon: { fontSize: 37, marginLeft: 4 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    color: C.dark,
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 14,
  },
  today: { color: "#A9959A", fontSize: 10, marginBottom: 14 },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statCard: {
    width: "48.5%",
    backgroundColor: C.soft2,
    borderRadius: 17,
    minHeight: 106,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  statIcon: { fontSize: 21, marginBottom: 6 },
  statNumber: { color: C.dark, fontSize: 18, fontWeight: "800" },
  statLabel: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
    textAlign: "center",
  },
  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  menuCard: {
    width: "48.5%",
    minHeight: 94,
    backgroundColor: C.soft,
    borderRadius: 17,
    padding: 13,
    marginBottom: 11,
  },
  menuIcon: { fontSize: 22, marginBottom: 8 },
  menuTitle: { color: C.dark, fontSize: 12, fontWeight: "800" },
  menuDesc: { color: C.muted, fontSize: 10, marginTop: 4 },
  infoCard: {
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 16,
    marginTop: 1,
    marginBottom: 20,
  },
  infoTitle: {
    color: C.dark,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 6,
  },
  infoDesc: { color: C.muted, fontSize: 11, lineHeight: 17 },
  footer: { textAlign: "center", color: C.muted, fontSize: 10 },
  version: {
    textAlign: "center",
    color: "#B7A6AA",
    fontSize: 9,
    marginTop: 4,
    marginBottom: 25,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(48, 31, 36, 0.38)",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  modalCard: {
    width: "100%",
    backgroundColor: C.white,
    borderRadius: 22,
    padding: 23,
    alignItems: "center",
  },
  modalIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: C.soft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13,
  },
  modalIcon: { fontSize: 25 },
  modalTitle: {
    color: C.dark,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 7,
  },
  modalMessage: {
    color: C.muted,
    fontSize: 12,
    textAlign: "center",
    marginBottom: 20,
  },
  modalButton: {
    width: "100%",
    backgroundColor: C.primary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  modalButtonText: {
    color: C.white,
    fontSize: 13,
    fontWeight: "800",
  },
});
