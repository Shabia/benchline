import type { Metadata } from "next";
import { exampleTooFewResults } from "@/mocks/results";
import { BiologicalAgeView } from "../BiologicalAgeView";

export const metadata: Metadata = { title: "Biological age, example with not enough data" };

/** Demo only: the same page with fewer results, so the "Not enough data" state can be reviewed. */
export default function NotEnoughDataExample() {
  return <BiologicalAgeView measurements={exampleTooFewResults} isExample />;
}
