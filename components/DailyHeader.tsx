import { View, Text } from "react-native";
import { fonts } from "./font";

export default function DailyHeader() {
  const today = new Date();
  
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const dayName = days[today.getDay()];
  const monthName = months[today.getMonth()];
  const date = today.getDate();
  
  const suffix = (d: number) => {
    if (d > 3 && d < 21) return 'th';
    switch (d % 10) {
      case 1:  return "st";
      case 2:  return "nd";
      case 3:  return "rd";
      default: return "th";
    }
  };

  const dateString = `${dayName}, ${monthName} ${date}${suffix(date)}.`;

  return (
    <View className="w-full px-8 py-6 z-10">
      <Text 
        style={{ fontFamily: fonts.bold }} 
        className="text-4xl text-black mb-2"
      >
        Today's Sky.
      </Text>
      <Text 
        style={{ fontFamily: fonts.regular }} 
        className="text-lg text-gray-400"
      >
        {dateString}
      </Text>
    </View>
  );
}
