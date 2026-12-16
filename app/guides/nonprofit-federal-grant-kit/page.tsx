import type { Metadata } from "next";
import { GuidePage } from "@/components/guide-page";
import { getGuide, guideMetadata } from "@/lib/guides";

const guide = getGuide("nonprofit-federal-grant-kit");

export const metadata: Metadata = guideMetadata(guide);

export default function NonprofitGrantKitPage() {
  return <GuidePage guide={guide} />;
}
