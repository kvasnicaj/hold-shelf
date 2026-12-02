import { SettingsPage } from "#/components/settings/settings-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Settings",
	component: SettingsPage,
	parameters: { layout: "fullscreen", routePath: "/app/settings" },
	tags: ["!autodocs"],
	decorators: [
		(Story) => (
			<div className="mx-auto w-full max-w-6xl p-4 sm:p-8">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
