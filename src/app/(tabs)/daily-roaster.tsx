import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StatusBar, View } from "react-native";
import DailyHeader from "~/components/DailyHeader";
import FlightItem from "~/components/FlightItem";
import Header from "~/components/Header";
import "~/globals.css";
import { FlightData, getStoredFlights, syncFlights } from "~/src/storage/data";
import * as Haptics from "expo-haptics";

export default function DailyRoasterScreen() {
  const [flights, setFlights] = useState<FlightData[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadFlights = async () => {
    const data = await getStoredFlights();
    const now = new Date();

    const upcomingFlights = data.filter((flight) => {
      // Filter out landed flights
      if (flight.flight_status?.toLowerCase() === "landed") return false;

      if (!flight.arrival || !flight.arrival.scheduled) return false;
      const scheduledTime = new Date(flight.arrival.scheduled);
      return scheduledTime.getTime() > now.getTime();
    });

    const sortedFlights = upcomingFlights.sort((a, b) => {
      const timeA = new Date(a.arrival.scheduled).getTime();
      const timeB = new Date(b.arrival.scheduled).getTime();
      return timeA - timeB;
    });

    setFlights(sortedFlights);
  };
  useFocusEffect(
    useCallback(() => {
      loadFlights();
    }, []),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await syncFlights(true);
    await loadFlights();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setRefreshing(false);
  };
  return (
    <View className="flex-1 bg-neutral-900">
      <StatusBar barStyle="light-content" />
      <View className="flex-1 bg-[#Fafafa] mt-12 rounded-t-[32px] overflow-hidden relative">
        {/* Soft background blob elements */}
        <View className="absolute top-16 left-[-60px] w-64 h-64 bg-red-100 rounded-full blur-[80px] opacity-70" />
        <View className="absolute top-[45%] left-[-80px] w-64 h-64 bg-red-50 rounded-full blur-[80px] opacity-60" />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <View className="-mt-16">
            <Header />
          </View>

          <DailyHeader />

          <View className="mt-2">
            {flights.map((flight, index) => (
              <FlightItem
                key={`${index}-${flight.flight.number}`}
                flight={flight}
              />
            ))}
          </View>
        </ScrollView>

        {/* Floating Action Button
        <TouchableOpacity 
          className="absolute bottom-8 right-8 w-14 h-14 bg-white rounded-full items-center justify-center shadow-md shadow-black/20"
          style={{ elevation: 5 }}
        >
          <Ionicons name="menu-outline" size={24} color="black" />
        </TouchableOpacity> */}
      </View>
    </View>
  );
}
