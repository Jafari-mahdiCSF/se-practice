import { describe, test, expect } from "vitest";
import { canBook } from "./booking";
import { decideAvailability } from "./availability.js";

function fixture(overrides) {
  return {
    now: 540,
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
    ...overrides
  };
}

describe("canBook", () => {
  test("R2 Reliability: a missing room returns an unavailable result", () => {
    const result = decideAvailability({
      room: undefined,
      startText: "11:00",
      endText: "12:00",
      nowText: "09:00",
      bookings: []
    });

    expect(result).toEqual({
      available: false,
      headline: "Unavailable",
      detail: "Select a valid room before checking availability."
    });
  });

  test("R4 Maintainability: overlap feedback names the matching booking", () => {
    const result = decideAvailability({
      room: { id: "a101", name: "A-101", blocked: false },
      startText: "10:30",
      endText: "11:30",
      nowText: "09:00",
      bookings: [{ roomId: "a101", start: 600, end: 660 }]
    });

    expect(result.detail).toBe("It overlaps the existing booking 10:00-11:00 in this room.");
  });

  test("T01 AC4: touching after the existing booking", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 660, end: 720, now, blocked, bookings })).toBe(true);
  });

  test("T02 AC1: starts now", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 540, end: 570, now, blocked, bookings })).toBe(false);
  });

  test("T03 AC1: zero duration", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 720, end: 720, now, blocked, bookings })).toBe(false);
  });

  test("T04 AC1: reversed times", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 750, end: 720, now, blocked, bookings })).toBe(false);
  });

  test("T05 AC1: past the end of the day", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 1380, end: 1441, now, blocked, bookings })).toBe(false);
  });

  test("T06 AC2: exactly 120 minutes is allowed", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 720, end: 840, now, blocked, bookings })).toBe(true);
  });

  test("T07 AC2: over two hours", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 720, end: 841, now, blocked, bookings })).toBe(false);
  });

  test("T08 AC4: touching before the existing booking", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 570, end: 600, now, blocked, bookings })).toBe(true);
  });

  test("T09 AC4: partial overlap", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 630, end: 690, now, blocked, bookings })).toBe(false);
  });

  test("T10 AC4: contains the existing booking", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 570, end: 690, now, blocked, bookings })).toBe(false);
  });

  test("T11 AC4: inside the existing booking", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 615, end: 645, now, blocked, bookings })).toBe(false);
  });

  test("T12 AC4: identical interval", () => {
    const { now, blocked, bookings } = fixture();
    expect(canBook({ start: 600, end: 660, now, blocked, bookings })).toBe(false);
  });

  test("T13 AC3: blocked room", () => {
    const { now, bookings } = fixture();
    expect(canBook({ start: 660, end: 720, now, blocked: true, bookings })).toBe(false);
  });

  test("T14 AC4: overlap shape with no bookings", () => {
    const { now, blocked } = fixture();
    expect(canBook({ start: 630, end: 690, now, blocked, bookings: [] })).toBe(true);
  });

  test("AC5: an available request leaves bookings unchanged", () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = JSON.stringify(bookings);
    expect(canBook({ start: 660, end: 720, now: 540, blocked: false, bookings })).toBe(true);
    expect(JSON.stringify(bookings)).toEqual(before);
  });

  test("X1 AC1: start one minute after now", () => {
    const { blocked, bookings } = fixture();
    expect(canBook({ start: 541, end: 571, now: 540, blocked, bookings })).toBe(true);
  });

  test("X2 AC4: overlaps the second of two bookings", () => {
    const bookings = [{ start: 600, end: 660 }, { start: 700, end: 760 }];
    expect(canBook({ start: 720, end: 780, now: 540, blocked: false, bookings })).toBe(false);
  });

  test("BUG-A AC4: a request that touches bookings on both sides", () => {
    const bookings = [{ start: 600, end: 660 }, { start: 780, end: 840 }];
    expect(canBook({ start: 660, end: 780, now: 540, blocked: false, bookings })).toBe(true);
  });

  test("BUG-B AC5: available 720-780 that touches nothing leaves bookings unchanged", () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = JSON.stringify(bookings);
    expect(canBook({ start: 720, end: 780, now: 540, blocked: false, bookings })).toBe(true);
    expect(JSON.stringify(bookings)).toEqual(before);
  });
});
