import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ButtonIcon } from "./ButtonIcon";

const meta: Meta<typeof ButtonIcon> = {
  title: "Components/ButtonIcon",
  component: ButtonIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["profile", "menu", "search", "redirect", "previous", "next", "language", "share"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ButtonIcon>;

export const Profile: Story = {
  args: { type: "profile" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-button-icon")).toBeInTheDocument();
  },
};

export const Menu: Story = { args: { type: "menu" } };
export const Search: Story = { args: { type: "search" } };
export const Redirect: Story = { args: { type: "redirect" } };
export const Previous: Story = { args: { type: "previous" } };
export const Next: Story = { args: { type: "next" } };
export const Language: Story = { args: { type: "language" } };
export const Share: Story = { args: { type: "share" } };
