import type { Metadata } from "next";
import BioPage from "@/components/BioPage";
import { getMember } from "@/data/members";

export const metadata: Metadata = {
  title: "Fanoos Ensemble - Elham Fanoos",
  description: "Fanoos Ensemble - Elham Fanoos",
};

export default function Page() {
  return <BioPage member={getMember("elham")} />;
}
