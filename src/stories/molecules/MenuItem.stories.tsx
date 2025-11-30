import type { Meta, StoryObj } from "@storybook/react";
import MenuItem from "../../components/molecules/MenuItem";

const meta: Meta<typeof MenuItem> = {
  title: "Molecules/MenuItem",
  component: MenuItem,
};
export default meta;

type Story = StoryObj<typeof MenuItem>;

export const WithSubmenu: Story = {
  args: {
    label: "Services",
    submenu: [
      { label: "Consulting", href: "/consulting" },
      { label: "Development", href: "/development" },
    ],
  },
};
