import { redirect } from "next/navigation";

/** Until the Overview exists, the biomarker list is home (information-architecture.md). */
export default function Home() {
  redirect("/biomarkers");
}
