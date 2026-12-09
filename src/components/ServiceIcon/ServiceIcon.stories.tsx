import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ServiceIcon } from "./ServiceIcon";

const meta: Meta<typeof ServiceIcon> = {
  title: "Components/ServiceIcon",
  component: ServiceIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["all", "homes", "hotels", "experiences", "services"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ServiceIcon>;

export const All: Story = {
  args: { type: "all" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-icon")).toBeInTheDocument();
  },
};

export const Homes: Story = { args: { type: "homes" } };
export const Hotels: Story = { args: { type: "hotels" } };
export const Experiences: Story = { args: { type: "experiences" } };
export const Services: Story = { args: { type: "services" } };
