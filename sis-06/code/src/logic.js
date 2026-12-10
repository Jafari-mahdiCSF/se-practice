export function evaluateSeatRequest({ capacity, registered, requested }) {
  const remaining = capacity - registered;

  if (requested <= remaining) {
    const remainingAfter = remaining - requested;
    return {
      status: "ACCEPTED",
      remainingAfter,
      message: `Accepted: ${requested} seats. Remaining after request: ${remainingAfter}.`
    };
  }

  return {
    status: "REJECTED",
    remaining,
    message: `Rejected: only ${remaining} seats remain.`
  };
}
