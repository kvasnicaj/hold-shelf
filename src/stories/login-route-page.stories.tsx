import { LoginRoutePage } from "#/components/auth/login-route-page";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Pages/Sign in route",
	component: LoginRoutePage,
	parameters: { layout: "fullscreen", routePath: "/login" },
	tags: ["!autodocs"],
});

export const Default = meta.story();
export const Phone = meta.story({
	globals: { viewport: { value: "phone", isRotated: false } },
});
