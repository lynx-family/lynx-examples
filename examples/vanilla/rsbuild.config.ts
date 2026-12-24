import path from "node:path";
import { fileURLToPath } from "node:url";

import { pluginLynxConfig } from "@lynx-js/config-rsbuild-plugin";
import { compileLynxXMLPage } from "@lynx-js/lynx-xml/transform";
import { pluginQRCode } from "@lynx-js/qrcode-rsbuild-plugin";
import { pluginLynx } from "@lynx-js/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginTypeCheck } from "@rsbuild/plugin-type-check";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  environments: {
    lynx: {},
  },
  source: {
    include: [/[\\/]node_modules[\\/]@lynx-js[\\/]lynx-runtime[\\/]/],
    entry: {
      counter: path.join(projectRoot, "src/counter/index.ts"),
      "event-card": path.join(projectRoot, "src/event-card/index.ts"),
      "product-card": path.join(projectRoot, "src/product-card/index.ts"),
      todolist: path.join(projectRoot, "src/todolist/index.ts"),
      "weather-card": path.join(projectRoot, "src/weather-card/index.ts"),
    },
  },
  output: {
    copy: [
      {
        from: "lynxml/counter.lynxml",
        to: "counter.lynxml",
      },
      {
        from: "lynxml/counter.lynxml",
        to: "counter.compat.lynxml",
        transform(input: Buffer) {
          const result = compileLynxXMLPage(input.toString("utf8"));
          if (!result.success) throw new Error(result.message);
          return result.xml;
        },
      },
    ],
    distPath: {
      root: path.join(projectRoot, "dist"),
    },
  },
  performance: {
    chunkSplit: {
      strategy: "all-in-one",
    },
  },
  plugins: [
    pluginLynx({
      output: {
        filename: {
          bundle: "[name].bundle",
        },
      },
    }),
    pluginLynxConfig({
      enableEventHandleRefactor: true,
    }),
    pluginQRCode({
      schema(url) {
        return `${url}?fullscreen=true`;
      },
    }),
    pluginTypeCheck(),
  ],
});
