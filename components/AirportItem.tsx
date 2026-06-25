import { View, Text, TouchableOpacity } from "react-native";
import { fonts, colors } from "./font";

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  lat: string;
  lon: string;
  type: string;
  distanceMiles?: number;
}

interface Props {
  airport: Airport;
  isSelected: boolean;
  onPress: () => void;
}

export default function AirportItem({ airport, isSelected, onPress }: Props) {
  // Try to use uppercase standard for type
  const typeLabel = airport.type ? airport.type.toUpperCase() : "REGIONAL ACCESS";

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      className={`w-full flex-row items-center py-4 px-6 border-b border-gray-100 ${
        isSelected ? "bg-red-50" : "bg-white"
      }`}
    >
      <Text
        style={{ fontFamily: fonts.bold, color: colors.pink }}
        className="text-4xl w-24"
      >
        {airport.code}
      </Text>
      <View className="flex-1 px-2">
        <Text style={{ fontFamily: fonts.bold }} className="text-black text-lg mb-0.5">
          {airport.name}
        </Text>
        <Text style={{ fontFamily: fonts.bold }} className="text-gray-500 text-[10px] tracking-widest">
          {typeLabel}
        </Text>
      </View>
      <View className="items-end justify-center w-16">
        <Text style={{ fontFamily: fonts.regular }} className="text-black text-base">
          {airport.distanceMiles !== undefined ? Math.round(airport.distanceMiles) : "--"}
        </Text>
        <Text style={{ fontFamily: fonts.regular }} className="text-gray-500 text-sm">
          miles
        </Text>
      </View>
    </TouchableOpacity>
  );
}
