import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/common/SectionHeader";
import { NoteTag } from "@/components/common/NoteTag";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReviewCard } from "@/components/reviews/ReviewCard";

const catalog = [
  {
    id: "1",
    name: "Velvet Bloom",
    brand: "Atelier Scent",
    notes: ["rose", "vanilla", "musk"],
    accords: ["floral", "powdery"],
    description: "Plush florals enveloped in lightweight musks.",
    season: "Spring",
    retailers: ["Scent Bar LA", "Lucky Scent"],
  },
  {
    id: "2",
    name: "Cedar Pulse",
    brand: "Nordic Woods",
    notes: ["cedar", "amber", "labdanum"],
    accords: ["woody", "warm"],
    description: "Wood-forward comfort scent for crisp evenings.",
    season: "Fall",
    retailers: ["Bloom Perfumery", "Luckyscent"],
  },
];

const mockReviews = [
  { author: "Avery", rating: 9, text: "Instant cozy hug with gentle projection.", createdAt: "MAR 12" },
  { author: "Kai", rating: 8, text: "Soft powder, great office scent.", createdAt: "APR 04" },
];

interface FragranceDetailPageProps {
  params: { id: string };
}

export default function FragranceDetailPage({ params }: FragranceDetailPageProps) {
  const fragrance = catalog.find((item) => item.id === params.id);

  if (!fragrance) {
    notFound();
  }

  return (
    <div className="space-y-section">
      <SectionHeader
        eyebrow="Fragrance"
        title={`${fragrance!.name} by ${fragrance!.brand}`}
        description={fragrance!.description}
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Accords</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {fragrance!.accords.map((accord) => (
                  <NoteTag key={accord} label={accord} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Notes</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {fragrance!.notes.map((note) => (
                  <NoteTag key={note} label={note} />
                ))}
              </div>
            </div>
            <p className="text-sm text-ink/70">Best enjoyed in {fragrance!.season} according to our community.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sampling & Retailers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {fragrance!.retailers.map((retailer) => (
              <div key={retailer} className="rounded-2xl border border-border px-4 py-3">
                <p className="text-sm font-semibold text-ink">{retailer}</p>
                <p className="text-xs text-ink/60">Static list for MVP—links wire in later.</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <SectionHeader
          eyebrow="Reviews"
          title="Community impressions"
          description="Users can post notes + ratings once auth + DB integrations land."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {mockReviews.map((review) => (
            <ReviewCard key={review.author} {...review} />
          ))}
        </div>
      </section>
    </div>
  );
}
