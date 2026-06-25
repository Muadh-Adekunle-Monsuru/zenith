import { View, Text } from "react-native";
import { fonts, colors } from "./font";
import { FlightData } from "~/src/storage/data";

interface Props {
  flight: FlightData;
}

export default function FlightItem({ flight }: Props) {
  // Extract time like "14:00" from ISO string
  const dateObj = new Date(flight.departure.scheduled);
  let hours = dateObj.getHours();
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  const timeString = `${hours}:${minutes} ${ampm}`;

  const flightCode = `${flight.airline.iata || ''} ${flight.flight.number || ''}`.trim() || flight.flight.iata;
  const airlineName = flight.airline.name;
  
  // Format status e.g., "scheduled" -> "Scheduled"
  const statusRaw = flight.flight_status || "Unknown";
  const statusString = statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1);

  return (
    <View className="flex-row items-center py-5 w-full px-8 bg-transparent z-10">
      <Text 
        style={{ fontFamily: fonts.regular, color: colors.pink }} 
        className="w-16 text-xs"
      >
        {timeString}
      </Text>
      
      <View className="flex-1 ml-2">
        <Text 
          style={{ fontFamily: fonts.bold }} 
          className="text-black text-[17px] mb-1"
        >
          {flightCode}
        </Text>
        <Text 
          style={{ fontFamily: fonts.regular }} 
          className="text-gray-500 text-[13px]"
        >
          {airlineName}
        </Text>
      </View>

      <Text 
        style={{ fontFamily: fonts.regular }} 
        className="text-gray-400 text-[13px]"
      >
        {statusString}
      </Text>
    </View>
  );
}
