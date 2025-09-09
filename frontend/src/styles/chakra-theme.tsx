// theme.ts (Chakra v3 / Theme 部分のみ)
// Tailwind (@theme) の CSS 変数をそのまま参照します
import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        white: { value: "var(--color-white)" },
        black: { value: "var(--color-black)" },

        gray: {
          50: { value: "var(--color-gray-50)" },
          100: { value: "var(--color-gray-100)" },
          200: { value: "var(--color-gray-200)" },
          300: { value: "var(--color-gray-300)" },
          400: { value: "var(--color-gray-400)" },
          500: { value: "var(--color-gray-500)" },
          600: { value: "var(--color-gray-600)" },
          700: { value: "var(--color-gray-700)" },
          800: { value: "var(--color-gray-800)" },
          900: { value: "var(--color-gray-900)" },
          950: { value: "var(--color-gray-950)" },
        },

        primary: {
          50: { value: "var(--color-primary-50)" },
          100: { value: "var(--color-primary-100)" },
          200: { value: "var(--color-primary-200)" },
          300: { value: "var(--color-primary-300)" },
          400: { value: "var(--color-primary-400)" },
          500: { value: "var(--color-primary-500)" },
          600: { value: "var(--color-primary-600)" },
          700: { value: "var(--color-primary-700)" },
          800: { value: "var(--color-primary-800)" },
          900: { value: "var(--color-primary-900)" },
          950: { value: "var(--color-primary-950)" },
        },

        red: {
          50: { value: "var(--color-red-50)" },
          100: { value: "var(--color-red-100)" },
          200: { value: "var(--color-red-200)" },
          300: { value: "var(--color-red-300)" },
          400: { value: "var(--color-red-400)" },
          500: { value: "var(--color-red-500)" },
          600: { value: "var(--color-red-600)" },
          700: { value: "var(--color-red-700)" },
          800: { value: "var(--color-red-800)" },
          900: { value: "var(--color-red-900)" },
          950: { value: "var(--color-red-950)" },
        },

        yellow: {
          50: { value: "var(--color-yellow-50)" },
          100: { value: "var(--color-yellow-100)" },
          200: { value: "var(--color-yellow-200)" },
          300: { value: "var(--color-yellow-300)" },
          400: { value: "var(--color-yellow-400)" },
          500: { value: "var(--color-yellow-500)" },
          600: { value: "var(--color-yellow-600)" },
          700: { value: "var(--color-yellow-700)" },
          800: { value: "var(--color-yellow-800)" },
          900: { value: "var(--color-yellow-900)" },
          950: { value: "var(--color-yellow-950)" },
        },

        green: {
          50: { value: "var(--color-green-50)" },
          100: { value: "var(--color-green-100)" },
          200: { value: "var(--color-green-200)" },
          300: { value: "var(--color-green-300)" },
          400: { value: "var(--color-green-400)" },
          500: { value: "var(--color-green-500)" },
          600: { value: "var(--color-green-600)" },
          700: { value: "var(--color-green-700)" },
          800: { value: "var(--color-green-800)" },
          900: { value: "var(--color-green-900)" },
          950: { value: "var(--color-green-950)" },
        },

        blue: {
          50: { value: "var(--color-blue-50)" },
          100: { value: "var(--color-blue-100)" },
          200: { value: "var(--color-blue-200)" },
          300: { value: "var(--color-blue-300)" },
          400: { value: "var(--color-blue-400)" },
          500: { value: "var(--color-blue-500)" },
          600: { value: "var(--color-blue-600)" },
          700: { value: "var(--color-blue-700)" },
          800: { value: "var(--color-blue-800)" },
          900: { value: "var(--color-blue-900)" },
          950: { value: "var(--color-blue-950)" },
        },

        // ステータス系（必要階調のみ）
        success: {
          300: { value: "var(--color-success-300)" },
          500: { value: "var(--color-success)" },
          700: { value: "var(--color-success-700)" },
        },
        warning: {
          300: { value: "var(--color-warning-300)" },
          500: { value: "var(--color-warning)" },
          700: { value: "var(--color-warning-700)" },
        },
        danger: {
          300: { value: "var(--color-danger-300)" },
          500: { value: "var(--color-danger)" },
          700: { value: "var(--color-danger-700)" },
        },
        info: {
          300: { value: "var(--color-info-300)" },
          500: { value: "var(--color-info)" },
          700: { value: "var(--color-info-700)" },
        },

        // ブランド色（例：楽天レッド）
        rakuten: {
          500: { value: "rgb(var(--rakuten-red))" },
        },
      },
    },

    // colorPalette（v3）で使う意味色を定義
    semanticTokens: {
      colors: {
        primary: {
          solid: { value: "{colors.primary.500}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.primary.700}" },
          muted: { value: "{colors.primary.100}" },
          subtle: { value: "{colors.primary.200}" },
          emphasized: { value: "{colors.primary.300}" },
          focusRing: { value: "{colors.primary.500}" },
        },
        red: {
          solid: { value: "{colors.red.500}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.red.700}" },
          muted: { value: "{colors.red.100}" },
          subtle: { value: "{colors.red.200}" },
          emphasized: { value: "{colors.red.300}" },
          focusRing: { value: "{colors.red.500}" },
        },
        yellow: {
          solid: { value: "{colors.yellow.500}" },
          contrast: { value: "{colors.black}" },
          fg: { value: "{colors.yellow.700}" },
          muted: { value: "{colors.yellow.100}" },
          subtle: { value: "{colors.yellow.200}" },
          emphasized: { value: "{colors.yellow.300}" },
          focusRing: { value: "{colors.yellow.500}" },
        },
        green: {
          solid: { value: "{colors.green.500}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.green.700}" },
          muted: { value: "{colors.green.100}" },
          subtle: { value: "{colors.green.200}" },
          emphasized: { value: "{colors.green.300}" },
          focusRing: { value: "{colors.green.500}" },
        },
        blue: {
          solid: { value: "{colors.blue.500}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.blue.700}" },
          muted: { value: "{colors.blue.100}" },
          subtle: { value: "{colors.blue.200}" },
          emphasized: { value: "{colors.blue.300}" },
          focusRing: { value: "{colors.blue.500}" },
        },

        // ステータス色（colorPaletteとしても使いたい場合）
        success: {
          solid: { value: "{colors.success.500}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.success.700}" },
          muted: { value: "{colors.success.300}" },
          subtle: { value: "{colors.success.300}" },
          emphasized: { value: "{colors.success.500}" },
          focusRing: { value: "{colors.success.500}" },
        },
        warning: {
          solid: { value: "{colors.warning.500}" },
          contrast: { value: "{colors.black}" },
          fg: { value: "{colors.warning.700}" },
          muted: { value: "{colors.warning.300}" },
          subtle: { value: "{colors.warning.300}" },
          emphasized: { value: "{colors.warning.500}" },
          focusRing: { value: "{colors.warning.500}" },
        },
        danger: {
          solid: { value: "{colors.danger.500}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.danger.700}" },
          muted: { value: "{colors.danger.300}" },
          subtle: { value: "{colors.danger.300}" },
          emphasized: { value: "{colors.danger.500}" },
          focusRing: { value: "{colors.danger.500}" },
        },
        info: {
          solid: { value: "{colors.info.500}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.info.700}" },
          muted: { value: "{colors.info.300}" },
          subtle: { value: "{colors.info.300}" },
          emphasized: { value: "{colors.info.500}" },
          focusRing: { value: "{colors.info.500}" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
