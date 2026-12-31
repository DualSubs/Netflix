import metadata from "./template/boxjs.panel.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { moduleArgs } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		dts: { isExported: true, path: "./src/types.d.ts" },
		preferencePanes: [{ path: "./dist/DualSubs.Netflix.PreferencePanes.json", scope: "@DualSubs.Netflix.Settings", app: metadata }],
		surge: {
			path: "./dist/DualSubs.Netflix.dev.sgmodule",
			template: "./template/surge.dev.handlebars",
			transformEgern: {
				path: "./dist/DualSubs.Netflix.dev.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.Netflix.dev.lpx",
			template: "./template/loon.dev.handlebars"
		},
		customItems: [
			{
				path: "./dist/DualSubs.Netflix.dev.snippet",
				template: "./template/quantumultx.dev.handlebars"
			},
			{
				path: "./dist/DualSubs.Netflix.dev.stoverride",
				template: "./template/stash.dev.handlebars"
			},
			{
				path: "./dist/DualSubs.Netflix.dev.srmodule",
				template: "./template/shadowrocket.dev.handlebars"
			}
		],
	},
	args: moduleArgs,
});
