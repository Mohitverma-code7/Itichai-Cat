import { Stack } from "expo-router";
import React, { useState } from "react";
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
  { title: "Office Project", tasks: 20, progress: 70, icon: "briefcase-outline", color: "#2575fc" },
  { title: "Personal Project", tasks: 30, progress: 52, icon: "person-outline", color: "#ff6b6b" },
  { title: "Fitness", tasks: 15, progress: 87, icon: "fitness-outline", color: "#2ecc71" },
  { title: "Learning", tasks: 25, progress: 76, icon: "book-outline", color: "#f39c12" },
  { title: "Finance", tasks: 10, progress: 33, icon: "wallet-outline", color: "#8e44ad" },
  { title: "Travel", tasks: 18, progress: 52, icon: "airplane-outline", color: "#00acc1" },
];

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  const theme = {
    background: isDark ? "#121212" : "#f5f5f5",
    card: isDark ? "#1e1e1e" : "#ffffff",
    text: isDark ? "#ffffff" : "#000000",
    subText: isDark ? "#aaa" : "#777",
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={{
              uri: "https://i.pinimg.com/736x/b6/f2/cf/b6f2cfa3a24119b06a58867b469a1d37.jpg",
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={{ color: theme.subText }}>Hello!</Text>
            <Text style={[styles.name, { color: theme.text }]}>
              Itachi Cat
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 10 }}>
          <Ionicons name="notifications" size={26} color={theme.text} style={{marginTop:2}} />

          {/* 🌗 TOGGLE BUTTON */}
          <TouchableOpacity onPress={() => setIsDark(!isDark)}>
            <Ionicons
              name={isDark ? "moon" : "sunny"}
              size={20}
              color={isDark ? "#fff" : "orange"}
              style={{
                backgroundColor: isDark ? "#333" : "#1d44f3",
                borderRadius: 6,
                padding: 4,
              }}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* MAIN CARD */}
        <LinearGradient
          colors={isDark ? ["#232526", "#414345"] : ["#4648b8", "#2575fc"]}
          style={styles.card}
        >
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

        {/* SECTION */}
        <View style={styles.sectionRow}>
          <Text style={[styles.section, { color: theme.text }]}>
            In Progress
          </Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>6</Text>
          </View>
        </View>

        {/* SMALL CARDS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {projects.map((item, i) => (
            <View
              key={i}
              style={[
                styles.smallCard,
                { backgroundColor: isDark ? "#2a2a2a" : "#fff" },
              ]}
            >
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <Text style={{ color: theme.text }}>{item.title}</Text>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>

              <Text style={[styles.cardTitle, { color: theme.text }]}>
                {item.title} Work
              </Text>

              <LineProgress value={item.progress} color={item.color} />
            </View>
          ))}
        </ScrollView>

        {/* TASK GROUPS */}
        <Text style={{ marginTop: 20, fontSize: 18, color: theme.text }}>
          Tasks Groups
        </Text>

        {projects.map((item, i) => (
          <View
            key={i}
            style={[
              styles.listItem,
              { backgroundColor: theme.card },
            ]}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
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
                <Text style={{ fontWeight: "600", color: theme.text }}>
                  {item.title}
                </Text>
                <Text style={{ color: theme.subText }}>
                  {item.tasks} Tasks
                </Text>
              </View>
            </View>

            <AnimatedCircularProgress
              size={50}
              width={5}
              fill={item.progress}
              tintColor={item.color}
              backgroundColor="#555"
            >
              {(fill) => <Text style={{ color: theme.text }}>{fill}%</Text>}
            </AnimatedCircularProgress>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    marginTop:20
  },

  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },

  name: { fontSize: 16, fontWeight: "bold" },

  card: {
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardText: { color: "#fff", marginBottom: 20, fontSize: 16 },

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
    fontWeight: "500",
  },

  sectionRow: { flexDirection: "row", alignItems: "center", marginTop: 20 },

  section: { fontSize: 18, fontWeight: "600" },

  badge: {
    backgroundColor: "#dcddf5",
    marginLeft: 8,
    paddingHorizontal: 6,
    borderRadius: 5,
  },

  badgeText: { fontSize: 12, color: "#5235f5" },

  smallCard: {
    width: 220,
    padding: 15,
    borderRadius: 15,
    marginRight: 10,
    marginTop: 10,
  },

  cardTitle: { fontSize: 16, fontWeight: "600", marginTop: 20 },

  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
  },
});