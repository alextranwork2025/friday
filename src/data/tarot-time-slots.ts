import { TarotTimeSlot } from "@/types/tarot-types";

// Generate mock time slots for the next 10 days dynamically
export const getMockTimeSlots = (): TarotTimeSlot[] => {
  const slots: TarotTimeSlot[] = [];
  const hours = [
    { start: "09:00", end: "10:00" },
    { start: "10:30", end: "11:30" },
    { start: "14:00", end: "15:00" },
    { start: "15:30", end: "16:30" },
    { start: "19:00", end: "20:00" },
    { start: "20:30", end: "21:30" },
  ];

  // We loop for 10 days starting from today
  for (let i = 0; i < 10; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    
    // Formatting to local timezone YYYY-MM-DD
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const dateString = `${year}-${month}-${day}`;

    // Skip weekends (optional, but let's make all days available with some booked slots)
    hours.forEach((h, index) => {
      // Determine if slot is in the past
      const now = new Date();
      const slotDateTime = new Date(`${dateString}T${h.start}:00`);
      const isPast = slotDateTime.getTime() < now.getTime();
      
      let available = !isPast;

      // Randomize availability for future slots
      if (available) {
        // Approximately 30% of slots are already booked (marked available: false)
        const hash = (d.getDate() * index + 7) % 10;
        available = hash > 2; // available if hash is 3,4,5,6,7,8,9
      }

      slots.push({
        id: `slot-${dateString}-${index}`,
        date: dateString,
        startTime: h.start,
        endTime: h.end,
        available,
      });
    });
  }

  return slots;
};
