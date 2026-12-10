import { availabilityReason } from "./booking.js";

const END_OF_DAY = 1440;

export function parseClock(text) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(text || ""));
  if (!match) {
    return null;
  }
  return Number(match[1]) * 60 + Number(match[2]);
}

export function clockText(minutes) {
  if (minutes === END_OF_DAY) {
    return "24:00";
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return String(hours).padStart(2, "0") + ":" + String(mins).padStart(2, "0");
}

function invalid(message) {
  return { isAvailable: false, reasonCode: "invalid_time", message: message };
}

export function decideAvailability(request) {
  const start = parseClock(request.startText);
  const now = parseClock(request.nowText);
  const durationText = String(request.durationText === undefined ? "" : request.durationText).trim();
  const durationMinutes = /^\d+$/.test(durationText) ? Number(durationText) : NaN;

  if (start === null) {
    return invalid("Enter a start time in HH:MM format.");
  }
  if (now === null) {
    return invalid("Enter the current time in HH:MM format.");
  }
  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0) {
    return invalid("Duration must be a positive whole number of minutes.");
  }
  if (start + durationMinutes > END_OF_DAY) {
    return invalid("The requested time must end by 24:00.");
  }

  const reasonCode = availabilityReason({
    start: start,
    durationMinutes: durationMinutes,
    now: now,
    blocked: request.roomBlocked,
    bookings: request.bookings
  });

  if (reasonCode === "past_time") {
    return {
      isAvailable: false,
      reasonCode: reasonCode,
      message: "Start " + clockText(start) + " must be later than current time " + clockText(now) + "."
    };
  }
  if (reasonCode === "too_long") {
    return {
      isAvailable: false,
      reasonCode: reasonCode,
      message: durationMinutes + " minutes is too long: a booking can last at most 120 minutes. Choose 120 or less."
    };
  }
  if (reasonCode === "room_blocked") {
    return {
      isAvailable: false,
      reasonCode: reasonCode,
      message: "Room A-101 is marked blocked, so no time can be booked."
    };
  }
  if (reasonCode === "overlap") {
    const end = start + durationMinutes;
    const clash = request.bookings.find(function (booking) {
      return start < booking.end && end > booking.start;
    });
    const bookingName = clash ? clash.label + " (" + clockText(clash.start) + "-" +
      clockText(clash.end) + ")" : "an existing booking";
    return {
      isAvailable: false,
      reasonCode: reasonCode,
      message: "This time overlaps " + bookingName + "."
    };
  }

  return {
    isAvailable: true,
    reasonCode: "available",
    message: "Room A-101 is available from " + clockText(start) + " to " +
      clockText(start + durationMinutes) + " (" + durationMinutes + " minutes)."
  };
}
