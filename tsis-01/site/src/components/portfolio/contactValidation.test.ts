import { createMailtoHref, validateContact, type ContactValues } from "./contactValidation";

const validValues: ContactValues = {
  name: "Mahdi",
  email: "mahdi@example.com",
  message: "Hello",
};

describe("contact form validation", () => {
  it("accepts valid Unicode contact details", () => {
    expect(validateContact({ ...validValues, name: "Махди Жафари", message: "Сәлем!" })).toEqual(
      {},
    );
  });

  it("rejects an empty name", () => {
    expect(validateContact({ ...validValues, name: "" }).name).toBe("nameRequired");
  });

  it("rejects a whitespace-only name", () => {
    expect(validateContact({ ...validValues, name: " \t " }).name).toBe("nameRequired");
  });

  it("rejects a name at the 100-character limit", () => {
    expect(validateContact({ ...validValues, name: "n".repeat(100) }).name).toBe("nameTooLong");
  });

  it("accepts a name below the 100-character limit", () => {
    expect(validateContact({ ...validValues, name: "n".repeat(99) })).toEqual({});
  });

  it("rejects malformed email addresses", () => {
    expect(validateContact({ ...validValues, email: "not-an-email" }).email).toBe("emailInvalid");
  });

  it("rejects email addresses longer than 254 characters", () => {
    const email = `${"a".repeat(243)}@example.com`;
    expect(email.length).toBe(255);
    expect(validateContact({ ...validValues, email }).email).toBe("emailInvalid");
  });

  it("rejects an empty message", () => {
    expect(validateContact({ ...validValues, message: "" }).message).toBe("messageRequired");
  });

  it("rejects a whitespace-only message", () => {
    expect(validateContact({ ...validValues, message: " \n " }).message).toBe("messageRequired");
  });

  it("rejects a message at the 2,000-character limit", () => {
    expect(validateContact({ ...validValues, message: "m".repeat(2000) }).message).toBe(
      "messageTooLong",
    );
  });

  it("accepts a message below the 2,000-character limit", () => {
    expect(validateContact({ ...validValues, message: "m".repeat(1999) })).toEqual({});
  });

  it("does not mutate submitted values", () => {
    const values = { name: " Mahdi ", email: " mahdi@example.com ", message: " Hello " };
    const original = { ...values };

    validateContact(values);

    expect(values).toEqual(original);
  });

  it("encodes Unicode and reserved characters in the mailto output", () => {
    const href = createMailtoHref("owner@example.com", {
      name: "Mahdi & Co",
      email: "visitor@example.com",
      message: "Сәлем? #1",
    });

    expect(href).toContain("mailto:owner@example.com?");
    expect(href).toContain("subject=Portfolio%20message%20from%20Mahdi%20%26%20Co");
    expect(href).toContain("body=%D0%A1%D3%99%D0%BB%D0%B5%D0%BC%3F%20%231");
    expect(href).toContain("Reply%20to%3A%20visitor%40example.com");
  });
});
