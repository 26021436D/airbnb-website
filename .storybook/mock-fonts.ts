// Mock fonts module for Storybook - doesn't load actual font files
export interface FontFile {
  file: string;
  family: string;
  weight: number | string;
  style: "normal" | "italic";
  variable: boolean;
  url: string;
}

export type FontStatus = "loading" | "loaded" | "error";

export const fontFiles: FontFile[] = [];

export function parseFontFile(file: string): Omit<FontFile, "url"> | null {
  return null;
}

export const fontKey = (family: string) => family.toLowerCase().replace(/[^a-z0-9]/g, "");
export const hasFontFile = (family: string) => false;

export async function registerFonts({ preload = true }: { preload?: boolean } = {}): Promise<void> {
  // No-op in Storybook
}

export async function fontStatus(file: string): Promise<FontStatus> {
  return "error";
}
