/* F1 and F2: which rooms satisfy the student's request. Data in, rooms out, nothing else. */

export function filterRooms(rooms, criteria) {
  const attendees = Number(criteria.attendees) || 0;
  const required = criteria.equipment || [];

  return rooms.filter(function (room) {
    const bigEnough = room.capacity >= attendees;
    const fullyEquipped = required.every(function (item) {
      return room.equipment.includes(item);
    });
    return bigEnough && fullyEquipped;
  });
}
