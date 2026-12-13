const emailPattern = /^\S+@\S+\.\S+$/;

export function validateUser(form) {
  const errors = {};
  if (!form.firstName?.trim()) errors.firstName = "Enter a first name";
  if (!form.lastName?.trim()) errors.lastName = "Enter a last name";
  if (!emailPattern.test(form.email || "")) errors.email = "Enter a valid email";
  const age = Number(form.age);
  if (!age || age < 16 || age > 60) errors.age = "Age must be between 16 and 60";
  return errors;
}

export function validateEvent(form) {
  const errors = {};
  if (!form.title?.trim()) errors.title = "Enter an event title";
  if (!form.date) errors.date = "Pick a date";
  if (!form.venue?.trim()) errors.venue = "Enter a venue";
  if (!Number(form.seats) || Number(form.seats) < 1) errors.seats = "Seats must be at least 1";
  return errors;
}

export function validateLogin(form) {
  const errors = {};
  if (!emailPattern.test(form.email || "")) errors.email = "Enter a valid email";
  if (!form.password) errors.password = "Enter your password";
  return errors;
}

export function validateSignup(form) {
  const errors = {};
  if (!form.name?.trim()) errors.name = "Enter your name";
  if (!emailPattern.test(form.email || "")) errors.email = "Enter a valid email";
  if (!form.password || form.password.length < 6) errors.password = "Use at least 6 characters";
  if (form.confirm !== form.password) errors.confirm = "Passwords do not match";
  return errors;
}
