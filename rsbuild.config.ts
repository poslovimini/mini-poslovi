import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/rspack";

export default defineConfig({
  plugins: [pluginReact()],
  resolve: {
    alias: {
      "@/*": "./src/*",
    },
  },
  tools: {
    rspack: (config, { isDev }) => {
      // Disable code splitting on both envs
      config.optimization = {
        ...config.optimization,
        splitChunks: false,
      };
      config.plugins = [
        ...config.plugins,
        tanstackRouter({
          target: "react",
          autoCodeSplitting: true,
          routesDirectory: "./src/routes",
          generatedRouteTree: "./src/routeTree.gen.ts",
          routeFileIgnorePrefix: "-",
          quoteStyle: "double",
        }),
      ];
    },
  },
});
