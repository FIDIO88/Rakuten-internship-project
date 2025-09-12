import type { Preview } from "@storybook/nextjs-vite";
import "../src/styles/globals.css";
import { withThemeByClassName } from "@storybook/addon-themes";
import { addons } from "storybook/manager-api";
import { themes } from "storybook/theming";
import { DocsContainer } from "@storybook/addon-docs/blocks";
import "./storybook-styles.css"; // Storybook 専用 CSS
import React from "react";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "../src/styles/chakra-theme";
import { AuthProvider } from "../src/providers/AuthProvider";

const PreviewContainer = ({ children, context, ...props }) => {
  // theme className は withThemeByClassName decorator が body に付与
  return (
    <DocsContainer context={context} {...props}>
      <div>{children}</div>
    </DocsContainer>
  );
};
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: themes.dark,
      container: PreviewContainer,
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
};

export default preview;

export const decorators = [
  withThemeByClassName({
    themes: {
      light: "light",
      dark: "dark",
    },
    defaultTheme: "dark",
  }),
  (Story, context) => {
    // ensure html/body に選択テーマクラス付与 (Docs iframe 内で必要になる場合がある)
    const theme = context.globals.theme || "dark";
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
      document.body.classList.remove("light", "dark");
      document.body.classList.add(theme);
    }
    return (
      <ChakraProvider value={system}>
        <AuthProvider>
          <Story />
        </AuthProvider>
      </ChakraProvider>
    );
  },
];

addons.setConfig({
  theme: themes.dark,
});
