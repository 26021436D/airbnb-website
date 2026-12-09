import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { Callouts } from "./Callouts";

const FIGMA_URL =
  "https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=235-2642";

const meta = {
  title: "Components/Callouts",
  component: Callouts,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A callout highlights or emphasizes specific information, such as a warning, message, or important feature." } },
  },
  argTypes: {
    calloutType: {
      control: "select",
      options: ["propertyHighlight", "cancelation"],
    },
    iconType: {
      control: "select",
      options: ["diamond", "tags", "clock"],
    },
  },
} satisfies Meta<typeof Callouts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PropertyHighlight: Story = {
  args: {
    calloutType: "propertyHighlight",
    iconType: "diamond",
    message: (
      <>
        <strong>This is a rare find.</strong> Hope's place on Airbnb is usually fully booked.
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callouts")).toBeInTheDocument();
  },
};

export const PropertyHighlightTags: Story = {
  args: {
    calloutType: "propertyHighlight",
    iconType: "tags",
    message: (
      <>
        <strong>Free cancellation</strong> before your trip.
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callouts")).toBeInTheDocument();
  },
};

export const PropertyHighlightClock: Story = {
  args: {
    calloutType: "propertyHighlight",
    iconType: "clock",
    message: (
      <>
        <strong>Instant Book</strong> available for this property.
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callouts")).toBeInTheDocument();
  },
};

export const Cancelation: Story = {
  args: {
    calloutType: "cancelation",
    title: "Your Reservation",
    status: "CANCELED",
    statusLabel: "tiny house, tiny farm",
    reservationCode: "Reservation code: XMPQKAPZ6D",
    showPreview: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callouts")).toBeInTheDocument();
  },
};

export const CancelationPreview: Story = {
  args: {
    calloutType: "cancelation",
    title: "Your Reservation",
    status: "CANCELED",
    statusLabel: "tiny house, tiny farm",
    reservationCode: "Reservation code: XMPQKAPZ6D",
    showPreview: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callouts")).toBeInTheDocument();
  },
};

export { Callouts } from "./Callouts";
export type { CalloutsProps } from "./Callouts";
