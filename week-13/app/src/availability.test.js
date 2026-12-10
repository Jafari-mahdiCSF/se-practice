import { describe, expect, test } from "vitest";
import { decideAvailability, parseClock } from "./availability.js";
import { SAMPLE_BOOKINGS } from "./data.js";

const common = {
  nowText: "09:00",
  roomBlocked: false,
  bookings: SAMPLE_BOOKINGS
};

function check(startText, durationText, overrides = {}) {
  return decideAvailability({
    ...common,
    startText: startText,
    durationText: durationText,
    ...overrides
  });
}

describe("Week 12 contract T1-T8", () => {
  test("T1: an available window after B1", () => {
    expect(check("11:30", "60")).toMatchObject({
      isAvailable: true,
      reasonCode: "available"
    });
  });

  test("T2: overlap with B1", () => {
    expect(check("10:30", "60")).toMatchObject({
      isAvailable: false,
      reasonCode: "overlap"
    });
  });

  test("T3: blocked room", () => {
    expect(check("11:30", "60", { roomBlocked: true })).toMatchObject({
      isAvailable: false,
      reasonCode: "room_blocked"
    });
  });

  test("T4: zero duration is invalid", () => {
    expect(check("11:30", "0")).toMatchObject({
      isAvailable: false,
      reasonCode: "invalid_time"
    });
  });

  test("T5: duration over 120 minutes", () => {
    expect(check("11:30", "121")).toMatchObject({
      isAvailable: false,
      reasonCode: "too_long"
    });
  });

  test("T6: a start before now is in the past", () => {
    expect(check("08:00", "30")).toMatchObject({
      isAvailable: false,
      reasonCode: "past_time"
    });
  });

  test("T7: a time that ends exactly when B2 starts is available", () => {
    expect(check("13:00", "60")).toMatchObject({
      isAvailable: true,
      reasonCode: "available"
    });
  });

  test("T8: running T1-T7 does not mutate bookings", () => {
    const before = JSON.stringify(SAMPLE_BOOKINGS);
    check("11:30", "60");
    check("10:30", "60");
    check("11:30", "60", { roomBlocked: true });
    check("11:30", "0");
    check("11:30", "121");
    check("08:00", "30");
    check("13:00", "60");
    expect(JSON.stringify(SAMPLE_BOOKINGS)).toBe(before);
  });
});

describe("duration feedback boundaries", () => {
  test("C3: 121 minutes remains too_long and explains the limit", () => {
    const decision = check("11:30", "121");
    expect(decision.reasonCode).toBe("too_long");
    expect(decision.message).toBe(
      "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less."
    );
  });

  test("C2: exactly 120 minutes remains available", () => {
    expect(check("11:30", "120")).toMatchObject({
      isAvailable: true,
      reasonCode: "available"
    });
  });
});

describe("input boundaries", () => {
  test("rejects fractional duration and a request that ends after 24:00", () => {
    expect(check("11:30", "30.5").reasonCode).toBe("invalid_time");
    expect(check("23:30", "31").reasonCode).toBe("invalid_time");
  });

  test("accepts a request ending exactly at 24:00", () => {
    expect(check("22:00", "120").reasonCode).toBe("available");
  });

  test("accepts only a valid HH:MM clock value", () => {
    expect(parseClock("09:00")).toBe(540);
    expect(parseClock("abc")).toBeNull();
    expect(parseClock("9:00")).toBeNull();
    expect(parseClock("24:00")).toBeNull();
  });

  test("does not echo malformed text into the decision message", () => {
    const payload = "<img src=x onerror=alert(1)>";
    const decision = check(payload, "-5");
    expect(decision.reasonCode).toBe("invalid_time");
    expect(decision.message).not.toContain(payload);
  });
});
