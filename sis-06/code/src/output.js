export function renderResult(element, result) {
  element.dataset.status = result.status;
  element.textContent = result.message;
}
