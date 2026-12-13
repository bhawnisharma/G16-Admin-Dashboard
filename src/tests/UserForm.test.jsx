import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UserForm from "../components/UserForm.jsx";

test("shows the email error when Save is clicked with a bad email", async () => {
  const onSave = vi.fn();
  render(<UserForm onCancel={() => {}} onSave={onSave} />);

  await userEvent.click(screen.getByText("Save"));

  expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
  expect(onSave).not.toHaveBeenCalled();
});
