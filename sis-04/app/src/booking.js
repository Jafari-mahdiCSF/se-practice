export const MAX_BOOKING_MINUTES = 120;

export function canBook({ start, end, now, blocked, bookings }) {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > MAX_BOOKING_MINUTES) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start < b.end && end > b.start) return false;
  }
  return true;
}

/* F3 and F5: the answer comes from the chosen room's own blocked flag and bookings. */
export function checkRoom(rooms, roomId, request) {
  const room = rooms.find(function (item) {
    return item.id === roomId;
  });
  if (!room) return false;
  return canBook({
    start: request.start,
    end: request.end,
    now: request.now,
    blocked: room.blocked,
    bookings: room.bookings
  });
}
