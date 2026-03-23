import { Stack } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { Ionicons } from "@expo/vector-icons";

const LineProgress = ({ value = 60, color = "#6a11cb" }) => {
  return (
    <View
      style={{
        height: 4,
        backgroundColor: "#ddd",
        borderRadius: 10,
        marginTop: 10,
      }}
    >
      <View
        style={{
          width: `${value}%`,
          height: "100%",
          backgroundColor: color,
          borderRadius: 10,
        }}
      />
    </View>
  );
};

const projects = [
  {
    title: "Office Project",
    tasks: 20,
    progress: 70,
    icon: "briefcase-outline",
    color: "#2575fc",
  },
  {
    title: "Personal Project",
    tasks: 30,
    progress: 52,
    icon: "person-outline",
    color: "#ff6b6b",
  },
  {
    title: "Fitness",
    tasks: 15,
    progress: 87,
    icon: "fitness-outline",
    color: "#2ecc71",
  },
  {
    title: "Learning",
    tasks: 25,
    progress: 76,
    icon: "book-outline",
    color: "#f39c12",
  },
  {
    title: "Finance",
    tasks: 10,
    progress: 33,
    icon: "wallet-outline",
    color: "#8e44ad",
  },
  {
    title: "Travel",
    tasks: 18,
    progress: 52,
    icon: "airplane-outline",
    color: "#00acc1",
  },
];

export default function Home() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={{
              uri: "https://i.pinimg.com/736x/b6/f2/cf/b6f2cfa3a24119b06a58867b469a1d37.jpg",
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.hello}>Hello!</Text>
            <Text style={styles.name}>Itachi Cat</Text>
          </View>
        </View>

        <Ionicons name="notifications" size={24} color="black" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={["#4648b8", "#2575fc"]} style={styles.card}>
          <View>
            <Text style={styles.cardText}>
              Your today’s task{"\n"}almost done!
            </Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>View Task</Text>
            </TouchableOpacity>
          </View>

          <AnimatedCircularProgress
            size={80}
            width={8}
            fill={85}
            tintColor="#fff"
            backgroundColor="rgba(255,255,255,0.3)"
          >
            {(fill) => <Text style={{ color: "#fff" }}>{fill}%</Text>}
          </AnimatedCircularProgress>
        </LinearGradient>

        <View style={styles.sectionRow}>
          <Text style={styles.section}>In Progress</Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>6</Text>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={[styles.smallCard, { backgroundColor: "#e3f2fd" }]}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>Office Project</Text>
              <Ionicons name="briefcase-outline" size={18} color="#2575fc" />
            </View>
            <Text style={styles.cardTitle}>Grocery shopping app design</Text>
            <LineProgress value={70} color="#2575fc" />
          </View>

          <View style={[styles.smallCard, { backgroundColor: "#fdecea" }]}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>Personal Project</Text>
              <Ionicons
                name="rocket-outline"
                size={18}
                color="#ff6b6b"
                style={[{ backgroundColor: "#ffe5e5" }]}
              />
            </View>
            <Text style={styles.cardTitle}>Portfolio website redesign</Text>
            <LineProgress value={40} color="#ff6b6b" />
          </View>

          <View style={[styles.smallCard, { backgroundColor: "#e8f5e9" }]}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>Fitness</Text>
              <Ionicons
                name="fitness-outline"
                size={18}
                color="#2ecc71"
                style={[{ backgroundColor: "#d4f8e8" }]}
              />
            </View>
            <Text style={styles.cardTitle}>Daily orkout routine plan</Text>
            <LineProgress value={55} color="#2ecc71" />
          </View>

          <View style={[styles.smallCard, { backgroundColor: "#fff3e0" }]}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>Learning</Text>
              <Ionicons
                name="book-outline"
                size={18}
                color="#f39c12"
                style={[{ backgroundColor: "#ffe7c2" }]}
              />
            </View>
            <Text style={styles.cardTitle}>Mastery of React Native </Text>
            <LineProgress value={65} color="#f39c12" />
          </View>

          <View style={[styles.smallCard, { backgroundColor: "#ede7f6" }]}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>Finance</Text>
              <Ionicons
                name="wallet-outline"
                size={18}
                color="#8e44ad"
                style={[{ backgroundColor: "#e6d9f5" }]}
              />
            </View>
            <Text style={styles.cardTitle}>Monthly budget tracking</Text>
            <LineProgress value={80} color="#8e44ad" />
          </View>

          <View style={[styles.smallCard, { backgroundColor: "#e0f7fa" }]}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text>Travel</Text>
              <Ionicons
                name="airplane-outline"
                size={18}
                color="#00acc1"
                style={[{ backgroundColor: "#d2f4f8" }]}
              />
            </View>
            <Text style={styles.cardTitle}>Trip planning to Manali</Text>
            <LineProgress value={30} color="#00acc1" />
          </View>
        </ScrollView>
        <View style={{ display: "flex", flexDirection: "row" }}>
          <Text style={{ marginTop: 20, fontSize: 18, fontWeight: "600" }}>
            Tasks Groups
          </Text>
          <View>
            <Text
              style={{
                marginTop: 26,
                color: "#220aff",
                fontSize: 12,
                backgroundColor: "#dcddf5",
                marginLeft: 8,
                paddingHorizontal: 4,
                borderRadius: 5,
              }}
            >
              6
            </Text>
          </View>
        </View>
        {projects.map((item, i) => (
          <View key={i} style={styles.listItem}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={{
                  backgroundColor: item.color + "20",
                  padding: 8,
                  borderRadius: 10,
                }}
              >
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>

              <View>
                <Text style={{ fontWeight: "600" }}>{item.title}</Text>
                <Text style={{ color: "#777" }}>{item.tasks} Tasks</Text>
              </View>
            </View>

            <AnimatedCircularProgress
              size={50}
              width={5}
              fill={item.progress}
              tintColor={item.color}
              backgroundColor="#eee"
            >
              {(fill) => <Text>{fill}%</Text>}
            </AnimatedCircularProgress>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    marginTop: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  hello: {
    fontSize: 14,
    color: "#777",
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
  },

  card: {
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardText: {
    color: "#fff",
    marginBottom: 20,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    width: 100,
  },

  buttonText: {
    color: "#3117c2",
    textAlign: "center",
    fontSize: 14,
    fontWeight: 500,
  },

  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },

  section: {
    fontSize: 18,
    fontWeight: "600",
  },

  badge: {
    backgroundColor: "#dcddf5",
    marginLeft: 8,
    paddingHorizontal: 6,
    borderRadius: 5,
  },

  badgeText: {
    fontSize: 12,
    color: "#5235f5",
  },

  smallCard: {
    width: 220,
    padding: 15,
    borderRadius: 15,
    marginRight: 10,
    marginTop: 10,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
  },

  progressContainer: {
    height: 4,
    backgroundColor: "#ddd",
    borderRadius: 10,
    marginTop: 10,
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#6a11cb",
    borderRadius: 10,
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginTop: 10,
  },
  fab: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    backgroundColor: "#6a11cb",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});
