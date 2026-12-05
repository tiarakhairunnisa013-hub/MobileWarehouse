
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function TransactionScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Transaksi</Text>
      <Text style={styles.subtitle}>
        Aktivitas barang masuk dan barang keluar
      </Text>

      {/* Barang Masuk */}
      <View style={styles.card}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>📥</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.cardTitle}>Barang Masuk</Text>
          <Text style={styles.description}>
            Penerimaan barang dari supplier
          </Text>
        </View>

        <View style={styles.numberBox}>
          <Text style={styles.total}>42</Text>
          <Text style={styles.unit}>Transaksi</Text>
        </View>
      </View>

      {/* Barang Keluar */}
      <View style={styles.card}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>📤</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.cardTitle}>Barang Keluar</Text>
          <Text style={styles.description}>
            Pengeluaran barang dari gudang
          </Text>
        </View>

        <View style={styles.numberBox}>
          <Text style={styles.total}>27</Text>
          <Text style={styles.unit}>Transaksi</Text>
        </View>
      </View>

      {/* Informasi */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Informasi</Text>
        <Text style={styles.infoText}>
          Fitur transaksi akan dikembangkan lebih lanjut pada Modul 5.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F7",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#49343A",
    marginTop: 25,
  },

  subtitle: {
    fontSize: 14,
    color: "#8E7B80",
    marginTop: 8,
    marginBottom: 35,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#F3E8E8",
    minHeight: 125,
  },

  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "#F6E3E6",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: 34,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#49343A",
    marginBottom: 8,
  },

  description: {
    fontSize: 12,
    color: "#8E7B80",
    lineHeight: 18,
  },

  numberBox: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 65,
    marginLeft: 5,
  },

  total: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#C98291",
  },

  unit: {
    fontSize: 11,
    color: "#8E7B80",
    fontWeight: "normal",
    marginTop: 3,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 22,
    marginTop: 10,
  },

  infoTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#49343A",
    marginBottom: 15,
  },

  infoText: {
    fontSize: 14,
    color: "#8E7B80",
    lineHeight: 23,
  },
});
