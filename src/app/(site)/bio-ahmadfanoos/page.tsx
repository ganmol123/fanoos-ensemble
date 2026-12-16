import type { Metadata } from "next";
import BioPage from "@/components/BioPage";
import { getMember } from "@/data/members";

export const metadata: Metadata = {
  title: "Fanoos Ensemble - Ahmad Fanoos",
  description: "Fanoos Ensemble - Ahmad Fanoos",
};

export default function Page() {
  return <BioPage member={getMember("ahmad")} />;
}
