// Bug: await-interactions rule does not fire when importing from "storybook/test"
import { expect, userEvent, fn } from "storybook/test";

export const NewImportPath = {
  play: async () => {
    // These should be flagged but are NOT when using "storybook/test"
    userEvent.click(document.body);
    expect(fn()).toHaveBeenCalled();
  },
};
