import { Image, StyleSheet, Text, View } from "react-native";
import user from "./assets/user.jpg";
export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header} >
        <Image source={user} style={styles.image} />
        <Text>Arun Kumar</Text>
        <Text>I enjoy building useful apps.</Text>
      </View>
      <View style={styles.card}>
        <Text>Address</Text>
        <Text>No. 13, Jaffna </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    margin:20,
    gap:10,
    justifyContent:"center"
  },
  header:{
    alignItems:"center"
  },
  card:{
    backgroundColor:"gray",
    padding:20,
    borderRadius:8
  },
  image: {
    width: 200,
    height: 100,
    resizeMode: "center",
  },
});
