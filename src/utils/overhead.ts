import { FlightData } from "~/src/storage/data";

export interface OverheadResult {
  overhead: FlightData | null;
  recent: FlightData[];
}

export function getOverheadStatus(flights: FlightData[], now: Date): OverheadResult {
  let overhead: FlightData | null = null;
  let minDiff = Infinity;

  const recent: FlightData[] = [];

  for (const flight of flights) {
    if (!flight.arrival || !flight.arrival.scheduled) continue;
    
    const scheduledTime = new Date(flight.arrival.scheduled);
    const diff = scheduledTime.getTime() - now.getTime();
    
    // Recent Passages: must have "landed" status
    if (flight.flight_status?.toLowerCase() === "landed" && diff < 0) {
      recent.push(flight);
    }
    
    // Likeliest overhead: flight with smallest absolute difference to now.
    // Exclude cancelled flights from being overhead.
    if (flight.flight_status?.toLowerCase() !== "cancelled") {
      const absDiff = Math.abs(diff);
      if (absDiff < minDiff) {
        minDiff = absDiff;
        overhead = flight;
      }
    }
  }

  // Sort recent passages: most recent first (descending time)
  recent.sort((a, b) => {
    const timeA = new Date(a.arrival.scheduled).getTime();
    const timeB = new Date(b.arrival.scheduled).getTime();
    return timeB - timeA;
  });

  return {
    overhead,
    recent: recent.slice(0, 3) // Top 3
  };
}
