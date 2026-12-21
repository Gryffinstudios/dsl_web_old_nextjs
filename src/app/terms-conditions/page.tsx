import { LegalPage } from "@/components/LegalPage";
import blocks from "@/data/terms-conditions.json";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Terms & Conditions", "The terms and conditions for using the dsl Group website, douglasdsl.com.", "/terms-conditions/");

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" blocks={blocks} />;
}
