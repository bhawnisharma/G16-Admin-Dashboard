import { validateUser, validateEvent } from "../utils/validate.js";

test("rejects a bad email", () => {
  const errors = validateUser({ firstName: "Asha", lastName: "Rao", email: "abc", age: 20 });
  expect(errors.email).toBe("Enter a valid email");
});

test("accepts a complete user", () => {
  const errors = validateUser({ firstName: "Asha", lastName: "Rao", email: "asha@mail.com", age: 20 });
  expect(errors).toEqual({});
});

test("event needs a title, date, venue and seats", () => {
  const errors = validateEvent({ title: "", date: "", venue: "", seats: 0 });
  expect(Object.keys(errors)).toHaveLength(4);
});

import { validateLogin, validateSignup } from "../utils/validate.js";

test("login needs a valid email and a password", () => {
  const errors = validateLogin({ email: "abc", password: "" });
  expect(errors.email).toBe("Enter a valid email");
  expect(errors.password).toBe("Enter your password");
});

test("signup passwords must match", () => {
  const errors = validateSignup({ name: "Asha", email: "a@b.com", password: "secret1", confirm: "secret2" });
  expect(errors.confirm).toBe("Passwords do not match");
});
