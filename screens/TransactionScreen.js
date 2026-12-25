import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  Modal,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PRODUCT_KEY = "@mobile_warehouse_products";
const TRANSACTION_KEY = "@mobile_warehouse_transactions";

export default function TransactionScreen() {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [transactionType, setTransactionType] = useState("Masuk");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [historyFilter, setHistoryFilter] = useState("Semua");
  const [historySearch, setHistorySearch] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const productData = await AsyncStorage.getItem(PRODUCT_KEY);
      const transactionData = await AsyncStorage.getItem(TRANSACTION_KEY);

      if (productData) {
        setProducts(JSON.parse(productData));
      }

      if (transactionData) {
        setTransactions(JSON.parse(transactionData));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const saveProducts = async (data) => {
    await AsyncStorage.setItem(PRODUCT_KEY, JSON.stringify(data));
  };

  const saveTransactions = async (data) => {
    await AsyncStorage.setItem(TRANSACTION_KEY, JSON.stringify(data));
  };

  const handleOpenTransaction = (type) => {
    setTransactionType(type);
    setSelectedProduct(null);
    setQuantity("");
    setModalVisible(true);
  };

  const handleTransaction = async () => {
    if (!selectedProduct) {
      Alert.alert("Validasi", "Pilih barang terlebih dahulu.");
      return;
    }

    if (quantity.trim() === "") {
      Alert.alert("Validasi", "Jumlah wajib diisi.");
      return;
    }

    const qty = Number(quantity);

    if (isNaN(qty) || qty <= 0 || !Number.isInteger(qty)) {
      Alert.alert(
        "Validasi",
        "Jumlah harus berupa bilangan bulat lebih dari 0.",
      );
      return;
    }

    if (transactionType === "Keluar" && qty > selectedProduct.stock) {
      Alert.alert(
        "Stok Tidak Cukup",
        `Stok tersedia hanya ${selectedProduct.stock}.`,
      );
      return;
    }

    const updatedProducts = products.map((product) => {
      if (product.id === selectedProduct.id) {
        return {
          ...product,
          stock:
            transactionType === "Masuk"
              ? product.stock + qty
              : product.stock - qty,
        };
      }

      return product;
    });

    const newTransaction = {
      id: Date.now().toString(),
      type: transactionType,
      productId: selectedProduct.id,
      productCode: selectedProduct.code,
      productName: selectedProduct.name,
      quantity: qty,
      date: new Date().toISOString(),
    };

    const updatedTransactions = [newTransaction, ...transactions];

    setProducts(updatedProducts);
    setTransactions(updatedTransactions);

    await saveProducts(updatedProducts);
    await saveTransactions(updatedTransactions);

    setModalVisible(false);

    Alert.alert(
      "Berhasil",
      `Transaksi barang ${transactionType.toLowerCase()} berhasil disimpan.`,
    );
  };
  const filteredTransactions = transactions.filter((item) => {
    const keyword = historySearch.toLowerCase();

    const matchesSearch =
      item.productCode.toLowerCase().includes(keyword) ||
      item.productName.toLowerCase().includes(keyword);

    const matchesFilter =
      historyFilter === "Semua" || item.type === historyFilter;

    return matchesSearch && matchesFilter;
  });

  const renderTransaction = ({ item }) => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionHeader}>
        <View>
          <Text style={styles.transactionCode}>{item.productCode}</Text>
          <Text style={styles.transactionName}>{item.productName}</Text>
        </View>

        <View
          style={[
            styles.typeBadge,
            item.type === "Masuk" ? styles.inBadge : styles.outBadge,
          ]}
        >
          <Text
            style={[
              styles.typeText,
              item.type === "Masuk" ? styles.inText : styles.outText,
            ]}
          >
            {item.type}
          </Text>
        </View>
      </View>

      <View style={styles.transactionInfo}>
        <Text style={styles.dateText}>
          {item.date && !isNaN(new Date(item.date).getTime())
  ? new Date(item.date).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  : item.date}
        </Text>
        <Text style={styles.quantityText}>
          {item.type === "Masuk" ? "+" : "-"}
          {item.quantity}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaksi</Text>
      <Text style={styles.subtitle}>Kelola barang masuk dan keluar</Text>

      <View style={styles.actionRow}>
        <Pressable
          style={styles.inButton}
          onPress={() => handleOpenTransaction("Masuk")}
        >
          <Text style={styles.actionIcon}>↓</Text>
          <Text style={styles.actionTitle}>Barang Masuk</Text>
          <Text style={styles.actionSubtitle}>Tambah stok</Text>
        </Pressable>

        <Pressable
          style={styles.outButton}
          onPress={() => handleOpenTransaction("Keluar")}
        >
          <Text style={styles.actionIcon}>↑</Text>
          <Text style={styles.actionTitle}>Barang Keluar</Text>
          <Text style={styles.actionSubtitle}>Kurangi stok</Text>
        </Pressable>
      </View>

      <Text style={styles.historyTitle}>Riwayat Transaksi</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Cari kode atau nama barang..."
        value={historySearch}
        onChangeText={setHistorySearch}
      />

      <View style={styles.filterRow}>
        {["Semua", "Masuk", "Keluar"].map((item) => (
          <Pressable
            key={item}
            onPress={() => setHistoryFilter(item)}
            style={[
              styles.filterButton,
              historyFilter === item && styles.filterButtonActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                historyFilter === item && styles.filterTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={renderTransaction}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔃</Text>
            <Text style={styles.emptyTitle}>Belum Ada Transaksi</Text>
            <Text style={styles.emptyText}>
              Transaksi barang masuk dan keluar akan muncul di sini.
            </Text>
          </View>
        }
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Barang {transactionType}</Text>

                <Pressable onPress={() => setModalVisible(false)}>
                  <Text style={styles.close}>✕</Text>
                </Pressable>
              </View>

              <Text style={styles.label}>Pilih Barang</Text>

              {products.map((product) => (
                <Pressable
                  key={product.id}
                  onPress={() => setSelectedProduct(product)}
                  style={[
                    styles.productOption,
                    selectedProduct?.id === product.id &&
                      styles.productOptionActive,
                  ]}
                >
                  <View>
                    <Text style={styles.optionCode}>{product.code}</Text>
                    <Text style={styles.optionName}>{product.name}</Text>
                  </View>

                  <Text style={styles.optionStock}>Stok: {product.stock}</Text>
                </Pressable>
              ))}

              <Text style={styles.label}>Jumlah</Text>

              <TextInput
                style={styles.input}
                placeholder="Masukkan jumlah"
                keyboardType="numeric"
                value={quantity}
                onChangeText={setQuantity}
              />

              <Pressable style={styles.saveButton} onPress={handleTransaction}>
                <Text style={styles.saveText}>Simpan Transaksi</Text>
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Batal</Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  searchInput: {
    height: 45,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 13,
  },
  filterRow: {
    flexDirection: "row",
    marginBottom: 15,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#e5e7eb",
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: "#2563eb",
  },
  filterText: {
    color: "#374151",
    fontSize: 12,
    fontWeight: "700",
  },
  filterTextActive: {
    color: "#ffffff",
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    paddingHorizontal: 16,
    paddingTop: 55,
  },
  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 20,
  },
  actionRow: {
    flexDirection: "row",
    marginBottom: 25,
  },
  inButton: {
    flex: 1,
    backgroundColor: "#dcfce7",
    borderRadius: 15,
    padding: 16,
    marginRight: 6,
  },
  outButton: {
    flex: 1,
    backgroundColor: "#fee2e2",
    borderRadius: 15,
    padding: 16,
    marginLeft: 6,
  },
  actionIcon: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 5,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  actionSubtitle: {
    fontSize: 11,
    color: "#6b7280",
    marginTop: 3,
  },
  historyTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
  },
  transactionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  transactionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  transactionCode: {
    fontSize: 11,
    color: "#2563eb",
    fontWeight: "800",
  },
  transactionName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
    marginTop: 3,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  inBadge: {
    backgroundColor: "#dcfce7",
  },
  outBadge: {
    backgroundColor: "#fee2e2",
  },
  typeText: {
    fontSize: 11,
    fontWeight: "800",
  },
  inText: {
    color: "#15803d",
  },
  outText: {
    color: "#dc2626",
  },
  transactionInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  dateText: {
    color: "#6b7280",
    fontSize: 11,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  emptyIcon: {
    fontSize: 45,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
  },
  emptyText: {
    color: "#6b7280",
    fontSize: 12,
    textAlign: "center",
    marginTop: 5,
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#111827",
  },
  close: {
    fontSize: 22,
    color: "#6b7280",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 8,
    marginTop: 10,
  },
  productOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 13,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    marginBottom: 8,
  },
  productOptionActive: {
    borderColor: "#2563eb",
    backgroundColor: "#eff6ff",
  },
  optionCode: {
    fontSize: 11,
    color: "#2563eb",
    fontWeight: "800",
  },
  optionName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginTop: 3,
  },
  optionStock: {
    fontSize: 11,
    color: "#6b7280",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 14,
  },
  saveButton: {
    height: 50,
    backgroundColor: "#2563eb",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  saveText: {
    color: "#ffffff",
    fontWeight: "800",
  },
  cancelButton: {
    height: 48,
    backgroundColor: "#f3f4f6",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  cancelText: {
    color: "#374151",
    fontWeight: "700",
  },
});
