import { LegalPage } from "@/components/LegalPage";
import blocks from "@/data/privacy-policy.json";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Privacy Policy", "How the dsl Group collects, uses and protects your personal information when you use douglasdsl.com.", "/privacy-policy/");

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" blocks={blocks} />;
}
