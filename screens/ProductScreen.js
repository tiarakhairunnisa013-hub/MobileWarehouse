import React, { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Alert,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
const STORAGE_KEY = "@mobile_warehouse_products";
const initialProducts = [
  {
    id: "1",
    code: "BRG001",
    name: "Laptop Lenovo",
    category: "Elektronik",
    stock: 15,
  },
  {
    id: "2",
    code: "BRG002",
    name: "Keyboard Mechanical",
    category: "Aksesoris",
    stock: 30,
  },
  {
    id: "3",
    code: "BRG003",
    name: "Mouse Wireless",
    category: "Aksesoris",
    stock: 45,
  },
  {
    id: "4",
    code: "BRG004",
    name: "Monitor 24 Inch",
    category: "Elektronik",
    stock: 12,
  },
  {
    id: "5",
    code: "BRG005",
    name: "Printer Epson",
    category: "Elektronik",
    stock: 10,
  },
  {
    id: "6",
    code: "BRG006",
    name: "Kertas A4",
    category: "ATK",
    stock: 100,
  },
  {
    id: "7",
    code: "BRG007",
    name: "Pulpen",
    category: "ATK",
    stock: 150,
  },
  {
    id: "8",
    code: "BRG008",
    name: "Flashdisk 64GB",
    category: "Aksesoris",
    stock: 25,
  },
];

const getStockStatus = (stock) => {
  if (stock === 0) return "Stok Habis";
  if (stock <= 20) return "Stok Menipis";
  return "Stok Aman";
};

const statusColor = {
  "Stok Aman": "#16a34a",
  "Stok Menipis": "#d97706",
  "Stok Habis": "#dc2626",
};

export default function ProductScreen() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [stockFilter, setStockFilter] = useState("Semua");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [productCategory, setProductCategory] = useState("Elektronik");
  const [stock, setStock] = useState("");
  useFocusEffect(
  useCallback(() => {
    loadProducts();
  }, [])
);
  const loadProducts = async () => {
    try {
      const storedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedData !== null) {
        const parsedData = JSON.parse(storedData);
        setProducts(parsedData);
      } else {
        setProducts(initialProducts);
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(initialProducts),
        );
      }
    } catch (error) {
      console.log("Gagal mengambil data:", error);
      Alert.alert("Error", "Gagal mengambil data barang.");
    }
  };
  const saveProducts = async (data) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.log("Gagal menyimpan data:", error);
      Alert.alert("Error", "Gagal menyimpan data barang.");
    }
  };
  const resetForm = () => {
    setCode("");
    setName("");
    setProductCategory("Elektronik");
    setStock("");
    setEditingProduct(null);
  };
  const handleAdd = () => {
    resetForm();
    setModalVisible(true);
  };
  const handleEdit = (product) => {
    setEditingProduct(product);
    setCode(product.code);
    setName(product.name);
    setProductCategory(product.category);
    setStock(String(product.stock));
    setModalVisible(true);
  };
  const handleSave = async () => {
    if (code.trim() === "" || name.trim() === "" || stock.trim() === "") {
      Alert.alert("Validasi", "Semua field harus diisi.");
      return;
    }
    const stockNumber = Number(stock);
    if (isNaN(stockNumber)) {
      Alert.alert("Validasi", "Stok harus berupa angka.");
      return;
    }
    if (stockNumber < 0) {
      Alert.alert("Validasi", "Stok tidak boleh kurang dari 0.");
      return;
    }
    if (editingProduct) {
      const updatedProducts = products.map((item) => {
        if (item.id === editingProduct.id) {
          return {
            ...item,
            code: code.trim(),
            name: name.trim(),
            category: productCategory,
            stock: stockNumber,
          };
        }
        return item;
      });
      setProducts(updatedProducts);
      await saveProducts(updatedProducts);
      setModalVisible(false);
      resetForm();
      Alert.alert("Berhasil", "Data barang berhasil diperbarui.");
      return;
    }
    const codeExists = products.some(
      (item) => item.code.toLowerCase() === code.trim().toLowerCase(),
    );
    if (codeExists) {
      Alert.alert("Validasi", "Kode barang sudah digunakan.");
      return;
    }
    const newProduct = {
      id: Date.now().toString(),
      code: code.trim(),
      name: name.trim(),
      category: productCategory,
      stock: stockNumber,
    };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    await saveProducts(updatedProducts);
    setModalVisible(false);
    resetForm();
    Alert.alert("Berhasil", "Barang berhasil ditambahkan.");
  };
  const handleDelete = (product) => {
    Alert.alert(
      "Hapus Barang",
      `Apakah Anda yakin ingin menghapus ${product.name}?`,
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            const updatedProducts = products.filter(
              (item) => item.id !== product.id,
            );
            setProducts(updatedProducts);
            await saveProducts(updatedProducts);
            Alert.alert("Berhasil", "Barang berhasil dihapus.");
          },
        },
      ],
    );
  };
  const handleDetail = (product) => {
    Alert.alert(
      product.name,
      `Kode Barang : ${product.code}\n` +
        `Kategori
: ${product.category}\n` +
        `Stok
: ${product.stock}`,
    );
  };
  const filteredProducts = products.filter((product) => {
    const keyword = search.toLowerCase();
    const matchesSearch =
      product.name.toLowerCase().includes(keyword) ||
      product.code.toLowerCase().includes(keyword);
    const matchesCategory =
      category === "Semua" || product.category === category;
    const matchesStock =
      stockFilter === "Semua" || getStockStatus(product.stock) === stockFilter;
    return matchesSearch && matchesCategory && matchesStock;
  });
  const categories = ["Semua", "Elektronik", "Aksesoris", "ATK"];
  const renderProduct = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.code}>{item.code}</Text>
          <Text style={styles.name}>{item.name}</Text>
        </View>
        <View style={styles.stockBox}>
          <Text style={styles.stockLabel}>Stok</Text>
          <Text style={styles.stockValue}>{item.stock}</Text>
        </View>
      </View>
      <Text style={styles.categoryText}>{item.category}</Text>
      <Text
        style={{
          color: statusColor[getStockStatus(item.stock)],
          fontWeight: "700",
          fontSize: 12,
          marginTop: 4,
        }}
      >
        {getStockStatus(item.stock)}
      </Text>
      <View style={styles.actionRow}>
        <Pressable
          style={styles.detailButton}
          onPress={() => handleDetail(item)}
        >
          <Text style={styles.detailText}>Detail</Text>
        </Pressable>
        <Pressable style={styles.editButton} onPress={() => handleEdit(item)}>
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
        <Pressable
          style={styles.deleteButton}
          onPress={() => handleDelete(item)}
        >
          <Text style={styles.deleteText}>Hapus</Text>
        </Pressable>
      </View>
    </View>
  );
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📦</Text>
      <Text style={styles.emptyTitle}>Data Tidak Ditemukan</Text>
      <Text style={styles.emptyText}>
        Belum ada barang yang sesuai dengan pencarian atau filter.
      </Text>
    </View>
  );
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Data Barang</Text>
          <Text style={styles.subtitle}>Kelola inventori gudang</Text>
        </View>
        <Pressable style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>+ Tambah</Text>
        </Pressable>
      </View>
      <TextInput
        style={styles.searchInput}
        placeholder="🔍 Cari kode atau nama barang"
        value={search}
        onChangeText={setSearch}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
      >
        {categories.map((item) => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.categoryButton,
              category === item && styles.categoryButtonActive,
            ]}
          >
            <Text
              style={[
                styles.categoryButtonText,
                category === item && styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
      >
        {["Semua", "Stok Aman", "Stok Menipis", "Stok Habis"].map((item) => (
          <Pressable
            key={item}
            onPress={() => setStockFilter(item)}
            style={[
              styles.categoryButton,
              stockFilter === item && styles.categoryButtonActive,
            ]}
          >
            <Text
              style={[
                styles.categoryButtonText,
                stockFilter === item && styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      <Text style={styles.resultText}>
        {filteredProducts.length} barang ditemukan
      </Text>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          filteredProducts.length === 0 ? styles.emptyList : styles.listContent
        }
      />
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => {
          setModalVisible(false);
        }}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {editingProduct ? "Edit Barang" : "Tambah Barang"}
                </Text>
                <Pressable
                  onPress={() => {
                    setModalVisible(false);
                    resetForm();
                  }}
                >
                  <Text style={styles.closeButton}>✕</Text>
                </Pressable>
              </View>
              <Text style={styles.label}>Kode Barang</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: BRG009"
                value={code}
                onChangeText={setCode}
                autoCapitalize="characters"
              />
              <Text style={styles.label}>Nama Barang</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: Smartphone Samsung"
                value={name}
                onChangeText={setName}
              />
              <Text style={styles.label}>Kategori</Text>
              <View style={styles.formCategoryRow}>
                {["Elektronik", "Aksesoris", "ATK"].map((item) => (
                  <Pressable
                    key={item}
                    onPress={() => setProductCategory(item)}
                    style={[
                      styles.formCategoryButton,
                      productCategory === item &&
                        styles.formCategoryButtonActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.formCategoryText,
                        productCategory === item &&
                          styles.formCategoryTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                ))}
              </View>
              <Text style={styles.label}>Stok</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 25"
                value={stock}
                onChangeText={setStock}
                keyboardType="numeric"
              />
              <Pressable style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>
                  {editingProduct ? "Simpan Perubahan" : "Tambah Barang"}
                </Text>
              </Pressable>
              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setModalVisible(false);
                  resetForm();
                }}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
    paddingHorizontal: 16,
    paddingTop: 55,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  title: { fontSize: 25, fontWeight: "800", color: C.dark },
  subtitle: { marginTop: 4, fontSize: 13, color: C.muted },
  addButton: {
    backgroundColor: C.primary,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
  },
  addButtonText: { color: C.white, fontWeight: "800", fontSize: 13 },
  searchInput: {
    height: 48,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 14,
    color: C.dark,
    marginBottom: 12,
  },
  categoryScroll: { flexGrow: 0, flexShrink: 0, marginBottom: 12 },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: C.soft,
    marginRight: 8,
  },
  categoryButtonActive: { backgroundColor: C.primary },
  categoryButtonText: { color: C.dark, fontSize: 12, fontWeight: "700" },
  categoryButtonTextActive: { color: C.white },
  resultText: { fontSize: 12, color: C.muted, marginBottom: 10 },
  listContent: { paddingBottom: 30 },
  card: {
    backgroundColor: C.white,
    borderRadius: 17,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: C.line,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  code: { fontSize: 12, color: C.primary, fontWeight: "800" },
  name: { fontSize: 17, color: C.dark, fontWeight: "800", marginTop: 4 },
  categoryText: { color: C.muted, fontSize: 12, marginTop: 8 },
  stockBox: {
    minWidth: 55,
    backgroundColor: C.soft2,
    borderRadius: 12,
    paddingVertical: 7,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  stockLabel: { fontSize: 10, color: C.muted },
  stockValue: { fontSize: 18, color: C.dark, fontWeight: "800", marginTop: 2 },
  actionRow: { flexDirection: "row", marginTop: 15 },
  detailButton: {
    flex: 1,
    backgroundColor: C.soft2,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 6,
  },
  detailText: { color: C.dark, fontWeight: "700", fontSize: 12 },
  editButton: {
    flex: 1,
    backgroundColor: "#F2D1D8",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 6,
  },
  editText: { color: C.dark, fontWeight: "700", fontSize: 12 },
  deleteButton: {
    flex: 1,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.primary,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: "center",
  },
  deleteText: { color: "#A94F62", fontWeight: "700", fontSize: 12 },
  emptyList: { flexGrow: 1 },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  emptyIcon: { fontSize: 50, marginBottom: 12 },
  emptyTitle: { fontSize: 17, fontWeight: "800", color: C.dark },
  emptyText: {
    textAlign: "center",
    color: C.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(48,31,36,0.38)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: C.white,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 21, fontWeight: "800", color: C.dark },
  closeButton: { fontSize: 22, color: C.muted, fontWeight: "600" },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: C.dark,
    marginBottom: 7,
    marginTop: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: C.dark,
    backgroundColor: C.bg,
  },
  formCategoryRow: { flexDirection: "row", marginBottom: 8 },
  formCategoryButton: {
    flex: 1,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 6,
  },
  formCategoryButtonActive: {
    backgroundColor: C.primary,
    borderColor: C.primary,
  },
  formCategoryText: { fontSize: 11, color: C.dark, fontWeight: "700" },
  formCategoryTextActive: { color: C.white },
  saveButton: {
    height: 50,
    backgroundColor: C.primary,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  saveButtonText: { color: C.white, fontSize: 14, fontWeight: "800" },
  cancelButton: {
    height: 48,
    backgroundColor: C.soft2,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  cancelButtonText: { color: C.dark, fontSize: 14, fontWeight: "700" },
});
