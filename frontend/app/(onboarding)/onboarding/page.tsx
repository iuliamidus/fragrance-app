import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { SectionHeader } from "@/components/common/SectionHeader";

export default function OnboardingPage() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Onboarding"
        title="Craft your taste profile"
        description="The guided steps stay lightweight so new explorers can finish in under two minutes."
      />
      <OnboardingFlow />
    </section>
  );
}
