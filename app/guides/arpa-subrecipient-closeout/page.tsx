import type { Metadata } from "next";
import { GuidePage } from "@/components/guide-page";
import { getGuide, guideMetadata } from "@/lib/guides";

const guide = getGuide("arpa-subrecipient-closeout");

export const metadata: Metadata = guideMetadata(guide);

export default function ArpaSubrecipientGuidePage() {
  return <GuidePage guide={guide} />;
}