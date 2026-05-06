import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Image, Pressable, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function MyProfile() {
  const [userData, setUserData] = useState(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchUserData() {
      try {
        const userJson = await AsyncStorage.getItem("user");
        const user = JSON.parse(userJson);
        console.log("Fetched User Data:", user); // Log data to see its structure
        setUserData(user);
      } catch (error) {
        console.log("Error fetching user data:", error);
      }
    }
    fetchUserData();
  }, []);

  // Logout handler
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('user'); // Clear user data
      router.replace('/'); // Navigate back to login screen
    } catch (error) {
      Alert.alert("Error", "Unable to log out. Please try again.");
    }
  };

  if (!userData) {
    return <Text style={styles.loading}>Loading...</Text>;
  }

  return (
    <LinearGradient colors={["#2C5364", "#203A43"]} style={styles.container}>
      
        <View style={styles.iconContainer}>
          <Pressable onPress={() => router.push('/home')}>
            <FontAwesome name="backward" color="white" size={20} style={styles.icon1} />
          </Pressable>
        </View>
      <View style={styles.profileContainer}>
        {/* Display Profile Image or Initial */}
        {userData.avatarImage ? (
          <Image
            source={{ uri: userData.avatarImage }}
            style={styles.avatar}
          />
        ) : (
          <Text style={styles.avatarText}>
            {userData.name?.charAt(0).toUpperCase() || 'U'}
          </Text>
        )}

        {/* Display Name, Phone, and Logout Button */}
        <Text style={styles.name}>{userData.name || 'Unknown User'}</Text>
        <Text style={styles.phone}>Phone: {userData.phone || 'N/A'}</Text>

        {/* Logout Button */}
        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 50,
    color: "#fff",
    backgroundColor: "#ccc",
    width: 120,
    height: 120,
    borderRadius: 60,
    textAlign: "center",
    lineHeight: 120,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 10,
  },
  phone: {
    fontSize: 18,
    color: "#fff",
    marginTop: 10,
  },
  logoutButton: {
    marginTop: 30,
    paddingVertical: 10,
    paddingHorizontal: 30,
    backgroundColor: "#FF6347",
    borderRadius: 20,
  },
  logoutText: {
    fontSize: 18,
    color: "#fff",
  },
  loading: {
    color: "#fff",
    fontSize: 18,
  },
  iconContainer: {
    flexDirection: "row",
    marginLeft: "auto",
    columnGap: 20,
  },
});
