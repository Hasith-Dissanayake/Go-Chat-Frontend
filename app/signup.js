import * as SplashScreen from "expo-splash-screen";
import { View, StyleSheet, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { FontAwesome, FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import config from "../components/config";

SplashScreen.preventAutoHideAsync();

export default function signup() {


  const [getImage, setImage] = useState(null);
  const [getMobile, setMobile] = useState("");
  const [getFirstName, setFirstName] = useState("");
  const [getLastName, setLastName] = useState("");
  const [getPassword, setPassword] = useState("");


  const [loaded, error] = useFonts(
    {
      "Ubuntu-Regular": require("../assets/fonts/Ubuntu-Regular.ttf"),
      "Ubuntu-Bold": require("../assets/fonts/Ubuntu-Bold.ttf"),
      "Ubuntu-Medium": require("../assets/fonts/Ubuntu-Medium.ttf"),
      "Ubuntu-Light": require("../assets/fonts/Ubuntu-Light.ttf")
    }
  );



  const logoPath = require("../assets/images/smart-chat-logo.png");



  useEffect(
    () => {
      if (loaded || error) {
        SplashScreen.hideAsync();
      }
    }, [loaded, error]
  );

  if (!loaded && !error) {
    return null;
  }

  return (
    <LinearGradient colors={["#f7f7f7", "#e1e1e1"]} style={styles.mainContainer} dither={false} >
      <StatusBar hidden={true} />
      <ScrollView>
        <View style={styles.view1}>

          <Image source={logoPath} style={styles.logo} contentFit="contain" />

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.text}>Hello! Welcome to Go Chat. Let's Start The Conversation.</Text>

          <Pressable style={styles.profilePicContainer} onPress={
            async () => {

              let result = await ImagePicker.launchImageLibraryAsync(
                {}
              );



              if (!result.canceled) {
                setImage(result.assets[0].uri);
              }
            }
          }>
            <Image source={getImage} style={styles.profilePic} contentFit="cover" />
          </Pressable>

          <Text style={styles.text2}>Mobile</Text>
          <TextInput
            style={styles.InputField}
            inputMode={"tel"}
            placeholder="Enter your mobile number"
            placeholderTextColor="#999"
            maxLength={10}
            onChangeText={
              (text) => {
                setMobile(text);
              }
            }
          />

          <Text style={styles.text2}>First Name</Text>
          <TextInput
            style={styles.InputField}
            inputMode={"text"}
            placeholder="Enter your first name"
            placeholderTextColor="#999"
            onChangeText={
              (text) => {
                setFirstName(text);
              }
            } />

          <Text style={styles.text2}>Last Name</Text>
          <TextInput
            style={styles.InputField}
            inputMode={"text"}
            placeholder="Enter your last name"
            placeholderTextColor="#999"
            onChangeText={
              (text) => {
                setLastName(text);
              }
            } />

          <Text style={styles.text2}>Password</Text>
          <TextInput
            style={styles.InputField}
            inputMode={"text"}
            placeholder="Enter a strong password"
            placeholderTextColor="#999"
            secureTextEntry={true}
            maxLength={20}
            onChangeText={
              (text) => {
                setPassword(text);
              }
            }
          />
          <Pressable style={styles.btn} onPress={
            async () => {

              let formData = new FormData();
              formData.append("mobile", getMobile);
              formData.append("firstName", getFirstName);
              formData.append("lastName", getLastName);
              formData.append("password", getPassword);
              if (getImage != null) {
                formData.append("avatarImage",
                  {
                    name: "avatar.png",
                    type: "image/png",
                    uri: getImage,
                  }
                );
              }

              let response = await fetch(
                process.env.EXPO_PUBLIC_URL + "/SmartChat/SignUp",
                {
                  method: "POST",
                  body: formData,
                }
              );

              if (response.ok) {
                let json = await response.json();
                if (json.success) {
                  Alert.alert("Success", json.message);
                  router.replace("/");
                } else {
                  Alert.alert("Error", json.message);
                }
              }
            }
          }>
            <FontAwesome6 name={"right-to-bracket"} color={"#ffffff"} size={18} />
            <Text style={styles.btntext}>Sign Up</Text>
          </Pressable>

          <Pressable style={styles.btn2} onPress={
            () => {
              router.replace("/");
            }
          }>
            <Text style={styles.btntext2}>Already Registered? Go to Sign In</Text>
          </Pressable>

        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: "center",
  },
  view1: {
    flex: 1,
    padding: 30,
    rowGap: 20,
  },
  logo: {
    alignSelf: "center",
    marginTop: 15,
    width: "100%",
    height: 120,
  },
  profilePicContainer: {
    alignSelf: "center",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  profilePic: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
  },
  cameraIcon: {
    position: "absolute",
    bottom: 5,
    right: 5,
    color: "#ddd",
    fontSize: 20,
  },
  title: {
    fontSize: 32,
    alignSelf: "center",
    fontFamily: "Ubuntu-Bold",
    color: "#333",
  },
  text: {
    fontSize: 16,
    alignSelf: "center",
    fontFamily: "Ubuntu-Light",
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  text2: {
    fontSize: 16,
    fontFamily: "Ubuntu-Bold",
    color: "#333",
  },
  InputField: {
    width: "100%",
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 12,
    paddingStart: 10,
    fontSize: 16,
    color: "#333",
  },
  btn: {
    height: 50,
    backgroundColor: "#00b4d8",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    flexDirection: "row",
    columnGap: 10,
  },
  btntext: {
    fontSize: 18,
    fontFamily: "Ubuntu-Bold",
    color: "#fff",
  },
  btn2: {
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  btntext2: {
    fontSize: 16,
    fontFamily: "Ubuntu-Regular",
    color: "#0077b6",
  },
});