import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Basic } from "@/stories/number-input.stories";

describe("<NumberInput />", () => {
  it("should set the value to null when the input is cleared", async () => {
    const screen = render(<Basic />);
    const input = screen.getByLabelText("Price");
    await expect.element(input).toHaveValue(1.99);

    await userEvent.clear(input);
    await userEvent.click(document.body);

    await expect.element(screen.getByText('"price": null')).toBeInTheDocument();
    await expect.element(input).toHaveValue(null);
  });

  it("should set the parsed number when the user types", async () => {
    const screen = render(<Basic />);
    const input = screen.getByLabelText("Price");

    await userEvent.clear(input);
    await userEvent.type(input, "12.5");

    await expect.element(screen.getByText('"price": 12.5')).toBeInTheDocument();
  });
});
