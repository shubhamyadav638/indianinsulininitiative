import type { Meta, StoryObj } from "@storybook/react";
import Logo from "../../components/atoms/Logo";

const meta: Meta<typeof Logo> = {
  title: "Atoms/Logo",
  component: Logo,
};

export default meta;

export const Default: StoryObj<typeof Logo> = {
  args: {
    src: "/logo.png",
  },
};
