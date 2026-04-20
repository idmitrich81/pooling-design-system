import type { Preview } from "@storybook/react";
import "../src/styles/tokens.css";
import "../src/styles/system.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true }
  }
};

export default preview;
