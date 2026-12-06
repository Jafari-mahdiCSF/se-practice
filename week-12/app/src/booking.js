export function availabilityReason({ start, durationMinutes, now, blocked, bookings = [] }) {
  const end = start + durationMinutes;
  if (!Number.isInteger(start) || start < 0 || start >= 1440 ||
      !Number.isInteger(durationMinutes) || durationMinutes <= 0 ||
      !Number.isInteger(now) || now < 0 || now >= 1440 || end > 1440) {
    return "invalid_time";
  }
  if (!(start > now)) return "past_time";
  if (durationMinutes > 120) return "too_long";
  if (blocked) return "room_blocked";
  for (const b of bookings) {
    if (start < b.end && end > b.start) return "overlap";
  }
  return "available";
}

export function canBook(request) {
  return availabilityReason({
    start: request.start,
    durationMinutes: request.end - request.start,
    now: request.now,
    blocked: request.blocked,
    bookings: request.bookings
  }) === "available";
}
