import * as SplashScreen from "expo-splash-screen";
import { View, StyleSheet, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { FontAwesome, FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import config from "../components/config";


SplashScreen.preventAutoHideAsync();

export default function index() {

    const [getMobile, setMobile] = useState("");
    const [getPassword, setPassword] = useState("");
    const[getName,setName] = useState("");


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
            async function checkUserIn() {

                try {
                    let userJson = await AsyncStorage.getItem("user");
                    if (userJson !== null) {
                        router.replace("/home");
                    }
                } catch (e) {
            
                }
            }
            checkUserIn();
        },[]
    );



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

                    <Text style={styles.title}>Sign In</Text>
                    <Text style={styles.text}>Welcome back! Please sign in to continue.</Text>

                    {/* <View style={styles.profilePicContainer}>
                    <Text style={styles.text6}>{getName}</Text>
                    </View> */}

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
                        } onEndEditing={
                            async () => {
                                if (getMobile.length == 10) {
                                    let response = await fetch(config.BASE_URL+"/SmartChat/GetLetters?mobile=" + getMobile);

                                    if (response.ok) {
                                        let json = await response.json();
                                        setName(json.letters);
                                    }
                                }
                            }
                        }

                    />

                    <Text style={styles.text2}>Password</Text>
                    <TextInput 
                    style={styles.InputField} 
                    inputMode={"text"} 
                    placeholder="Enter your password"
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
                            let response = await fetch(
                                process.env.EXPO_PUBLIC_URL +"/SmartChat/SignIn",
                                {
                                    method: "POST",
                                    body: JSON.stringify({
                                        mobile: getMobile,
                                        password: getPassword,
                                    }),
                                    headers: {
                                        "Content-Type": "application/json"
                                    }
                                }
                            );

                            if (response.ok) {
                                let json = await response.json();
                
                                if (json.success) {
                                  //user registration complete
                                  let user = json.user;
                                //   Alert.alert("Success", "Hi " + user.first_name + ", " + json.message);
                
                                  try {
                
                   
                                    await AsyncStorage.setItem("user", JSON.stringify(user));
                                    router.replace("/home");
                
                                  } catch (e) {
                                  }
                
                                } else {
                                  //problem occured
                                  Alert.alert("Error", json.message);
                
                                }
                
                              }
                        }
                    }>
                        <FontAwesome6 name={"right-to-bracket"} color={"#ffffff"} size={18} />
                        <Text style={styles.btntext}>Sign In</Text>
                    </Pressable>

                    <Pressable style={styles.btn2} onPress={
                        () => {
                            router.replace("/signup");
                        }
                    }>
                        <Text style={styles.btntext2}>Create New Account? Go to Sign Up</Text>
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