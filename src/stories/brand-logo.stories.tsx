import { BrandLogo } from "#/components/brand/brand-logo";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Brand/Logo",
	component: BrandLogo,
	argTypes: {
		variant: {
			control: "select",
			options: ["horizontal", "stacked", "symbol", "wordmark"],
		},
	},
});

export const Horizontal = meta.story();
export const Stacked = meta.story({ args: { variant: "stacked" } });
export const SymbolMark = meta.story({ args: { variant: "symbol" } });
export const CompactSymbol = meta.story({
	args: { variant: "symbol", compact: true },
});
export const Wordmark = meta.story({ args: { variant: "wordmark" } });
