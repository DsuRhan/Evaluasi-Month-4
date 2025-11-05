import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import styles from '../styles/styles';
import { Product } from '../App';
import { StyleSheet } from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  onAddProduct: (p: Omit<Product, 'id'>) => void;
};

const urlRegex = /^(https?:\/\/)[^\s$.?#].[^\s]*$/i;

export default function AddProductModal({
  visible,
  onClose,
  onAddProduct,
}: Props) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  useEffect(() => {
    if (!visible) {
      setName('');
      setPrice('');
      setImageUrl('');
      setDescription('');
      setErrors({});
    }
  }, [visible]);

  const validate = () => {
    const e: { [k: string]: string } = {};
    if (!name.trim()) e.name = 'Nama produk wajib diisi.';
    if (!price.trim()) e.price = 'Harga wajib diisi.';
    else if (Number.isNaN(Number(price)) || Number(price) <= 0)
      e.price = 'Harga harus angka lebih besar dari 0.';
    if (!imageUrl.trim()) e.imageUrl = 'URL gambar wajib diisi.';
    else if (!urlRegex.test(imageUrl.trim()))
      e.imageUrl = 'Format URL tidak valid (harus diawali http/https).';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onAddProduct({
      name: name.trim(),
      price: Number(price),
      imageUrl: imageUrl.trim(),
      description: description.trim(),
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalContainer}
      >
        <View style={styles.modalContent}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text
              style={instyles.ScrollViewStyle}
            >
              Tambah Produk
            </Text>

            <TextInput
              placeholder="Nama Produk"
              value={name}
              onChangeText={setName}
              style={styles.input}
            />
            {errors.name && (
              <Text style={instyles.ErrorText}>
                {errors.name}
              </Text>
            )}

            <TextInput
              placeholder="Harga Produk"
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              style={styles.input}
            />
            {errors.price && (
              <Text style={instyles.ErrorText}>
                {errors.price}
              </Text>
            )}

            <TextInput
              placeholder="URL Gambar Produk"
              value={imageUrl}
              onChangeText={setImageUrl}
              style={styles.input}
            />
            {errors.imageUrl && (
              <Text style={instyles.ErrorText}>
                {errors.imageUrl}
              </Text>
            )}

            <TextInput
              placeholder="Deskripsi (opsional)"
              value={description}
              onChangeText={setDescription}
              multiline
              style={[styles.input, instyles.TextInputStyle]}
            />

            <TouchableOpacity
              style={instyles.TouchableStyle}
              onPress={handleSubmit}
            >
              <Text style={styles.modalButtonText}>Tambah Produk</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.modalButton,
                instyles.TouchableOpacityStyle,
              ]}
              onPress={onClose}
            >
              <Text style={styles.modalButtonText}>Batal</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const instyles = StyleSheet.create({
    ScrollViewStyle:{
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#1A237E',
    },
    ErrorText:{
        color: 'red', 
        marginBottom: 6
    },
    TextInputStyle:{
        height: 80 
    },
    TouchableStyle:{
        marginTop: 10
    },
    TouchableOpacityStyle:{
        backgroundColor: '#E53935', 
        marginTop: 8 
    }

})