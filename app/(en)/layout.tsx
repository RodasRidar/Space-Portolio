import type { Metadata } from "next";
import "../globals.css";
import RootShell from "@/components/main/RootShell";
import { buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata("en");

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell locale="en">{children}</RootShell>;
}
