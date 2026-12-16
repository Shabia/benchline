import { redirect } from "next/navigation";

/** The instrument list is the home page (information-architecture.md). */
export default function Home() {
  redirect("/instruments");
}
