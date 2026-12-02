import type { Metadata } from "next";
import "../../globals.css";
import RootShell from "@/components/main/RootShell";
import { buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata("es");

export default function SpanishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell locale="es">{children}</RootShell>;
}
