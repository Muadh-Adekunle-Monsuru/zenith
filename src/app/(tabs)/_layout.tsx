import Ionicons from "@react-native-vector-icons/ionicons";
import { Tabs } from "expo-router";
import { Dimensions, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");

const TAB_WIDTH = 200;
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: {
          position: "absolute",
          bottom: 40,
          // alignSelf: "center", // Perfectly centers the absolute container
          marginLeft: (width - 200) / 2,
          width: TAB_WIDTH,
          height: 64,

          backgroundColor: "#E8E8E8",
          borderRadius: 32,

          borderTopWidth: 0,

          elevation: 0,
          shadowOpacity: 0,
          shadowColor: "transparent",

          paddingTop: 0,
          paddingBottom: 0,
        },

        tabBarItemStyle: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },

        tabBarButton: (props) => (
          <TouchableOpacity
            {...props}
            activeOpacity={0.8}
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: focused ? "#e76f51" : "transparent",
              }}
            >
              <Ionicons
                name="radio"
                size={26}
                color={focused ? "#fff" : "#444"}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="daily-roaster"
        options={{
          title: "Daily Roaster",
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: focused ? "#e76f51" : "transparent",
              }}
            >
              <Ionicons
                name="list"
                size={26}
                color={focused ? "#fff" : "#444"}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
