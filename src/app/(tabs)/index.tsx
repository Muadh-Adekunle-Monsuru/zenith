import * as Haptics from "expo-haptics";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { fonts } from "~/components/font";
import Header from "~/components/Header";
import "~/globals.css";
import allAirportsData from "~/src/storage/airports.json";
import {
  getNearestHub,
  getStoredFlights,
  syncFlights,
} from "~/src/storage/data";
import { getOverheadStatus, OverheadResult } from "~/src/utils/overhead";

export default function Index() {
  const [isFetching, setIsFetching] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hubName, setHubName] = useState("Unknown Airport");
  const [hubCode, setHubCode] = useState("");
  const [overheadData, setOverheadData] = useState<OverheadResult>({
    overhead: null,
    recent: [],
  });
  const [greeting, setGreeting] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  const updateGreetingAndTime = () => {
    const now = new Date();
    const hour = now.getHours();

    if (hour < 12) setGreeting("Good morning!");
    else if (hour < 18) setGreeting("Good afternoon!");
    else setGreeting("Good evening!");

    let hours = hour % 12 || 12;
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const ampm = hour >= 12 ? "PM" : "AM";
    setCurrentTime(`${hours}:${minutes} ${ampm}`);
  };

  const loadLocalData = async () => {
    const hub = await getNearestHub();
    if (hub) {
      setHubCode(hub);
      const airport = (allAirportsData as any[]).find((a) => a.code === hub);
      if (airport) setHubName(airport.name);
    }

    const flights = await getStoredFlights();
    const result = getOverheadStatus(flights, new Date());
    setOverheadData(result);
  };

  useFocusEffect(
    useCallback(() => {
      updateGreetingAndTime();
      loadLocalData();

      const interval = setInterval(() => {
        updateGreetingAndTime();
        loadLocalData();
      }, 60000); // update every minute
      return () => clearInterval(interval);
    }, []),
  );

  useEffect(() => {
    async function checkAndFetchFlights() {
      setIsFetching(true);
      await syncFlights(false);
      await loadLocalData();
      setIsFetching(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    checkAndFetchFlights();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await syncFlights(true);
    await loadLocalData();
    setRefreshing(false);
  };

  const formatFlightTime = (isoString: string) => {
    if (!isoString) return "";
    const d = new Date(isoString);
    let h = d.getHours() % 12 || 12;
    const m = d.getMinutes().toString().padStart(2, "0");
    const ampm = d.getHours() >= 12 ? "PM" : "AM";
    return `${h}:${m} ${ampm}`;
  };

  return (
    <View className="flex-1 bg-[#Fafafa] relative">
      <View className="pt-12 pb-4 bg-transparent">
        <Header />
      </View>
      <View className="absolute top-0 self-center w-[300px] h-[300px] bg-[#ffcccc] rounded-full blur-[90px] opacity-60" />
      <ScrollView
        className="flex-1 px-8 relative"
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Soft background blob element */}

        <View className="mb-8">
          <Text
            style={{ fontFamily: fonts.bold }}
            className="text-[32px] text-neutral-900 leading-[38px]"
          >
            {greeting}
          </Text>
          <Text
            style={{ fontFamily: fonts.bold }}
            className="text-[32px] text-neutral-900 leading-[38px]"
          >
            It's {currentTime}.
          </Text>
        </View>

        <Text
          style={{ fontFamily: fonts.regular }}
          className="text-base text-gray-500 leading-6 mb-12"
        >
          Based on your closest airport, {hubName} ({hubCode}), the likeliest
          flight overhead is
        </Text>

        {overheadData.overhead && (
          <View className="mb-16">
            <View className="flex-row items-center mb-2">
              <Text
                style={{ fontFamily: fonts.bold }}
                className="text-[44px] text-black"
              >
                {overheadData.overhead.departure?.iata || "???"}
              </Text>
              <Text
                style={{ fontFamily: fonts.regular }}
                className="mx-4 text-gray-400 text-lg"
              >
                ✈
              </Text>
              <Text
                style={{ fontFamily: fonts.bold }}
                className="text-[44px] text-black"
              >
                {overheadData.overhead.arrival?.iata || hubCode}
              </Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-2 h-2 rounded-full bg-[#ffb3b3] mr-2" />
              <Text
                style={{ fontFamily: fonts.regular }}
                className="text-[13px] text-gray-500"
              >
                {overheadData.overhead.airline?.name || "Unknown"} •{" "}
                {overheadData.overhead.flight?.iata ||
                  overheadData.overhead.flight?.number}{" "}
                • {overheadData.overhead.airline?.name || "Unknown"}
              </Text>
            </View>
          </View>
        )}

        <Text
          style={{ fontFamily: fonts.bold }}
          className="text-[10px] text-gray-500 tracking-widest mb-6"
        >
          RECENT PASSAGES
        </Text>

        {overheadData.recent.map((flight, idx) => (
          <View key={idx} className="mb-6">
            <Text
              style={{ fontFamily: fonts.bold }}
              className="text-[10px] text-[#ff9999] tracking-widest mb-1 uppercase"
            >
              {formatFlightTime(flight.arrival?.scheduled || "")}
            </Text>
            <Text
              style={{ fontFamily: fonts.bold }}
              className="text-[17px] text-black mb-0.5"
            >
              {flight.airline?.name || "Unknown Airline"}{" "}
              {flight.flight?.iata || flight.flight?.number}
            </Text>
            <Text
              style={{ fontFamily: fonts.regular }}
              className="text-[13px] text-gray-500"
            >
              From{" "}
              {flight.departure?.airport || flight.departure?.iata || "Unknown"}
            </Text>
          </View>
        ))}

        {isFetching && (
          <View className="mt-8 flex-row items-center justify-center">
            <ActivityIndicator size="small" color="#000" />
            <Text
              className="ml-2 text-gray-400 text-xs"
              style={{ fontFamily: fonts.regular }}
            >
              Syncing sky data...
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
