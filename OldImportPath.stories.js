// Control: await-interactions rule DOES fire when importing from "@storybook/test"
import { expect, userEvent, fn } from "@storybook/test";

export const OldImportPath = {
  play: async () => {
    // These SHOULD be flagged (and are)
    userEvent.click(document.body);
    expect(fn()).toHaveBeenCalled();
  },
};
