export function availabilityReason({ start, end, now, blocked, bookings }) {
  if (!(0 <= start && start < end && end <= 1440)) return "invalid_time";
  if (!(start > now)) return "past_time";
  if (end - start > 120) return "too_long";
  if (blocked) return "room_blocked";
  for (const b of bookings) {
    if (start < b.end && end > b.start) return "overlap";
  }
  return "available";
}

export function canBook(request) {
  return availabilityReason(request) === "available";
}
