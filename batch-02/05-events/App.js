import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import sportsImage from "./assets/sports.png";
import { useState } from "react";

function EventCard({ image, name, date }) {
  const [isRegistered, setIsRegistered] = useState(false);

  return (
    <View style={styles.eventCard}>
      <Image source={image} style={styles.eventImage} />
      <Text>{name}</Text>
      <Text>{date}</Text>
      <Pressable
        style={styles.registerButton}
        onPress={() => setIsRegistered(!isRegistered)}
      >
        <Text style={styles.registerButtonText}>
          {isRegistered ? "Registered" : "Register"}
        </Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <View style={styles.container}>
      <View style={styles.topCard}>
        <Text style={styles.topCardText}>This Week at UoJ</Text>
        <Text style={styles.topCardHeading}>Campus Events</Text>
        <Text style={styles.topCardText}>
          Find an event and save your seat before it's gone!
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for events..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Pressable
          style={styles.searchClearButton}
          onPress={() => setSearchQuery("")}
        >
          <Text style={styles.searchButtonText}>Clear</Text>
        </Pressable>
      </View>

      <Text style={styles.welcomeText}>Welcome, {searchQuery || "Guest"}!</Text>

      <View style={styles.infoCardRow}>
        <View style={styles.infoCard}>
          <Text style={styles.infoCardHeading}>4</Text>
          <Text style={styles.infoCardText}>Events this week</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoCardHeading}>360</Text>
          <Text style={styles.infoCardText}>Seats lefts</Text>
        </View>
      </View>

      <View style={styles.eventRow}>
        <EventCard
          image={sportsImage}
          name="Hackathon 26"
          date="26th June 2024"
        />
        <EventCard
          image={sportsImage}
          name="Hackathon 27"
          date="27th June 2024"
        />
        <EventCard
          image={sportsImage}
          name="Hackathon 28"
          date="28th June 2024"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  topCard: {
    backgroundColor: "#f0f0f0",
    padding: 20,
    marginBottom: 20,
    borderRadius: 10,
  },
  topCardText: {
    fontSize: 16,
    marginBottom: 5,
  },
  topCardHeading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
  },
  searchClearButton: {
    backgroundColor: "#e0e0e0",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  searchButtonText: {
    color: "#003c7b",
    fontSize: 16,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoCardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    gap: 10,
  },
  infoCard: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    padding: 20,
    borderRadius: 10,
  },
  infoCardHeading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  infoCardText: {
    fontSize: 16,
    marginBottom: 5,
  },
  eventRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
  },
  eventCard: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 10,
    width: "48%",
    alignItems: "center",
  },
  eventImage: {
    width: 150,
    height: 80,
    borderRadius: 5,
  },
  registerButton: {
    backgroundColor: "#003c7b",
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
    width: "100%",
    alignItems: "center",
  },
  registerButtonText: {
    color: "#fff",
    fontSize: 16,
  },
});
