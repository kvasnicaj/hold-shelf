import { fileURLToPath } from "node:url";
import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
	stories: ["../src/**/*.stories.@(ts|tsx)"],
	addons: [
		"@storybook/addon-docs",
		"@storybook/addon-themes",
		"@storybook/addon-a11y",
		"@storybook/addon-vitest",
	],
	framework: {
		name: "@storybook/react-vite",
		options: {
			builder: {
				// Keep Cloudflare and TanStack Start out of the component preview.
				viteConfigPath: fileURLToPath(
					new URL("./vite.config.ts", import.meta.url),
				),
			},
		},
	},
	storySorts: [
		{
			order: [
				"Brand",
				"UI",
				"Layout",
				"Articles",
				"Reader",
				"Library",
				"Tags",
				"Home",
				"Search",
				"Save",
				"Settings",
				"Shortcuts",
				"Theme",
				"Public",
				"Documentation",
				"Pages",
			],
		},
	],
	staticDirs: ["../public"],
	core: { disableTelemetry: true },
});
