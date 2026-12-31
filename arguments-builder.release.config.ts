import metadata from "./template/boxjs.panel.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { moduleArgs } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		surge: {
			path: "./dist/DualSubs.Netflix.sgmodule",
			transformEgern: {
				path: "./dist/DualSubs.Netflix.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.Netflix.lpx"
		},
		customItems: [
			{
				path: "./dist/DualSubs.Netflix.snippet",
				template: "./template/quantumultx.handlebars"
			},
			{
				path: "./dist/DualSubs.Netflix.stoverride",
				template: "./template/stash.handlebars"
			},
			{
				path: "./dist/DualSubs.Netflix.srmodule",
				template: "./template/shadowrocket.handlebars"
			}
		],
		boxjs: {
			path: "./dist/boxjs.settings.json",
			scope: "@DualSubs.Netflix.Settings"
		},
		preferencePanes: [{ path: "./dist/DualSubs.Netflix.PreferencePanes.json", scope: "@DualSubs.Netflix.Settings", app: metadata }],
	},
	args: moduleArgs,
});
