import { validateSeatRequest } from "./validation.js";
import { evaluateSeatRequest } from "./logic.js";
import { renderResult } from "./output.js";

const form = document.querySelector("#request-form");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(form);
  const checked = validateSeatRequest({
    capacity: values.get("capacity"),
    registered: values.get("registered"),
    requested: values.get("requested")
  });

  renderResult(result, checked.ok ? evaluateSeatRequest(checked.value) : checked.result);
});
