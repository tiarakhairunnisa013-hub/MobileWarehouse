
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";

export default function ProductScreen() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: "1",
      code: "BRG001",
      name: "Laptop Asus",
      category: "Elektronik",
      location: "Rak A1",
      stock: 12,
    },
    {
      id: "2",
      code: "BRG002",
      name: "Mouse Logitech",
      category: "Aksesoris",
      location: "Rak A2",
      stock: 25,
    },
    {
      id: "3",
      code: "BRG003",
      name: "Keyboard",
      category: "Aksesoris",
      location: "Rak A2",
      stock: 18,
    },
    {
      id: "4",
      code: "BRG004",
      name: "Monitor Samsung",
      category: "Elektronik",
      location: "Rak B1",
      stock: 8,
    },
    {
      id: "5",
      code: "BRG005",
      name: "Printer Epson",
      category: "Elektronik",
      location: "Rak B2",
      stock: 10,
    },
    {
      id: "6",
      code: "BRG006",
      name: "Keyboard Logitech",
      category: "Aksesoris",
      location: "Rak A3",
      stock: 15,
    },
    {
      id: "7",
      code: "BRG007",
      name: "Mouse Wireless",
      category: "Aksesoris",
      location: "Rak A3",
      stock: 20,
    },
    {
      id: "8",
      code: "BRG008",
      name: "Monitor LG",
      category: "Elektronik",
      location: "Rak B3",
      stock: 8,
    },
    {
      id: "9",
      code: "BRG009",
      name: "Kabel HDMI",
      category: "Aksesoris",
      location: "Rak A4",
      stock: 25,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Data Barang</Text>
        <Text style={styles.subtitle}>
          Kelola informasi persediaan gudang
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryLabel}>Total Jenis Barang</Text>
          <Text style={styles.summaryNumber}>{products.length}</Text>
        </View>
        <View style={styles.summaryIcon}>
          <Text style={styles.icon}>📦</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Daftar Barang</Text>
        <Text style={styles.sectionCount}>9 Barang</Text>
      </View>

      {products.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.productCard}
          activeOpacity={0.7}
          onPress={() => setSelectedProduct(item)}
        >
          <View style={styles.productIcon}>
            <Text style={styles.productEmoji}>📦</Text>
          </View>

          <View style={styles.productInfo}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productCode}>{item.code}</Text>
            <Text style={styles.productCategory}>{item.category}</Text>
          </View>

          <View style={styles.stockContainer}>
            <Text style={styles.stockNumber}>{item.stock}</Text>
            <Text style={styles.stockLabel}>Stok</Text>
          </View>
        </TouchableOpacity>
      ))}

      <Modal
        visible={selectedProduct !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedProduct(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {selectedProduct && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Detail Barang</Text>
                  <TouchableOpacity
                    onPress={() => setSelectedProduct(null)}
                  >
                    <Text style={styles.closeIcon}>✕</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.modalProductIcon}>
                  <Text style={styles.modalEmoji}>📦</Text>
                </View>

                <Text style={styles.modalProductName}>
                  {selectedProduct.name}
                </Text>
                <Text style={styles.modalCode}>
                  {selectedProduct.code}
                </Text>

                <View style={styles.detailList}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Kategori</Text>
                    <Text style={styles.detailValue}>
                      {selectedProduct.category}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Lokasi</Text>
                    <Text style={styles.detailValue}>
                      {selectedProduct.location}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Jumlah Stok</Text>
                    <Text style={styles.detailValue}>
                      {selectedProduct.stock} Unit
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setSelectedProduct(null)}
                >
                  <Text style={styles.closeButtonText}>Tutup</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F7",
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 30,
    marginBottom: 23,
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#49343A",
  },

  subtitle: {
    fontSize: 13,
    color: "#8E7B80",
    marginTop: 6,
  },

  summaryCard: {
    backgroundColor: "#F6E3E6",
    borderRadius: 18,
    padding: 19,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 27,
  },

  summaryLabel: {
    fontSize: 13,
    color: "#8E626C",
  },

  summaryNumber: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#49343A",
    marginTop: 5,
  },

  summaryIcon: {
    width: 53,
    height: 53,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: 26,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#49343A",
  },

  sectionCount: {
    fontSize: 12,
    color: "#8E7B80",
  },

  productCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F3E8E8",
  },

  productIcon: {
    width: 49,
    height: 49,
    borderRadius: 14,
    backgroundColor: "#F6E3E6",
    alignItems: "center",
    justifyContent: "center",
  },

  productEmoji: {
    fontSize: 23,
  },

  productInfo: {
    flex: 1,
    marginLeft: 13,
  },

  productName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#49343A",
  },

  productCode: {
    fontSize: 11,
    color: "#A18D92",
    marginTop: 4,
  },

  productCategory: {
    fontSize: 11,
    color: "#C98291",
    marginTop: 3,
  },

  stockContainer: {
    alignItems: "center",
    minWidth: 43,
    marginLeft: 5,
  },

  stockNumber: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#C98291",
  },

  stockLabel: {
    fontSize: 10,
    color: "#8E7B80",
    marginTop: 2,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(50,30,35,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 22,
  },

  modalCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 22,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#49343A",
  },

  closeIcon: {
    fontSize: 19,
    color: "#8E7B80",
    padding: 4,
  },

  modalProductIcon: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: "#F6E3E6",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 22,
  },

  modalEmoji: {
    fontSize: 30,
  },

  modalProductName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#49343A",
    textAlign: "center",
    marginTop: 13,
  },

  modalCode: {
    fontSize: 12,
    color: "#A18D92",
    textAlign: "center",
    marginTop: 5,
  },

  detailList: {
    marginTop: 23,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#F3E8E8",
  },

  detailLabel: {
    fontSize: 13,
    color: "#8E7B80",
  },

  detailValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#49343A",
  },

  closeButton: {
    backgroundColor: "#C98291",
    borderRadius: 13,
    padding: 14,
    alignItems: "center",
    marginTop: 24,
  },

  closeButtonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
