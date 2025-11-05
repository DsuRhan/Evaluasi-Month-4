import React from 'react';
import { View, Text, Image } from 'react-native';
import { Product } from '../App';
import styles from '../styles/styles';
import { StyleSheet } from 'react-native';

type Props = { product: Product };

export default function ProductItem({ product }: Props) {
  return (
    <View style={styles.productCard}>
      <Image
        source={{ uri: product.imageUrl }}
        style={styles.productImage}
        resizeMode="contain"
        defaultSource={{ uri: 'https://via.placeholder.com/150' }}
      />
      <View>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productPrice}>
          $ {product.price.toLocaleString()}
        </Text>
        {product.description ? (
          <Text
            style={instyles.producttext}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {product.description}
          </Text>
        ) : null}
      </View>
    </View>
  );
}


const instyles = StyleSheet.create({
    producttext:{
        color: '#555', 
        fontSize: 13, 
        marginTop: 4 
    }
})