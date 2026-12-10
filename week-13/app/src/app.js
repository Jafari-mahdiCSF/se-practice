import { ROOM, SAMPLE_BOOKINGS } from "./data.js";
import { decideAvailability, clockText } from "./availability.js";

const nowInput = document.getElementById("now");
const startInput = document.getElementById("start");
const durationInput = document.getElementById("duration");
const blockedInput = document.getElementById("blocked");
const checkButton = document.getElementById("check");
const resultBox = document.getElementById("result");
const resultHeadline = document.getElementById("result-head");
const reasonCode = document.getElementById("reason-code");
const resultMessage = document.getElementById("result-message");
const bookingsList = document.getElementById("bookings");
const roomName = document.getElementById("room-name");
const bookingsRoomName = document.getElementById("room-name-bookings");

function renderBookings() {
  bookingsList.replaceChildren();
  SAMPLE_BOOKINGS.forEach(function (booking) {
    const item = document.createElement("li");
    item.textContent = booking.label + ": " + clockText(booking.start) + "–" +
      clockText(booking.end);
    bookingsList.appendChild(item);
  });
}

function readRequest() {
  return {
    startText: startInput.value,
    durationText: durationInput.value,
    roomBlocked: blockedInput.checked,
    nowText: nowInput.value,
    bookings: SAMPLE_BOOKINGS
  };
}

function showDecision(decision) {
  resultBox.dataset.state = decision.isAvailable ? "available" : "unavailable";
  resultBox.className = "result " + (decision.isAvailable ? "ok" : "no");
  resultHeadline.textContent = decision.isAvailable ? "Available" : "Unavailable";
  reasonCode.textContent = "Reason code: " + decision.reasonCode;
  resultMessage.textContent = decision.message;
}

checkButton.addEventListener("click", function () {
  showDecision(decideAvailability(readRequest()));
});

roomName.textContent = ROOM.name;
bookingsRoomName.textContent = ROOM.name;
renderBookings();
