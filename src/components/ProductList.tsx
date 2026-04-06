import { FlatList, Text, View, StyleSheet } from "react-native";

interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: "Laptop", price: 999.99 },
  { id: 2, name: "Smartphone", price: 699.99 },
  { id: 3, name: "Tablet", price: 449.99 },
  { id: 4, name: "Headphones", price: 149.99 },
  { id: 5, name: "Smartwatch", price: 299.99 },
  { id: 6, name: "Camera", price: 799.99 },
  { id: 7, name: "Speaker", price: 129.99 },
  { id: 8, name: "Monitor", price: 349.99 },
  { id: 9, name: "Keyboard", price: 79.99 },
  { id: 10, name: "Mouse", price: 39.99 },
  { id: 11, name: "USB Cable", price: 14.99 },
  { id: 12, name: "Charger", price: 24.99 },
  { id: 13, name: "Case", price: 19.99 },
  { id: 14, name: "Stand", price: 29.99 },
  { id: 15, name: "Hub", price: 44.99 },
  { id: 16, name: "Drive", price: 89.99 },
  { id: 17, name: "Webcam", price: 59.99 },
  { id: 18, name: "Mic", price: 49.99 },
  { id: 19, name: "Pad", price: 9.99 },
  { id: 20, name: "Cable", price: 12.99 },
];

interface ProductItemProps {
  item: Product;
}

function ProductItem({ item }: ProductItemProps) {
  return (
    <View style={styles.productItem}>
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={[styles.productPrice, item.price > 50 && styles.redPrice]}>
        ${item.price.toFixed(2)}
      </Text>
    </View>
  );
}

export default function ProductList() {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductItem item={item} />}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  productItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  productName: {
    fontSize: 16,
    fontWeight: "500",
  },
  productPrice: {
    fontSize: 16,
  },
  redPrice: {
    color: "red",
  },
});