/* Wiring only: read the fields, ask availability.js for the decision, render the answer. */

import { ROOMS, SAMPLE_BOOKINGS } from "./data.js";
import { decideAvailability, clockText } from "./availability.js";
import { explainAvailability, mockAdapter } from "./explain.js";

const roomSelect = document.getElementById("room");
const nowInput = document.getElementById("now");
const startInput = document.getElementById("start");
const endInput = document.getElementById("end");
const endOfDayInput = document.getElementById("end-of-day");
const checkButton = document.getElementById("check");
const explainButton = document.getElementById("explain");
const simulateFailureInput = document.getElementById("simulate-failure");
const resultBox = document.getElementById("result");
const explanationBox = document.getElementById("explanation");
const explanationLabel = document.getElementById("explanation-label");
const explanationText = document.getElementById("explanation-text");
const roomStatus = document.getElementById("room-status");
const bookingsList = document.getElementById("bookings");
const roomLabel = document.getElementById("room-label");
const dataStatus = document.getElementById("data-status");

let checksThisSession = 0;
let lastExplanationInput = null;

function currentRoom() {
  return ROOMS.find(function (room) {
    return room.id === roomSelect.value;
  });
}

function bookingsFor(roomId) {
  return SAMPLE_BOOKINGS.filter(function (booking) {
    return booking.roomId === roomId;
  }).sort(function (a, b) {
    return a.start - b.start;
  });
}

function clockNow() {
  const today = new Date();
  return String(today.getHours()).padStart(2, "0") + ":" +
    String(today.getMinutes()).padStart(2, "0");
}

function readRequest() {
  return {
    room: currentRoom(),
    startText: startInput.value,
    endText: endOfDayInput.checked ? "24:00" : endInput.value,
    nowText: nowInput.value,
    bookings: SAMPLE_BOOKINGS
  };
}

function renderRooms() {
  roomSelect.innerHTML = "";
  ROOMS.forEach(function (room) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name + (room.blocked ? " (blocked)" : "");
    roomSelect.appendChild(option);
  });
}

function updateRoomStatus() {
  const room = currentRoom();
  if (room.blocked) {
    roomStatus.textContent = "This room is blocked" + (room.note ? " (" + room.note + ")" : "") +
      ", so every check on it answers Unavailable.";
    roomStatus.className = "hint blocked";
    return;
  }
  const count = bookingsFor(room.id).length;
  roomStatus.textContent = "Not blocked. " + count +
    (count === 1 ? " existing booking" : " existing bookings") + " in the sample data.";
  roomStatus.className = "hint";
}

function renderBookings() {
  const room = currentRoom();
  roomLabel.textContent = room.name;
  bookingsList.innerHTML = "";
  const list = bookingsFor(room.id);
  if (list.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No bookings in the sample data.";
    bookingsList.appendChild(empty);
    return;
  }
  list.forEach(function (booking) {
    const item = document.createElement("li");
    item.textContent = clockText(booking.start) + " - " + clockText(booking.end);
    bookingsList.appendChild(item);
  });
}

function showDecision(decision) {
  resultBox.dataset.state = decision.available ? "available" : "unavailable";
  resultBox.className = "result " + (decision.available ? "ok" : "no");

  const head = document.createElement("p");
  head.className = "result-head";
  head.textContent = decision.headline;

  const detail = document.createElement("p");
  detail.className = "result-detail";
  detail.textContent = decision.detail;

  resultBox.innerHTML = "";
  resultBox.appendChild(head);
  resultBox.appendChild(detail);
}

function updateDataStatus() {
  const room = currentRoom();
  const count = bookingsFor(room.id).length;
  dataStatus.textContent = "Booking data: " + count + (count === 1 ? " booking" : " bookings") +
    " for this room, unchanged by the check. Checks on this page load: " + checksThisSession + ".";
}

checkButton.addEventListener("click", function () {
  checksThisSession += 1;
  const request = readRequest();
  const decision = decideAvailability(request);
  showDecision(decision);
  lastExplanationInput = {
    roomLabel: request.room.name,
    start: request.startText,
    end: request.endText,
    isAvailable: decision.available,
    reasonCode: decision.reasonCode
  };
  explainButton.disabled = decision.reasonCode === "invalid_time";
  explanationBox.hidden = true;
  updateDataStatus();
});

explainButton.addEventListener("click", async function () {
  if (!lastExplanationInput) {
    return;
  }
  explainButton.disabled = true;
  const adapter = simulateFailureInput.checked
    ? async function () { throw new Error("Simulated adapter failure."); }
    : mockAdapter;
  try {
    const result = await explainAvailability(lastExplanationInput, adapter, 1200);
    const usedFallback = result.explanation.startsWith("Fallback:");
    explanationLabel.textContent = usedFallback
      ? "Generated fallback, not a booking decision"
      : "Generated explanation (mock), not a booking decision";
    explanationText.textContent = result.explanation;
    explanationBox.hidden = false;
  } finally {
    explainButton.disabled = lastExplanationInput.reasonCode === "invalid_time";
  }
});

for (const input of [roomSelect, nowInput, startInput, endInput, endOfDayInput]) {
  input.addEventListener("input", invalidateExplanation);
  input.addEventListener("change", invalidateExplanation);
}

function invalidateExplanation() {
  lastExplanationInput = null;
  explainButton.disabled = true;
  explanationBox.hidden = true;
}

roomSelect.addEventListener("change", function () {
  renderBookings();
  updateRoomStatus();
  updateDataStatus();
});

endOfDayInput.addEventListener("change", function () {
  endInput.disabled = endOfDayInput.checked;
});

nowInput.value = clockNow();
renderRooms();
renderBookings();
updateRoomStatus();
updateDataStatus();
