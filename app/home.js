import { registerRootComponent } from "expo";
import { LinearGradient } from "expo-linear-gradient";
import { View, StyleSheet, Text, Pressable, Alert, Image, TextInput } from "react-native";
import { FontAwesome } from '@expo/vector-icons';
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import config from "../components/config";

SplashScreen.preventAutoHideAsync();

export default function Home() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [getChatArray, setChatArray] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [filteredChatArray, setFilteredChatArray] = useState([]);
  const [searchVisible, setSearchVisible] = useState(false); // Toggles search bar visibility

  const [loaded, error] = useFonts({
    "Ubuntu-Regular": require("../assets/fonts/Ubuntu-Regular.ttf"),
    "Ubuntu-Bold": require("../assets/fonts/Ubuntu-Bold.ttf"),
    "Ubuntu-Medium": require("../assets/fonts/Ubuntu-Medium.ttf"),
    "Ubuntu-Light": require("../assets/fonts/Ubuntu-Light.ttf")
  });

  const handleSignOut = async () => {
    try {
      await AsyncStorage.removeItem('user');
      router.replace('/');
    } catch (error) {
      console.log("Error signing out:", error);
      Alert.alert("Error", "Unable to sign out. Please try again.");
    }
  };

  useEffect(() => {
    async function fetchData() {
      try {
        let userJson = await AsyncStorage.getItem("user");
        let user = JSON.parse(userJson);

        let response = await fetch(process.env.EXPO_PUBLIC_URL + "/SmartChat/LoadHomeData?id=" + user.id);

        if (response.ok) {
          let json = await response.json();
          if (json.success) {
            setChatArray(json.JsonChatArray);
            setFilteredChatArray(json.JsonChatArray); // Set the initial filtered list
          } else {
            console.log("API returned success: false");
          }
        } else {
          console.log("Error fetching data:", response.status);
        }
      } catch (err) {
        console.log("Error occurred:", err);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  useEffect(() => {
    // Filter the chat array whenever the search input changes
    if (searchInput === '') {
      setFilteredChatArray(getChatArray); // Reset to original data when search is cleared
    } else {
      setFilteredChatArray(getChatArray.filter(chat =>
        chat.other_user_name.toLowerCase().includes(searchInput.toLowerCase())
      ));
    }
  }, [searchInput, getChatArray]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar hidden={true} />
      <LinearGradient colors={["#f7f7f7", "#e1e1e1"]} style={styles.view1}>
        <View style={styles.view2}>
          <Text style={styles.text5} >Bunny Chat</Text>
          <View style={styles.view4}>
            <View style={styles.text3}>
              <FontAwesome
                name="search"
                color={"#00b4d8"}
                size={20}
                style={styles.icon1}
                onPress={() => setSearchVisible(!searchVisible)} // Toggle search bar visibility
              />
              <FontAwesome
                name="sign-out"
                color={"#00b4d8"}
                size={20}
                style={styles.icon1}
                onPress={handleSignOut}
              />

              {/* <FontAwesome
                name="user"
                color={"#00b4d8"}
                size={20}
                style={styles.icon1}
                onPress={() => router.push("/myProfile")}  
              /> */}

            </View>
          </View>
        </View>

        {/* Search Bar */}
        {searchVisible && (
          <TextInput
            style={styles.searchInput}
            placeholder="Search chats..."
            placeholderTextColor="#666"
            value={searchInput}
            onChangeText={(text) => setSearchInput(text)}
          />
        )}

        <View style={styles.hr} />

        <FlashList
          data={filteredChatArray}
          renderItem={({ item }) =>
            <Pressable style={styles.view5} onPress={() => {
              router.push({
                pathname: "/chat",
                params: item
              });
            }}>
              <View style={item.other_user_status == 1 ? styles.view6_1 : styles.view6_2}>
                {
                  item.avatar_image_found ?
                    <Image
                      source={{ uri: process.env.EXPO_PUBLIC_URL + "/SmartChat/AvatarImages/" + item.other_user_mobile + ".png" }}
                      contentFit="contain"
                      style={styles.image1}
                    /> :
                    <Text style={styles.text6}>{item.other_user_avatar_letters}</Text>
                }
              </View>
              <View style={styles.view4}>
                <Text style={styles.text1}>{item.other_user_name}</Text>
                <Text style={styles.text4} numberOfLines={1}>{item.message}</Text>
                <View style={styles.view7}>
                  <Text style={styles.text4}>{item.dateTime}</Text>
                  <FontAwesome name="check" color={item.chat_status_id == 1 ? "#00b4d8" : "gray"} size={10} />
                </View>
              </View>
            </Pressable>
          }
          estimatedItemSize={200}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  view1: {
    flex: 1,
    paddingHorizontal: 30,
    paddingVertical: 35,
  },
  view2: {
    flexDirection: "row",
    columnGap: 20,
    alignItems: "center",
  },
  view4: {
    flex: 1,
    paddingHorizontal: 10,
    columnGap: 10,
  },
  text1: {
    fontFamily: "Ubuntu-Bold",
    fontSize: 20,
    color: "#333",
  },
  text4: {
    fontFamily: "Ubuntu-Regular",
    fontSize: 12,
    color: "#666",
  },
  text3: {
    fontFamily: "Ubuntu-Regular",
    fontSize: 12,
    alignSelf: "flex-end",
    flexDirection: "row",
    columnGap: 35,
    color: "#0077b6",
  },
  text5: {
    fontFamily: "Ubuntu-Bold",
    fontSize: 29,
    color: "#333",
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    fontFamily: "Ubuntu-Regular",
    color: "#333",
    marginVertical: 10,
  },
  view5: {
    flexDirection: "row",
    marginVertical: 20,
    columnGap: 10,
  },
  view6_1: {
    width: 70,
    height: 70,
    backgroundColor: "#fff",
    borderRadius: 35,
    marginHorizontal: 10,
    borderWidth: 2,
    borderColor: "#00b4d8",
    justifyContent: "center",
    alignItems: "center",
  },
  view6_2: {
    width: 70,
    height: 70,
    backgroundColor: "#fff",
    borderRadius: 35,
    marginHorizontal: 10,
    borderWidth: 2,
    borderColor: "gray",
    justifyContent: "center",
    alignItems: "center",
  },
  text6: {
    fontFamily: "Ubuntu-Bold",
    fontSize: 28,
    color: "#333",
  },
  image1: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  view7: {
    flexDirection: "row",
    columnGap: 20,
    alignSelf: "flex-end",
    alignItems: "center",
  },
  hr: {
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
    width: "100%",
    marginVertical: 10,
  },
});
