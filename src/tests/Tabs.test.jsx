import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Tabs from "../components/Tabs.jsx";

test("calls onChange with the clicked tab id", async () => {
  const onChange = vi.fn();
  const tabs = [
    { id: "a", label: "Alpha" },
    { id: "b", label: "Beta", count: 3 },
  ];
  render(<Tabs tabs={tabs} active="a" onChange={onChange} />);

  await userEvent.click(screen.getByText("Beta"));

  expect(onChange).toHaveBeenCalledWith("b");
});
