import type { Metadata } from "next";
import MaterialPage, { materialMetadata } from "../../_components/MaterialPage";

export const metadata: Metadata = materialMetadata("quartzite");

export default function Page() {
  return <MaterialPage slug="quartzite" />;
}
