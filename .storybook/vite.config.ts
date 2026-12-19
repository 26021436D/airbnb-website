import { defineConfig } from "vite";
import path from "path";

// 웹 앱의 페이지 연결 검사를 Storybook 빌드에 적용하지 않는다.
export default defineConfig({
  resolve: {
    alias: {
      // Use mock fonts module in Storybook to avoid loading 21MB font file
      "../src/assets/fonts": path.resolve(__dirname, "./mock-fonts.ts"),
      "../../assets/fonts": path.resolve(__dirname, "./mock-fonts.ts"),
    },
  },
});
