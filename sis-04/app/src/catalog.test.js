import { describe, expect, test } from "vitest";
import { checkRoom, canBook } from "./booking.js";
import { filterRooms } from "./filter.js";

const TEST_ROOMS = [
  {
    id: "room-a",
    name: "Aster Study",
    capacity: 12,
    equipment: ["projector", "whiteboard"],
    blocked: false,
    bookings: [{ start: 600, end: 660 }]
  },
  {
    id: "room-b",
    name: "Birch Seminar",
    capacity: 8,
    equipment: ["projector"],
    blocked: false,
    bookings: [{ start: 660, end: 720 }]
  },
  {
    id: "room-c",
    name: "Cedar Lab",
    capacity: 20,
    equipment: ["computers"],
    blocked: true,
    bookings: []
  },
  {
    id: "room-d",
    name: "Dune Meeting",
    capacity: 7,
    equipment: ["whiteboard"],
    blocked: false,
    bookings: []
  }
];

describe("room filtering and selected-room availability", () => {
  test("F1 filterRooms includes rooms with enough capacity", () => {
    expect(filterRooms(TEST_ROOMS, { attendees: 10, equipment: [] }).map(function (room) {
      return room.id;
    })).toEqual(["room-a", "room-c"]);
  });

  test("F2 filterRooms requires ALL selected equipment", () => {
    expect(filterRooms(TEST_ROOMS, {
      attendees: 1,
      equipment: ["projector", "whiteboard"]
    }).map(function (room) {
      return room.id;
    })).toEqual(["room-a"]);
  });

  test("F3 checkRoom never reports a blocked room as available", () => {
    expect(checkRoom(TEST_ROOMS, "room-c", {
      start: 700,
      end: 760,
      now: 540
    })).toBe(false);
  });

  test("F4 filterRooms returns no matches for impossible requirements", () => {
    expect(filterRooms(TEST_ROOMS, {
      attendees: 100,
      equipment: ["projector"]
    })).toEqual([]);
  });

  test("F5 checkRoom uses the selected room's own bookings", () => {
    const request = { start: 660, end: 720, now: 540 };
    expect(checkRoom(TEST_ROOMS, "room-a", request)).toBe(true);
    expect(checkRoom(TEST_ROOMS, "room-b", request)).toBe(false);
  });

  test("B1 canBook allows exactly 120 minutes", () => {
    expect(canBook({
      start: 720,
      end: 840,
      now: 540,
      blocked: false,
      bookings: []
    })).toBe(true);
  });

  test("B2 canBook rejects 121 minutes", () => {
    expect(canBook({
      start: 720,
      end: 841,
      now: 540,
      blocked: false,
      bookings: []
    })).toBe(false);
  });

  test("B3 canBook allows requests that touch an existing booking", () => {
    expect(canBook({
      start: 660,
      end: 720,
      now: 540,
      blocked: false,
      bookings: [{ start: 600, end: 660 }]
    })).toBe(true);
  });

  test("B4 canBook rejects overlapping requests", () => {
    expect(canBook({
      start: 630,
      end: 690,
      now: 540,
      blocked: false,
      bookings: [{ start: 600, end: 660 }]
    })).toBe(false);
  });

  test("B5 filterRooms includes capacity equal to attendees", () => {
    expect(filterRooms(TEST_ROOMS, { attendees: 8, equipment: [] })
      .some(function (room) { return room.id === "room-b"; })).toBe(true);
  });

  test("B6 filterRooms excludes capacity one below attendees", () => {
    expect(filterRooms(TEST_ROOMS, { attendees: 9, equipment: [] })
      .some(function (room) { return room.id === "room-b"; })).toBe(false);
  });

  test("INT filterRooms then checkRoom checks the filtered chosen room", () => {
    const filtered = filterRooms(TEST_ROOMS, {
      attendees: 8,
      equipment: ["projector"]
    });
    const chosen = filtered.find(function (room) {
      return room.id === "room-b";
    });
    expect(chosen).toBeDefined();
    expect(checkRoom(filtered, chosen.id, {
      start: 660,
      end: 720,
      now: 540
    })).toBe(false);
  });
});
