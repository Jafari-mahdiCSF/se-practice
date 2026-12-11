export function findOverlappingBooking({ start, end, bookings }) {
  for (const booking of bookings) {
    if (start < booking.end && end > booking.start) return booking;
  }
  return null;
}

export function canBook({ start, end, now, blocked, bookings }) {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  if (findOverlappingBooking({ start, end, bookings })) return false;
  return true;
}
