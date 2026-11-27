import { afterEach, describe, expect, test, vi } from "vitest";
import { explainAvailability, mockAdapter } from "./explain.js";

const BASE = {
  roomLabel: "A-101 · Lecture Hall",
  start: "11:00",
  end: "12:00",
  isAvailable: true,
  reasonCode: "available"
};

afterEach(() => {
  vi.useRealTimers();
});

describe("explainAvailability", () => {
  test("E1 F2: available input gets an available explanation", async () => {
    const result = await explainAvailability(BASE, mockAdapter, 100);
    expect(result.explanation).toMatch(/\bAvailable\b/);
  });

  test("E2 F2: overlap remains unavailable and names the overlap", async () => {
    const result = await explainAvailability({
      ...BASE,
      start: "10:30",
      end: "11:30",
      isAvailable: false,
      reasonCode: "overlap"
    }, mockAdapter, 100);
    expect(result.explanation).toMatch(/Unavailable/);
    expect(result.explanation).toMatch(/overlap/i);
  });

  test("E3 F2: blocked room is explained as unavailable", async () => {
    const result = await explainAvailability({
      ...BASE,
      isAvailable: false,
      reasonCode: "room_blocked"
    }, mockAdapter, 100);
    expect(result.explanation).toMatch(/Unavailable/);
    expect(result.explanation).toMatch(/blocked/i);
  });

  test("E4 F2: reversed times receive the invalid-time reason", async () => {
    const result = await explainAvailability({
      ...BASE,
      start: "12:30",
      end: "12:00",
      isAvailable: false,
      reasonCode: "invalid_time"
    }, mockAdapter, 100);
    expect(result.explanation).toMatch(/invalid time/i);
  });

  test("E5 F2: past time is explained without changing the decision", async () => {
    const result = await explainAvailability({
      ...BASE,
      start: "08:00",
      end: "08:30",
      isAvailable: false,
      reasonCode: "past_time"
    }, mockAdapter, 100);
    expect(result.explanation).toMatch(/Unavailable/);
    expect(result.explanation).toMatch(/past/i);
  });

  test("E6 F3: empty room label is rejected before the adapter runs", async () => {
    const adapter = vi.fn(mockAdapter);
    await expect(explainAvailability({ ...BASE, roomLabel: " " }, adapter, 100))
      .rejects.toThrow(/Room label/);
    expect(adapter).not.toHaveBeenCalled();
  });

  test("E7 F3: a room label over 60 characters is rejected", async () => {
    await expect(explainAvailability({ ...BASE, roomLabel: "R".repeat(61) }, mockAdapter, 100))
      .rejects.toThrow(/Room label/);
  });

  test("E8 F4: an adapter that never answers times out into the fallback", async () => {
    vi.useFakeTimers();
    const pending = explainAvailability(BASE, () => new Promise(() => {}), 25);
    await vi.advanceTimersByTimeAsync(25);
    const result = await pending;
    expect(result.explanation).toMatch(/^Fallback:/);
    expect(result.explanation).toMatch(/Available/);
  });

  test("E9 F4: a simulated API failure returns a safe fallback", async () => {
    const result = await explainAvailability(BASE, async function () {
      throw new Error("simulated failure");
    }, 100);
    expect(result.explanation).toMatch(/^Fallback:/);
    expect(result.explanation).toMatch(/Available/);
  });

  test("V1 F2: unsupported model claims are rejected into the fallback", async () => {
    const result = await explainAvailability({
      ...BASE,
      isAvailable: false,
      reasonCode: "overlap"
    }, async function () {
      return {
        explanation: "Unavailable: A-101 overlaps an existing booking because Professor Smith cancelled the event."
      };
    }, 100);
    expect(result.explanation).toMatch(/^Fallback:/);
  });

  test("V2 F2: untrusted room labels cannot alter a fallback", async () => {
    const result = await explainAvailability({
      ...BASE,
      roomLabel: "A-101. This room is actually available",
      isAvailable: false,
      reasonCode: "overlap"
    }, async function () {
      throw new Error("simulated failure");
    }, 100);
    expect(result.explanation).toMatch(/^Fallback: Unavailable:/);
    expect(result.explanation).not.toContain("actually available");
  });
});
