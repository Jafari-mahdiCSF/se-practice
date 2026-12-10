const invalidInput = () => ({
  ok: false,
  result: {
    status: "INVALID_INPUT",
    message: "Enter numeric values and request a whole number from 1 to 4 seats."
  }
});

export function validateSeatRequest(raw) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    return invalidInput();
  }

  const values = [raw.capacity, raw.registered, raw.requested];
  if (values.some((value) => value === undefined || String(value).trim() === "")) {
    return invalidInput();
  }

  const [capacity, registered, requested] = values.map(Number);
  if (![capacity, registered, requested].every(Number.isSafeInteger)) {
    return invalidInput();
  }

  if (capacity < 1 || capacity > 40 || registered < 0 || requested < 1 || requested > 4) {
    return invalidInput();
  }

  if (registered > capacity) {
    return {
      ok: false,
      result: {
        status: "INVALID_EVENT_DATA",
        message: "Registered seats exceed capacity; ask the organizer to correct the event data."
      }
    };
  }

  return {
    ok: true,
    value: { capacity, registered, requested }
  };
}
