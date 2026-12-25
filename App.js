import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "./screens/HomeScreen";
import ProductScreen from "./screens/ProductScreen";
import TransactionScreen from "./screens/TransactionScreen";
import ProfileScreen from "./screens/ProfileScreen";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const status = await AsyncStorage.getItem("@student_app_logged_in");

      if (status === "true") {
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log("Gagal memeriksa status login:", error);
    } finally {
      setIsChecking(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("@student_app_logged_in");
    setIsLoggedIn(false);
  };

  // Memeriksa status login
  if (isChecking) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#C98291" />
        <Text style={{ marginTop: 10 }}>Memeriksa akun...</Text>
      </View>
    );
  }

  // Menampilkan halaman Register
  if (showRegister) {
    return (
      <RegisterScreen
        onRegisterSuccess={() => setShowRegister(false)}
        onBackToLogin={() => setShowRegister(false)}
      />
    );
  }

  // Menampilkan halaman Login
  if (!isLoggedIn) {
    return (
      <LoginScreen
        onLogin={() => setIsLoggedIn(true)}
        onRegister={() => setShowRegister(true)}
      />
    );
  }

  // Menampilkan menu utama setelah berhasil login
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,

          tabBarActiveTintColor: "#C98291",
          tabBarInactiveTintColor: "#A9959A",

          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            paddingTop: 8,
            borderTopColor: "#F0DDE1",
            elevation: 8,
          },

          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: "700",
          },

          tabBarIcon: ({ focused }) => {
            let iconName;

            if (route.name === "Home") {
              iconName = "🏠";
            } else if (route.name === "Barang") {
              iconName = "📦";
            } else if (route.name === "Transaksi") {
              iconName = "🔄";
            } else if (route.name === "Profil") {
              iconName = "👤";
            }

            return <TextIcon icon={iconName} focused={focused} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />

        <Tab.Screen name="Barang" component={ProductScreen} />

        <Tab.Screen name="Transaksi" component={TransactionScreen} />

        <Tab.Screen name="Profil">
          {() => <ProfileScreen onLogout={handleLogout} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

function TextIcon({ icon, focused }) {
  const { Text } = require("react-native");

  return (
    <Text
      style={{
        fontSize: 19,
        color: focused ? "#C98291" : "#A9959A",
      }}
    >
      {icon}
    </Text>
  );
}
