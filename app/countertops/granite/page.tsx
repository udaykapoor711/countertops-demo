import type { Metadata } from "next";
import MaterialPage, { materialMetadata } from "../../_components/MaterialPage";

export const metadata: Metadata = materialMetadata("granite");

export default function Page() {
  return <MaterialPage slug="granite" />;
}
