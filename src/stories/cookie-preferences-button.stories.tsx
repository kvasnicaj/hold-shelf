import { CookiePreferencesButton } from "#/components/privacy/cookie-preferences-button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Cookie preferences",
	component: CookiePreferencesButton,
	tags: ["!autodocs"],
});

export const Default = meta.story();
