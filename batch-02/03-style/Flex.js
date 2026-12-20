import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.boxOne}> 
        <Text>1</Text>
      </View>
      <View style={styles.boxTwo}> 
        <Text>2</Text>
      </View>
      <View style={styles.boxThree}> 
        <Text>3</Text>
      </View>
      <View style={styles.boxOne}> 
        <Text>1</Text>
      </View>
      <View style={styles.boxTwo}> 
        <Text>2</Text>
      </View>
      <View style={styles.boxThree}> 
        <Text>3</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection:"row",
    flexWrap:"wrap",
    gap:20
  },
  boxOne:{
    backgroundColor: "#1e40af",
    width: 100,
    height: 100,
  },
  boxTwo:{
    backgroundColor: "#f233df",
    width: 100,
    height: 100,
  },
  boxThree:{
    backgroundColor: "#07ed3d",
    width: 100,
    height: 100,
  }
});
