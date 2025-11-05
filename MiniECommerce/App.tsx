import React, { useState, useEffect, useCallback } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
  TextInput,
  StyleSheet
} from "react-native";
import ProductItem from "./components/ProductItem";
import AddProductModal from "./components/AddProductModal";
import styles from "./styles/styles";

export type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description?: string;
};

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("HTTP error");
      const data = await res.json();
      const mapped: Product[] = data.map((item: any) => ({
        id: String(item.id),
        name: item.title,
        price: item.price,
        imageUrl: item.image,
        description: item.description,
      }));
      setProducts(mapped);
      setFilteredProducts(mapped);
    } catch (err) {
      Alert.alert("Gagal memuat data", "Pastikan koneksi internet tersedia.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts();
  }, []);

  const handleAddProduct = (p: Omit<Product, "id">) => {
    const newProduct: Product = {
      id: `${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      ...p,
    };
    setProducts((prev) => [newProduct, ...prev]);
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={[styles.container,instyles.ViewMargin]}>
      <View style={styles.header}>
        <Text style={styles.title}>Mini E-Commerce</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.addButtonText}>+ Tambah Produk</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.searchBar}
        placeholder="Cari produk..."
        placeholderTextColor="#888"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {loading ? (
        <View style={instyles.ViewStyle}>
          <ActivityIndicator size="large" color="#1976D2" />
          <Text style={instyles.ViewTextStyle}>Memuat produk...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProductItem product={item} />}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Tidak ada produk ditemukan.</Text>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#1976D2"]}
            />
          }
        />
      )}

      <AddProductModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAddProduct={handleAddProduct}
      />
    </SafeAreaView>
  );
}

const instyles = StyleSheet.create({
  ViewStyle:{
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
  },
  ViewTextStyle:{
    marginTop: 10
  },
  ViewMargin:{
    marginTop: 22
  }
});