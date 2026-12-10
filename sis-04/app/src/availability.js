/*
 * Page-level messages. The Available / Unavailable boolean comes from checkRoom, which calls canBook.
 * This module formats times and words; it does not decide availability.
 */

import { checkRoom, MAX_BOOKING_MINUTES } from "./booking.js";

const END_OF_DAY = 1440;

export function parseClock(text) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(text || "").trim());
  if (!match) {
    return null;
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (minutes > 59) {
    return null;
  }
  if (hours === 24) {
    return minutes === 0 ? END_OF_DAY : null;
  }
  if (hours > 23) {
    return null;
  }
  return hours * 60 + minutes;
}

export function clockText(minutes) {
  if (minutes === END_OF_DAY) {
    return "24:00";
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return String(hours).padStart(2, "0") + ":" + String(mins).padStart(2, "0");
}

export function nowClock() {
  const today = new Date();
  return clockText(today.getHours() * 60 + today.getMinutes());
}

function unavailable(detail) {
  return { available: false, headline: "Unavailable", detail: detail };
}

export function decideRoom(rooms, roomId, request) {
  const room = rooms.find(function (item) {
    return item.id === roomId;
  });

  if (!room) {
    return unavailable("Choose a room from the matching rooms first.");
  }

  const allowed = checkRoom(rooms, roomId, request);

  if (allowed) {
    return {
      available: true,
      headline: "Available",
      detail: clockText(request.start) + "-" + clockText(request.end) + " (" +
        (request.end - request.start) + " min) in " + room.name + ": it starts after " +
        clockText(request.now) + " and no existing booking overlaps it."
    };
  }

  if (room.blocked) {
    return unavailable(room.name + " is blocked" + (room.note ? " (" + room.note + ")" : "") +
      ", so no window can be booked in it.");
  }
  if (request.start >= request.end) {
    return unavailable("Start " + clockText(request.start) + " is not before end " +
      clockText(request.end) + " - that window is reversed.");
  }
  if (request.end - request.start > MAX_BOOKING_MINUTES) {
    return unavailable("That window is " + (request.end - request.start) + " minutes long; the limit is " +
      MAX_BOOKING_MINUTES + " minutes.");
  }
  if (request.start <= request.now) {
    return unavailable("Start " + clockText(request.start) + " is not after the current time " +
      clockText(request.now) + ".");
  }
  return unavailable(clockText(request.start) + "-" + clockText(request.end) + " in " + room.name +
    " clashes with an existing booking; the room's bookings are listed below.");
}
