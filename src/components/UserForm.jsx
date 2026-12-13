// Owner: Priyanshi - add/edit form

import { useState } from "react";
import { validateUser } from "../utils/validate.js";

const emptyForm = { firstName: "", lastName: "", email: "", age: "", gender: "female" };

export default function UserForm({ initialUser, onCancel, onSave }) {
  const [form, setForm] = useState(initialUser ? { ...initialUser } : emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const found = validateUser(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({ ...form, age: Number(form.age) });
  }

  return (
    <div className="modal-overlay">
      <form className="modal" onSubmit={handleSubmit} noValidate>
        <h3>{initialUser ? "Edit user" : "Add user"}</h3>

        <label>
          First name
          <input value={form.firstName} onChange={(e) => handleChange("firstName", e.target.value)} />
          {errors.firstName && <span className="field-error">{errors.firstName}</span>}
        </label>

        <label>
          Last name
          <input value={form.lastName} onChange={(e) => handleChange("lastName", e.target.value)} />
          {errors.lastName && <span className="field-error">{errors.lastName}</span>}
        </label>

        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>

        <label>
          Age
          <input type="number" value={form.age} onChange={(e) => handleChange("age", e.target.value)} />
          {errors.age && <span className="field-error">{errors.age}</span>}
        </label>

        <label>
          Gender
          <select value={form.gender} onChange={(e) => handleChange("gender", e.target.value)}>
            <option value="female">female</option>
            <option value="male">male</option>
          </select>
        </label>

        <div className="modal__actions">
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
