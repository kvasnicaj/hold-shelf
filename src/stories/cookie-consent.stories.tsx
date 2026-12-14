import { CookieConsent } from "#/components/privacy/cookie-consent";
import { CookiePreferencesButton } from "#/components/privacy/cookie-preferences-button";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Cookie consent",
	component: CookieConsent,
	parameters: { layout: "padded" },
	tags: ["!autodocs"],
	render: () => (
		<>
			<CookieConsent />
			<p className="mb-4 text-sm">
				The consent dialog uses the same theme as the app.
			</p>
			<CookiePreferencesButton />
		</>
	),
});

export const Default = meta.story();
