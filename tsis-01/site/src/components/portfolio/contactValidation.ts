export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactErrorCode =
  "nameRequired" | "nameTooLong" | "emailInvalid" | "messageRequired" | "messageTooLong";
export type ContactErrors = Partial<Record<keyof ContactValues, ContactErrorCode>>;

export function createMailtoHref(recipient: string, values: ContactValues): string {
  const subject = `Portfolio message from ${values.name.trim()}`;
  const body = `${values.message.trim()}\n\nReply to: ${values.email.trim()}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = "nameRequired";
  else if (name.length >= 100) errors.name = "nameTooLong";

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) {
    errors.email = "emailInvalid";
  }

  if (!message) errors.message = "messageRequired";
  else if (message.length >= 2000) errors.message = "messageTooLong";

  return errors;
}
