
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "./screens/HomeScreen";
import ProductScreen from "./screens/ProductScreen";
import TransactionScreen from "./screens/TransactionScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,

          tabBarActiveTintColor: "#C98291",
          tabBarInactiveTintColor: "#A9959A",

          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            height: 65,
            paddingTop: 8,
            paddingBottom: 8,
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

            return (
              <React.Fragment>
                <TextIcon
                  icon={iconName}
                  focused={focused}
                />
              </React.Fragment>
            );
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />

        <Tab.Screen
          name="Barang"
          component={ProductScreen}
        />

        <Tab.Screen
          name="Transaksi"
          component={TransactionScreen}
        />

        <Tab.Screen
          name="Profil"
          component={ProfileScreen}
        />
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
