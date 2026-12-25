import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

const C = {
  bg: "#FFF9F7",
  primary: "#C98291",
  dark: "#49343A",
  muted: "#8E7B80",
  soft: "#F6E3E6",
  white: "#FFFFFF",
  line: "#F0DDE1",
};

export default function ProfileScreen({ onLogout }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>T</Text>
        </View>

        <Text style={styles.name}>Tiara Khairunnisa</Text>
        <Text style={styles.nim}>202413005</Text>
        <Text style={styles.prodi}>Sistem Informasi</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informasi Akun</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>Tiara Khairunnisa</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>NIM</Text>
          <Text style={styles.value}>202413005</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>Sistem Informasi</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
        <Text style={styles.description}>
          Mobile Warehouse Management System merupakan aplikasi pembelajaran
          React Native yang dikembangkan secara bertahap.
        </Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
    paddingHorizontal: 20,
    paddingTop: 55,
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: 25,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: C.primary,
    fontSize: 34,
    fontWeight: "800",
  },
  name: {
    fontSize: 21,
    fontWeight: "800",
    color: C.dark,
  },
  nim: {
    fontSize: 13,
    color: C.primary,
    marginTop: 4,
  },
  prodi: {
    fontSize: 12,
    color: C.muted,
    marginTop: 3,
  },
  card: {
    backgroundColor: C.white,
    borderRadius: 17,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#F7ECEE",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: C.dark,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  label: {
    fontSize: 11,
    color: C.muted,
  },
  value: {
    fontSize: 11,
    fontWeight: "700",
    color: C.dark,
  },
  description: {
    fontSize: 12,
    lineHeight: 20,
    color: C.muted,
  },
  logoutButton: {
    backgroundColor: C.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  logoutText: {
    color: C.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
