import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";
import "~/globals.css";
import { fonts } from "./font";
export default function Header() {
  return (
    <View className="w-full flex flex-row items-center justify-center bg-transparent p-2 gap-4 mt-20">
      <Ionicons name="paper-plane-outline" size={26} color="#444" />
      <Text
        style={{ fontFamily: fonts.bold }}
        className="text-5xl text-neutral-700  "
      >
        Zenith
      </Text>
    </View>
  );
}
