import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Recommendation } from "@/lib/api";

interface RecommendationListProps {
  title: string;
  items?: Recommendation[];
}

export function RecommendationList({ title, items }: RecommendationListProps) {
  const data = items ?? [];
  const isLoading = !items;
  const hasData = data.length > 0;

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Similarity Engine"
        title={title}
        description="Recommendations refresh whenever the taste profile updates."
        action={
          <Button variant="accent" size="sm">
            Refresh list
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-3">
        {!hasData ? (
          isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => <Skeleton key={idx} className="h-44 w-full" />)
          ) : (
            <p className="text-sm text-ink/60">No recommendations yet. Complete onboarding to unlock tailored picks.</p>
          )
        ) : (
          data.map((item) => (
              <Card key={item.fragrance_id}>
                <CardContent className="space-y-4 py-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-ink/40">{item.brand}</p>
                    <h3 className="text-xl font-semibold text-ink">{item.name}</h3>
                  </div>
                  <p className="text-sm text-ink/70">{item.reason}</p>
                </CardContent>
              </Card>
            ))
        )}
      </div>
    </section>
  );
}
