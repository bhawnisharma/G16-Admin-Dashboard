import { renderHook, act } from "@testing-library/react";
import useDebounce from "../hooks/useDebounce.js";

test("waits before updating the value", () => {
  vi.useFakeTimers();
  const { result, rerender } = renderHook(({ value }) => useDebounce(value, 400), {
    initialProps: { value: "a" },
  });

  rerender({ value: "ab" });
  expect(result.current).toBe("a");

  act(() => {
    vi.advanceTimersByTime(400);
  });
  expect(result.current).toBe("ab");
  vi.useRealTimers();
});
