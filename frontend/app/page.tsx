import Link from "next/link";
import { RecommendationList } from "@/components/recommendations/RecommendationList";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/common/SectionHeader";

const mockRecommendations = [
  { id: "1", name: "Velvet Bloom", brand: "Atelier Scent", accords: ["floral", "powdery"] },
  { id: "2", name: "Citrus Veil", brand: "Maison Zest", accords: ["citrus", "fresh"] },
  { id: "3", name: "Amber Ember", brand: "Nocturne", accords: ["amber", "warm"] },
];

const highlights = [
  {
    title: "2-min onboarding",
    copy: "Pick your notes + loves with generous spacing so the flow feels effortless.",
  },
  {
    title: "Rule-based AI",
    copy: "A lightweight similarity engine powers every recommendation tile.",
  },
  {
    title: "Community reviews",
    copy: "Share impressions with a supportive group of scent lovers.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-section">
      <section className="grid gap-8 rounded-3xl border border-border bg-white/80 px-8 py-10 shadow-[0px_50px_80px_rgba(15,23,42,0.07)] lg:grid-cols-[1.1fr_0.9fr]">
        {/* Hero leans on white space so the blush buttons feel special. */}
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-ink/40">Fragrance intelligence</p>
          <h1 className="text-4xl font-semibold leading-snug text-ink md:text-5xl">Find your next signature scent with confidence.</h1>
          <p className="text-lg text-ink/70">
            Guided onboarding, personalised matches, and community feedback in a single, calming workspace.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="accent" className="w-full sm:w-auto">
              <Link href="/onboarding">Start onboarding</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/fragrances">Browse library</Link>
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          {highlights.map((item) => (
            <Card key={item.title}>
              <CardContent className="space-y-1 py-5">
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="text-sm text-ink/70">{item.copy}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <RecommendationList title="Today&apos;s Matches" items={mockRecommendations} />

      <section className="space-y-6">
        <SectionHeader
          eyebrow="Sample Finder"
          title="Where to test and shop"
          description="Static store data will live here for the MVP so explorers can plan their sniff sessions."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {["Scent Bar", "Lucky Scent", "Bloom Perfumery"].map((store) => (
            <Card key={store}>
              <CardContent className="space-y-3 py-5">
                <p className="text-base font-semibold text-ink">{store}</p>
                <p className="text-sm text-ink/70">Sample the curated collection in person or request discovery sets online.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
