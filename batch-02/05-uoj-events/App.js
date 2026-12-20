import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useState } from "react";
import hackathon from "./assets/hackathon.png";
import sportsDay from "./assets/sports.png";

function EventCard({ name, date, image }) {
  const [isRegistered, setIsRegistered] = useState(false);
  function handlePress() {
    setIsRegistered(!isRegistered);
  }
  return (
    <View style={styles.eventCard}>
      <Image source={image} style={styles.eventImage} />
      <Text>{name}</Text>
      <Text>{date}</Text>
      <Pressable onPress={handlePress}>
        <Text>{isRegistered ? "Registered" : "Register"}</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const [name, setName] = useState("");
  const handleChange = (text) => {
    setName(text);
  };
  const handleClear = () => {
    setName("");
  };
  return (
    <View style={styles.container}>
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeText}>This week at UoJ</Text>
        <Text style={styles.welcomeHeading}>Campus Events</Text>
        <Text style={styles.welcomeText}>
          Find events and save your favorites
        </Text>
      </View>

      <View style={styles.searchCard}>
        <TextInput
          value={name}
          onChangeText={handleChange}
          placeholder="Search events"
          style={styles.searchInput}
        />

        <Pressable style={styles.clearButton} onPress={handleClear}>
          <Text>Clear</Text>
        </Pressable>
      </View>

      <Text>Welcome, {name || "Guest"}!</Text>

      <View style={styles.eventCardRow}>
        <EventCard name={"Hackathon"} date={"Sat - CSC"} image={hackathon} />
        <EventCard name={"Sports Day"} date={"Sat - CSC"} image={sportsDay} />
        <EventCard name={"Hackathon"} date={"Sat - CSC"} image={hackathon} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: 24,
    padding: 8,
  },
  welcomeCard: {
    backgroundColor: "#0404ca",
    padding: 8,
    borderRadius: 8,
  },
  welcomeText: {
    color: "#fff",
    fontSize: 16,
  },
  welcomeHeading: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 16,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
  },
  clearButton: {
    backgroundColor: "#ccc",
    padding: 8,
    borderRadius: 4,
  },
  eventCard: {
    backgroundColor: "#f0f0f0",
    width:"48%",
  },
  eventImage: {
    width: "100%",
    height: 200,
  },
  eventCardRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
});
