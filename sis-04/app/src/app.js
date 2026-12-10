/* The page wires filters and form values to the rule modules, then renders their results. */

import { ROOMS, EQUIPMENT } from "./rooms.js";
import { filterRooms } from "./filter.js";
import { clockText, decideRoom, nowClock, parseClock } from "./availability.js";

const attendeesInput = document.getElementById("attendees");
const roomSelect = document.getElementById("room");
const matchCount = document.getElementById("match-count");
const equipmentOptions = document.getElementById("equipment-options");
const emptyState = document.getElementById("empty-state");
const nowInput = document.getElementById("now");
const startInput = document.getElementById("start");
const endInput = document.getElementById("end");
const endOfDayInput = document.getElementById("end-of-day");
const checkButton = document.getElementById("check");
const resultBox = document.getElementById("result");
const roomStatus = document.getElementById("room-status");
const bookingsList = document.getElementById("bookings");
const roomLabel = document.getElementById("room-label");
const dataStatus = document.getElementById("data-status");

let checksThisSession = 0;

function selectedEquipment() {
  return Array.from(equipmentOptions.querySelectorAll("input:checked"))
    .map(function (input) {
      return input.value;
    });
}

function matchingRooms() {
  return filterRooms(ROOMS, {
    attendees: attendeesInput.value,
    equipment: selectedEquipment()
  });
}

function currentRoom() {
  return matchingRooms().find(function (room) {
    return room.id === roomSelect.value;
  });
}

function renderEquipment() {
  EQUIPMENT.forEach(function (item) {
    const label = document.createElement("label");
    label.className = "check equipment-option";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = item.id;
    input.addEventListener("change", refreshRooms);

    const text = document.createElement("span");
    text.textContent = item.label;

    label.appendChild(input);
    label.appendChild(text);
    equipmentOptions.appendChild(label);
  });
}

function renderRooms(preferredId) {
  const rooms = matchingRooms();
  const previouslySelected = preferredId || roomSelect.value;
  roomSelect.innerHTML = "";

  rooms.forEach(function (room) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name + (room.blocked ? " (blocked)" : "");
    roomSelect.appendChild(option);
  });

  const stillMatches = rooms.some(function (room) {
    return room.id === previouslySelected;
  });
  if (stillMatches) {
    roomSelect.value = previouslySelected;
  }

  roomSelect.disabled = rooms.length === 0;
  checkButton.disabled = rooms.length === 0;
  emptyState.hidden = rooms.length !== 0;
  matchCount.textContent = "(" + rooms.length + ")";
  return rooms;
}

function renderRoomStatus(room) {
  if (!room) {
    roomStatus.textContent = "";
    roomStatus.className = "hint";
    return;
  }

  if (room.blocked) {
    roomStatus.textContent = "Blocked" + (room.note ? " — " + room.note : "") +
      ". This room will never be reported available.";
    roomStatus.className = "hint blocked";
    return;
  }

  const bookingCount = room.bookings.length;
  roomStatus.textContent = room.capacity + " seats · " + room.equipment.join(", ") +
    " · " + bookingCount + (bookingCount === 1 ? " existing booking" : " existing bookings");
  roomStatus.className = "hint";
}

function renderBookings(room) {
  roomLabel.textContent = room ? room.name : "no matching room";
  bookingsList.innerHTML = "";
  if (!room) {
    return;
  }

  const bookings = room.bookings.slice().sort(function (a, b) {
    return a.start - b.start;
  });
  if (bookings.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No existing bookings in the sample data.";
    bookingsList.appendChild(item);
    return;
  }

  bookings.forEach(function (booking) {
    const item = document.createElement("li");
    item.textContent = clockText(booking.start) + " – " + clockText(booking.end);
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

  resultBox.replaceChildren(head, detail);
}

function updateDataStatus() {
  dataStatus.textContent = "Sample booking data is read-only. Availability checks this page load: " +
    checksThisSession + ".";
}

function validateTimeRequest() {
  const start = parseClock(startInput.value);
  const end = parseClock(endOfDayInput.checked ? "24:00" : endInput.value);
  const now = parseClock(nowInput.value);

  if (start === null || start === 1440) {
    return { error: "Enter a valid start time from 00:00 to 23:59." };
  }
  if (end === null) {
    return { error: "Enter a valid end time, or choose ends at 24:00." };
  }
  if (now === null || now === 1440) {
    return { error: "Enter a valid current time from 00:00 to 23:59." };
  }

  return { start: start, end: end, now: now };
}

function updateResult() {
  const room = currentRoom();
  if (!room) {
    showDecision({
      available: false,
      headline: "No matching rooms",
      detail: "Adjust the attendee count or equipment filters to continue."
    });
    return;
  }

  const request = validateTimeRequest();
  if (request.error) {
    showDecision({ available: false, headline: "Check the time inputs", detail: request.error });
    return;
  }
  showDecision(decideRoom(ROOMS, room.id, request));
}

function refreshRooms() {
  const previousRoomId = roomSelect.value;
  const rooms = renderRooms(previousRoomId);
  const room = rooms.find(function (item) {
    return item.id === roomSelect.value;
  }) || rooms[0];

  if (room) {
    roomSelect.value = room.id;
  }
  renderRoomStatus(room);
  renderBookings(room);
  updateResult();
  updateDataStatus();
}

attendeesInput.addEventListener("input", refreshRooms);
roomSelect.addEventListener("change", refreshRooms);
checkButton.addEventListener("click", function () {
  checksThisSession += 1;
  updateResult();
  updateDataStatus();
});
endOfDayInput.addEventListener("change", function () {
  endInput.disabled = endOfDayInput.checked;
  updateResult();
});
[nowInput, startInput, endInput].forEach(function (input) {
  input.addEventListener("change", updateResult);
});

nowInput.value = nowClock();
renderEquipment();
refreshRooms();
