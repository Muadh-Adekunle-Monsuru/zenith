import { Text, View } from "react-native";
import "~/globals.css";
export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-5xl  text-blue-500">Welcome to Nativewind!</Text>
      <Text
        style={{
          fontFamily: "Inter_400Regular",
        }}
      >
        Or Welcome here
      </Text>
    </View>
  );
}
