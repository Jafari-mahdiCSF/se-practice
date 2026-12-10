export function evaluateSeatRequest({ capacity, registered, requested }) {
  const remaining = capacity - registered;

  if (requested <= remaining) {
    const remainingAfter = remaining - requested;
    const seatLabel = requested === 1 ? "seat" : "seats";
    return {
      status: "ACCEPTED",
      remainingAfter,
      message: `Accepted: ${requested} ${seatLabel}. Remaining after request: ${remainingAfter}.`
    };
  }

  return {
    status: "REJECTED",
    remaining,
    message: `Rejected: only ${remaining} seats remain.`
  };
}
