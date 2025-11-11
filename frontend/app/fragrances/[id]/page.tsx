import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/common/SectionHeader";
import { NoteTag } from "@/components/common/NoteTag";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { fetchFragrance, fetchRetailers, fetchReviews } from "@/lib/api";

interface FragranceDetailPageProps {
  params: { id: string };
}

function formatDateLabel(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase();
}

export default async function FragranceDetailPage({ params }: FragranceDetailPageProps) {
  try {
    const [fragrance, retailers, reviews] = await Promise.all([
      fetchFragrance(params.id),
      fetchRetailers(params.id),
      fetchReviews(params.id),
    ]);

    return (
      <div className="space-y-section">
        <SectionHeader
          eyebrow="Fragrance"
          title={`${fragrance.name} by ${fragrance.brand}`}
          description={fragrance.description ?? "Detailed description coming soon."}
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
                  {fragrance.accords.map((accord) => (
                    <NoteTag key={accord} label={accord} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Notes</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {fragrance.notes.map((note) => (
                    <NoteTag key={note} label={note} />
                  ))}
                </div>
              </div>
              {fragrance.season && <p className="text-sm text-ink/70">Best enjoyed in {fragrance.season}.</p>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sampling & Retailers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {retailers.length === 0 ? (
                <p className="text-sm text-ink/60">Retailer data coming soon.</p>
              ) : (
                retailers.map((retailer) => (
                  <div key={retailer.id} className="rounded-2xl border border-border px-4 py-3">
                    <p className="text-sm font-semibold text-ink">{retailer.name}</p>
                    <p className="text-xs text-ink/60">{retailer.address ?? retailer.country ?? "Location TBC"}</p>
                  </div>
                ))
              )}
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
            {reviews.length === 0 ? (
              <p className="text-sm text-ink/60">No reviews yet. Be the first to share your thoughts.</p>
            ) : (
              reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  author={`Reviewer #${review.user_id}`}
                  rating={review.rating}
                  text={review.review_text}
                  createdAt={formatDateLabel(review.created_at)}
                />
              ))
            )}
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.warn("Fragrance detail failed", error);
    notFound();
  }
}
