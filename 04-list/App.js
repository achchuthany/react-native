import { FlatList, StyleSheet, Text, View } from "react-native";


export default function App() {
  const products = [
    { id: 1, name: "Wireless Mouse", price: 2500 },
    { id: 2, name: "Keyboard", price: 1500 },
    { id: 3, name: "Monitor", price: 12000 },
    { id: 4, name: "Laptop", price: 55000 },
  ];

  return (
    <View style={styles.container}>
      <Text>List of Products</Text>
      <FlatList 
      data = {products}
      renderItem = {({item})=>(<View>
        <Text>{item.name}</Text>
        <Text>{item.price}</Text>
      </View>)}
          />
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
