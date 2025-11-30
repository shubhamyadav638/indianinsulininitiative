import type { Meta, StoryObj } from "@storybook/react";
import Submenu from "../../components/molecules/Submenu";

const meta: Meta<typeof Submenu> = {
  title: "Molecules/Submenu",
  component: Submenu,
};
export default meta;

type Story = StoryObj<typeof Submenu>;

export const Default: Story = {
  args: {
    visible: true,
    items: [
      { label: "Option A", href: "/a" },
      { label: "Option B", href: "/b" },
    ],
  },
};
