import { fn } from "storybook/test";
import { PageSearchField } from "#/components/layout/page-search-field";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Layout/Search field",
	component: PageSearchField,
	args: {
		value: "",
		placeholder: "Search your library…",
		ariaLabel: "Search your library",
		onSearch: fn(),
	},
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<PageSearchField
				{...args}
				onSearch={(value) => {
					args.onSearch(value);
					updateArgs({ value });
				}}
			/>
		);
	},
	decorators: [
		(Story) => (
			<div className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Empty = meta.story();
export const Filled = meta.story({ args: { value: "reading" } });
export const Debounced = meta.story({ args: { debounceMs: 250 } });
