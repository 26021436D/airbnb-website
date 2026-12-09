import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import NavBar from "./NavBar";

const meta: Meta<typeof NavBar> = {
  title: "Components/NavBar",
  component: NavBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "photo",
      values: [
        { name: "photo", value: "url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1440) center/cover" },
        { name: "white", value: "#FFFFFF" },
        { name: "gray", value: "#F7F7F7" },
      ],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NavBar>;

export const Default: Story = {
  args: {
    variant: "main",
    onSearch: fn(),
    onFieldClick: fn(),
    onHostClick: fn(),
    onMenuClick: fn(),
    onProfileClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navbar");
    await expect(root).toBeInTheDocument();
    await expect(canvas.getByText("Anywhere")).toBeInTheDocument();
    await expect(canvas.getByText("Any week")).toBeInTheDocument();
    await expect(canvas.getByText("Add guests")).toBeInTheDocument();

    const searchBtn = canvas.getByTestId("ds-navbar-search-btn");
    await searchBtn.click();
    await expect(args.onSearch).toHaveBeenCalled();

    const hostBtn = within(root).getByRole("button", { name: "Become a Host" });
    await hostBtn.click();
    await expect(args.onHostClick).toHaveBeenCalled();

    const menuBtn = canvas.getByTestId("ds-navbar-menu");
    await menuBtn.click();
    await expect(args.onMenuClick).toHaveBeenCalled();

    const profileBtn = canvas.getByTestId("ds-navbar-profile");
    await profileBtn.click();
    await expect(args.onProfileClick).toHaveBeenCalled();
  },
};

export const Stays: Story = {
  args: {
    variant: "stays",
    onSearch: fn(),
    onFieldClick: fn(),
  },
  parameters: {
    backgrounds: { default: "white" },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navbar");
    await expect(root).toBeInTheDocument();
    await expect(canvas.getByText("Anywhere")).toBeInTheDocument();
    await expect(canvas.getByText("Any week")).toBeInTheDocument();
    await expect(canvas.getByText("Add guests")).toBeInTheDocument();

    const searchBtn = canvas.getByTestId("ds-navbar-search-btn");
    await searchBtn.click();
    await expect(args.onSearch).toHaveBeenCalled();

    await canvas.getByText("Anywhere").click();
    await expect(args.onFieldClick).toHaveBeenCalledWith("where");
  },
};

export const Expanded: Story = {
  args: {
    variant: "expanded",
    onSearch: fn(),
    onFieldClick: fn(),
  },
  parameters: {
    backgrounds: { default: "white" },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-navbar");
    await expect(root).toBeInTheDocument();
    await expect(canvas.getByText("Where")).toBeInTheDocument();
    await expect(canvas.getByText("Check-in")).toBeInTheDocument();
    await expect(canvas.getByText("Check-out")).toBeInTheDocument();
    await expect(canvas.getByText("Who")).toBeInTheDocument();

    const searchBtn = canvas.getByTestId("ds-navbar-search-btn");
    await searchBtn.click();
    await expect(args.onSearch).toHaveBeenCalled();

    await canvas.getByText("Where").click();
    await expect(args.onFieldClick).toHaveBeenCalledWith("where");

    await canvas.getByText("Check-in").click();
    await expect(args.onFieldClick).toHaveBeenCalledWith("checkin");

    await canvas.getByText("Who").click();
    await expect(args.onFieldClick).toHaveBeenCalledWith("guests");
  },
};
