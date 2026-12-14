import { LoginPage } from "#/components/auth/login-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Sign in",
	component: LoginPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
