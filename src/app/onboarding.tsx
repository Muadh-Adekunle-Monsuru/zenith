import Ionicons from "@react-native-vector-icons/ionicons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AirportItem, { Airport } from "~/components/AirportItem";
import { fonts } from "~/components/font";
import Header from "~/components/Header";
import "~/globals.css";
import { setNearestHub } from "~/src/storage/data";

// Import all airports
import allAirportsData from "~/src/storage/airports.json";

function getDistanceFromLatLonInMiles(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) {
  var R = 3958.8; // Radius of the earth in miles
  var dLat = deg2rad(lat2 - lat1);
  var dLon = deg2rad(lon2 - lon1);
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  var d = R * c; // Distance in miles
  return d;
}

function deg2rad(deg: number) {
  return deg * (Math.PI / 180);
}

export default function OnboardingScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [detectedCountry, setDetectedCountry] = useState<string | null>(null);
  const [airports, setAirports] = useState<Airport[]>([]);
  const [selectedAirportCode, setSelectedAirportCode] = useState<string | null>(
    null,
  );

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      let geocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      let country = geocode[0]?.country || null;

      // Some simple normalizations to match standard airports.json
      if (country === "USA" || country === "United States of America")
        country = "United States";

      setDetectedCountry(country);

      // Filter airports by country and calculate distance
      let countryAirports = (allAirportsData as any[]).filter(
        (a) => a.country === country,
      );

      // If no airports found for the country (or permission issue), fallback to all
      if (countryAirports.length === 0) {
        countryAirports = allAirportsData as any[];
      }

      const airportsWithDistance = countryAirports
        .filter((a) => a.lat && a.lon && a.code) // Ensure valid data
        .map((a) => ({
          code: a.code,
          name: a.name,
          city: a.city,
          country: a.country,
          lat: a.lat,
          lon: a.lon,
          type: a.type,
          distanceMiles: getDistanceFromLatLonInMiles(
            location.coords.latitude,
            location.coords.longitude,
            parseFloat(a.lat),
            parseFloat(a.lon),
          ),
        }))
        .sort((a, b) => a.distanceMiles - b.distanceMiles)
        .slice(0, 20); // Top 20 nearest

      setAirports(airportsWithDistance);
      setLoading(false);
    })();
  }, []);

  const handleConfirm = async () => {
    if (selectedAirportCode) {
      await setNearestHub(selectedAirportCode);
      router.replace("/(tabs)");
    }
  };

  return (
    <View className="flex-1 bg-white relative">
      <View className="absolute top-0 left-[-40px] w-80 h-80 bg-red-50 rounded-full blur-[80px] opacity-70" />
      <View className="pt-16 pb-4">
        <Header />
      </View>

      <View className="px-8 pb-4">
        <Text
          style={{ fontFamily: fonts.bold }}
          className="text-[44px] leading-[48px] text-neutral-900 mb-4"
        >
          Welcome to{"\n"}Zenith.
        </Text>
        <Text
          style={{ fontFamily: fonts.regular }}
          className="text-lg text-gray-500 leading-6"
        >
          Select your nearest hub to begin tracking the sky.
        </Text>

        <View className="flex-row items-center mt-8 mb-2">
          <Ionicons name="location-outline" size={16} color="#666" />
          <Text
            style={{ fontFamily: fonts.bold }}
            className="text-[11px] text-gray-500 ml-2 tracking-widest uppercase"
          >
            Detected Location: {detectedCountry || "Unknown"}
          </Text>
        </View>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#ff5252" />
        </View>
      ) : (
        <FlatList
          data={airports}
          keyExtractor={(item) => item.code}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <AirportItem
              airport={item}
              isSelected={selectedAirportCode === item.code}
              onPress={() => setSelectedAirportCode(item.code)}
            />
          )}
          ListFooterComponent={
            <View className="p-6 pb-40 flex-row items-center border-t border-gray-100">
              <Text>
                Selecting the closest airport helps us to decide which is the
                likeliest flight near you
              </Text>
            </View>
          }
        />
      )}

      {selectedAirportCode && (
        <View className="absolute bottom-10 left-0 right-0 items-center px-6">
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleConfirm}
            className="bg-black w-full max-w-sm flex-row justify-center items-center py-4 rounded-[32px] shadow-lg shadow-black/20"
            style={{ elevation: 10 }}
          >
            <Text
              style={{ fontFamily: fonts.bold }}
              className="text-white text-lg mr-4"
            >
              Confirm Selection
            </Text>
            <Ionicons name="arrow-forward" size={24} color="white" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
