import type { Metadata } from "next";
import BioPage from "@/components/BioPage";
import { getMember } from "@/data/members";

export const metadata: Metadata = {
  title: "Fanoos Ensemble - Sohail Karimi",
  description: "Fanoos Ensemble - Sohail Karimi",
};

export default function Page() {
  return <BioPage member={getMember("sohail")} />;
}
