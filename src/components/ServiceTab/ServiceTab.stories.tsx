import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { ServiceTab } from "./ServiceTab";

const FIGMA_URL =
  "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=418-3150";

const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A tab button with icon and label for service category filtering. Hover to see hover state, click to select, click outside to deselect." } },
  },
  argTypes: {
    iconType: {
      control: "select",
      options: ["all", "homes", "hotels", "experiences", "services"],
    },
  },
} satisfies Meta<typeof ServiceTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  args: {
    iconType: "all",
    label: "All",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-tab")).toBeInTheDocument();
    await canvas.getByTestId("ds-service-tab").click();
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Homes: Story = {
  args: {
    iconType: "homes",
    label: "Homes",
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-tab")).toBeInTheDocument();
  },
};

export const Hotels: Story = {
  args: {
    iconType: "hotels",
    label: "Hotels",
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-tab")).toBeInTheDocument();
  },
};

export const Experiences: Story = {
  args: {
    iconType: "experiences",
    label: "Experiences",
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-tab")).toBeInTheDocument();
  },
};

export const Services: Story = {
  args: {
    iconType: "services",
    label: "Services",
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-service-tab")).toBeInTheDocument();
  },
};

export type { ServiceTabProps } from "./ServiceTab";
