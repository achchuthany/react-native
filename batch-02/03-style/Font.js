import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>React Native</Text>
      <Text style={styles.body}>Learn once, write anywhere.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  heading: {
    fontSize: 28,
    fontWeight: "600",
    color: "#1e40ef",
    textAlign: "center",
    borderWidth:5,
    borderRadius:16,
    padding:16,
    margin:20
  },
  body: {
    fontSize: 20,
    lineHeight: 18,
    fontStyle: "italic",
  },
});
