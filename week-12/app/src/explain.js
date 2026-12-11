export const SYSTEM_INSTRUCTION =
  "Use only roomLabel, start, end, isAvailable, and reasonCode. Never invent a booking, cause, person, " +
  "time, or date, and never change the status. Reply in at most two short sentences as JSON with one " +
  "explanation string.";

const REASON_CODES = new Set([
  "available",
  "invalid_time",
  "past_time",
  "too_long",
  "room_blocked",
  "overlap"
]);

function isTime(value, allowEndOfDay) {
  if (allowEndOfDay && value === "24:00") {
    return true;
  }
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function validateInput(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Explanation input must be an object.");
  }
  const { roomLabel, start, end, isAvailable, reasonCode } = input;
  if (typeof roomLabel !== "string" || roomLabel.trim().length < 1 || roomLabel.trim().length > 60) {
    throw new TypeError("Room label must be 1 to 60 characters after trimming.");
  }
  if (typeof start !== "string" || !isTime(start, false) ||
      typeof end !== "string" || !isTime(end, true)) {
    throw new TypeError("Start and end must be valid HH:MM times.");
  }
  if (typeof isAvailable !== "boolean" || !REASON_CODES.has(reasonCode)) {
    throw new TypeError("Availability and reason code are invalid.");
  }
  if (isAvailable !== (reasonCode === "available")) {
    throw new TypeError("Availability must agree with the deterministic reason code.");
  }
}

function explanationFor(input) {
  const { start, end, reasonCode } = input;

  if (reasonCode === "available") {
    return "Available: the requested room is free from " + start + " to " + end + ".";
  }
  if (reasonCode === "overlap") {
    return "Unavailable: the requested room overlaps an existing booking during the requested window, " +
      start + " to " + end + ".";
  }
  if (reasonCode === "room_blocked") {
    return "Unavailable: the requested room is blocked for the requested window, " + start + " to " + end + ".";
  }
  if (reasonCode === "past_time") {
    return "Unavailable: the requested room starts in the past at " + start + ".";
  }
  if (reasonCode === "too_long") {
    return "Unavailable: the requested room's window from " + start + " to " + end +
      " exceeds the 120-minute limit.";
  }
  return "Unavailable: the requested room has an invalid time window from " + start + " to " + end + ".";
}

function hasExpectedStatus(explanation, isAvailable) {
  const saysAvailable = /\bavailable\b/i.test(explanation);
  const saysUnavailable = /\bunavailable\b|\bnot available\b|\bcannot be booked\b|\bcan't be booked\b/i
    .test(explanation);
  return isAvailable ? saysAvailable && !saysUnavailable : saysUnavailable && !saysAvailable;
}

function validOutput(output, input) {
  if (!output || typeof output !== "object" || Array.isArray(output) ||
      Object.keys(output).some((key) => key !== "explanation")) {
    return false;
  }
  const explanation = output.explanation;
  if (typeof explanation !== "string" || explanation.trim().length === 0 || explanation.length > 280) {
    return false;
  }
  const sentenceCount = (explanation.match(/[.!?](?:\s|$)/g) || []).length;
  if (sentenceCount > 2 || !hasExpectedStatus(explanation, input.isAvailable)) {
    return false;
  }
  const times = explanation.match(/\b(?:[01]\d|2[0-3]):[0-5]\d\b|\b24:00\b/g) || [];
  if (times.some((time) => time !== input.start && time !== input.end)) {
    return false;
  }
  return explanation === explanationFor(input);
}

function fallback(input) {
  return { explanation: "Fallback: " + explanationFor(input) };
}

export async function mockAdapter(input) {
  return { explanation: explanationFor(input) };
}

export async function explainAvailability(input, adapter, timeoutMs) {
  validateInput(input);
  const request = {
    roomLabel: input.roomLabel.trim(),
    start: input.start,
    end: input.end,
    isAvailable: input.isAvailable,
    reasonCode: input.reasonCode
  };
  if (typeof adapter !== "function" || !Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    return fallback(request);
  }

  let timeoutId;
  try {
    const result = await Promise.race([
      Promise.resolve().then(() => adapter(request)),
      new Promise((resolve) => {
        timeoutId = setTimeout(() => resolve(null), timeoutMs);
      })
    ]);
    return validOutput(result, request) ? result : fallback(request);
  } catch {
    return fallback(request);
  } finally {
    clearTimeout(timeoutId);
  }
}
