import AsyncStorage from "@react-native-async-storage/async-storage";

export type FlightData = {
  flight_date: string;
  flight_status: string;
  departure: {
    airport: string;
    timezone: string;
    iata: string;
    icao: string;
    terminal: string | null;
    gate: string | null;
    delay: number | null;
    scheduled: string;
    estimated: string | null;
    actual: string | null;
    estimated_runway: string | null;
    actual_runway: string | null;
  };
  arrival: {
    airport: string;
    timezone: string;
    iata: string;
    icao: string;
    terminal: string | null;
    gate: string | null;
    baggage: string | null;
    scheduled: string;
    delay: number | null;
    estimated: string | null;
    actual: string | null;
    estimated_runway: string | null;
    actual_runway: string | null;
  };
  airline: {
    name: string;
    iata: string;
    icao: string;
  };
  flight: {
    number: string;
    iata: string;
    icao: string;
    codeshared: any | null;
  };
  aircraft: {
    registration: string | null;
    iata: string | null;
    icao: string | null;
    icao24: string | null;
  } | null;
  live: any | null;
};

const FLIGHTS_KEY = "flights";
const NEAREST_HUB_KEY = "nearest_hub";

export const getStoredFlights = async (): Promise<FlightData[]> => {
  try {
    const data = await AsyncStorage.getItem(FLIGHTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error fetching flights from storage:", error);
    return [];
  }
};

export const storeFlights = async (flights: FlightData[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(FLIGHTS_KEY, JSON.stringify(flights));
  } catch (error) {
    console.error("Error storing flights:", error);
  }
};

export const getNearestHub = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(NEAREST_HUB_KEY);
  } catch (error) {
    console.error("Error fetching nearest hub:", error);
    return null;
  }
};

export const setNearestHub = async (iata: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(NEAREST_HUB_KEY, iata);
  } catch (error) {
    console.error("Error setting nearest hub:", error);
  }
};

const LAST_FETCH_TIME_KEY = "last_fetch_time";

export const getLastFetchTime = async (): Promise<number | null> => {
  try {
    const timeStr = await AsyncStorage.getItem(LAST_FETCH_TIME_KEY);
    return timeStr ? parseInt(timeStr, 10) : null;
  } catch (error) {
    console.error("Error fetching last fetch time:", error);
    return null;
  }
};

export const setLastFetchTime = async (timestamp: number): Promise<void> => {
  try {
    await AsyncStorage.setItem(LAST_FETCH_TIME_KEY, timestamp.toString());
  } catch (error) {
    console.error("Error setting last fetch time:", error);
  }
};

export const syncFlights = async (force: boolean = false): Promise<boolean> => {
  try {
    const lastFetchTime = await getLastFetchTime();
    const now = Date.now();
    const SEVEN_HOURS_MS = 7 * 60 * 60 * 1000;

    if (!force && lastFetchTime && now - lastFetchTime <= SEVEN_HOURS_MS) {
      return false; // No fetch needed
    }

    const hub = await getNearestHub();
    if (!hub) return false;

    const apiKey = process.env.EXPO_PUBLIC_AVIATIONSTACK_API_KEY;
    if (!apiKey) {
      console.error("Missing Aviationstack API Key");
      return false;
    }

    const response = await fetch(
      `http://api.aviationstack.com/v1/flights?access_key=${apiKey}&arr_iata=${hub}&limit=100`,
    );

    if (response.ok) {
      const result = await response.json();
      if (result && result.data) {
        await storeFlights(result.data as FlightData[]);
        await setLastFetchTime(now);
        console.log("Successfully fetched and cached live flights");
        return true;
      }
    } else {
      console.error("Failed to fetch flights. Status:", response.status);
    }
  } catch (e) {
    console.error("Error checking or fetching flights:", e);
  }
  return false;
};
