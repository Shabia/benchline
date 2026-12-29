import type { Metadata } from "next";
import { measurements } from "@/mocks/results";
import { BiologicalAgeView } from "./BiologicalAgeView";

export const metadata: Metadata = { title: "Biological age" };

export default function BiologicalAgePage() {
  return <BiologicalAgeView measurements={measurements} />;
}
