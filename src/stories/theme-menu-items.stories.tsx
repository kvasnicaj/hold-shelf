import { ThemeMenuItems } from "#/components/theme/theme-menu-items";
import { Button } from "#/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Theme/Menu items",
	component: ThemeMenuItems,
	render: () => (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="outline">Open account menu</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<ThemeMenuItems />
			</DropdownMenuContent>
		</DropdownMenu>
	),
});

export const Default = meta.story();
