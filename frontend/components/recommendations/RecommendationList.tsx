import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export type Recommendation = {
  id: string;
  name: string;
  brand: string;
  accords: string[];
};

interface RecommendationListProps {
  title: string;
  items: Recommendation[];
}

export function RecommendationList({ title, items }: RecommendationListProps) {
  const isLoading = !items?.length;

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
        {isLoading
          ? Array.from({ length: 3 }).map((_, idx) => <Skeleton key={idx} className="h-44 w-full" />)
          : items.map((item) => (
              <Card key={item.id}>
                <CardContent className="space-y-4 py-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-ink/40">{item.brand}</p>
                    <h3 className="text-xl font-semibold text-ink">{item.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.accords.map((accord) => (
                      <Badge key={accord} variant="outline">
                        {accord}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
      </div>
    </section>
  );
}
