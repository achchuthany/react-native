import { Image, StyleSheet, Text, View } from "react-native";
import user from "./assets/user.jpg";
export default function App() {
  return (
    <View>
      <Image 
        source={user} 
        style={styles.image} 
        />
        <Image
         style={styles.image} 
         source={ { uri:"https://jfn.ac.lk/wp-content/uploads/2025/10/UOJ-Logo-Color-768x768.png"}}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  image:{
    width: 200,
    height:100,
    resizeMode:"center"
  }
});
