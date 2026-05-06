import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, TextInput, Pressable, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FlashList } from "@shopify/flash-list";
import config from "../components/config";
import { useLocalSearchParams, router } from 'expo-router';

export default function Chat() {
  const item = useLocalSearchParams();
  const [getChatArray, setChatArray] = useState([]);
  const [getChatText, setChatText] = useState("");

  useEffect(() => {
    fetchChatArray();
  }, []);

  async function fetchChatArray() {
    let userJson = await AsyncStorage.getItem("user");
    let user = JSON.parse(userJson);

    let response = await fetch(`${process.env.EXPO_PUBLIC_URL}/SmartChat/LoadChat?logged_user_id=${user.id}&other_user_id=${item.other_user_id}`);
    if (response.ok) {
      let chatArray = await response.json();
      setChatArray(chatArray);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={["#2C5364", "#203A43"]} style={styles.mainContainer}>
        <StatusBar hidden={true} />

        <View style={styles.header}>
          <View style={item.other_user_status === 1 ? styles.avatarOnline : styles.avatarOffline}>
            {
              item.avatar_image_found ? (
                <Image
                  source={{ uri: `${process.env.EXPO_PUBLIC_URL}/SmartChat/AvatarImages/${item.other_user_mobile}.png` }}
                  style={styles.image1}
                />
              ) : (
                <Text style={styles.avatarText}>{item.other_user_avatar_letters}</Text>
              )
            }
          </View>
          <View>
            <Text style={styles.username}>{item.other_user_name}</Text>
            <Text style={styles.statusText}>{item.other_user_status == 1 ? "Online" : "Offline"}</Text>
          </View>
        </View>

        {/* Back Button */}
        <View style={styles.iconContainer}>
          <Pressable onPress={() => router.push('/home')}>
            <FontAwesome name="backward" color="white" size={20} style={styles.icon1} />
          </Pressable>
        </View>

        <View style={styles.separator} />

        <View style={styles.centerView}>
          <FlashList
            data={getChatArray}
            renderItem={({ item }) => (
              <View style={item.side === "right" ? styles.messageRight : styles.messageLeft}>
                <Text style={styles.messageText}>{item.message}</Text>
                <View style={styles.messageMeta}>
                  <Text style={styles.timeText}>{item.dateTime}</Text>
                  {item.side === "right" && (
                    <FontAwesome name="check" color={item.status === 1 ? "blue" : "grey"} size={18} />
                  )}
                </View>
              </View>
            )}
            estimatedItemSize={200}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor="#999"
            value={getChatText}
            onChangeText={setChatText}
          />
          <Pressable style={styles.sendButton} onPress={async () => {
            if (getChatText.trim() === "") {
              return; // Do nothing if the input is empty
            }

            let userJson = await AsyncStorage.getItem("user");
            let user = JSON.parse(userJson);
            let response = await fetch(`${process.env.EXPO_PUBLIC_URL}/SmartChat/SendChat?logged_user_id=${user.id}&other_user_id=${item.other_user_id}&message=${getChatText}`);
            if (response.ok) {
              let json = await response.json();
              if (json.success) {
                setChatText("");
                fetchChatArray();
              }
            }
          }}>
            <FontAwesome name="paper-plane" color="#ffffff" size={20} />
          </Pressable>

        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarOnline: {
    width: 80,
    height: 80,
    backgroundColor: "#ffffff",
    borderRadius: 40,
    borderStyle: "solid",
    borderWidth: 3,
    borderColor: "#06d6a0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarOffline: {
    width: 80,
    height: 80,
    backgroundColor: "#ffffff",
    borderRadius: 40,
    borderStyle: "solid",
    borderWidth: 3,
    borderColor: "gray",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    fontFamily: "Ubuntu-Bold",
    fontSize: 32,
    color: "#333",
  },
  username: {
    fontFamily: "Ubuntu-Bold",
    fontSize: 24,
    color: "#ffffff",
  },
  statusText: {
    fontFamily: "Ubuntu-Regular",
    fontSize: 14,
    color: "#ffffff",
  },
  iconContainer: {
    flexDirection: "row",
    marginLeft: "auto",
    columnGap: 20,
  },
  separator: {
    borderBottomColor: "#ddd",
    borderBottomWidth: 1,
    marginVertical: 10,
  },
  centerView: {
    flex: 1,
  },
  messageRight: {
    padding: 10,
    backgroundColor: "#06d6a0",
    borderRadius: 10,
    marginBottom: 10,
    alignSelf: "flex-end",
  },
  messageLeft: {
    padding: 10,
    backgroundColor: "#333",
    borderRadius: 10,
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  messageText: {
    fontSize: 16,
    color: "#ffffff",
  },
  messageMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  timeText: {
    fontSize: 12,
    color: "#ffffff",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 20,
    padding: 5,
    marginTop: 10,
    backgroundColor: "#ffffff",
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 10,
    height: 40,
    color: "#333",
  },
  sendButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#06d6a0",
    borderRadius: 20,
    padding: 10,
    marginLeft: 5,
  },
  image1: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
});
