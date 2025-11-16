import { SectionHeader } from "@/components/common/SectionHeader";
import { ScentCard } from "@/components/common/ScentCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { fetchFragrances, type Fragrance } from "@/lib/api";

function createAccordFilters(fragrances: Fragrance[]) {
  const unique = Array.from(new Set(fragrances.flatMap((fragrance) => fragrance.accords)));
  return unique.map((accord) => ({
    label: accord,
    value: accord.toLowerCase().replace(/\s+/g, "-"),
  }));
}

function renderGrid(items: Fragrance[]) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((fragrance) => (
        <ScentCard key={fragrance.id} {...fragrance} />
      ))}
    </div>
  );
}

export default async function FragrancesPage() {
  const fragrances = await fetchFragrances();
  const accordFilters = createAccordFilters(fragrances);
  const visibleFilters = accordFilters.slice(0, 12); // keep the tab bar compact on small screens

  return (
    <div className="space-y-section">
      <SectionHeader
        eyebrow="Library"
        title="Curated fragrance catalogue"
        description="Filter by the accords you love most. Data now comes from the FastAPI backend."
      />

      <Tabs defaultValue="all">
        <div className="overflow-x-auto pb-2">
          <TabsList className="min-w-fit">
            <TabsTrigger value="all">All</TabsTrigger>
            {visibleFilters.map((accord) => (
              <TabsTrigger key={accord.value} value={accord.value}>
                {accord.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value="all">{renderGrid(fragrances)}</TabsContent>
        {visibleFilters.map((accord) => (
          <TabsContent key={accord.value} value={accord.value}>
            {renderGrid(fragrances.filter((fragrance) => fragrance.accords.includes(accord.label)))}
          </TabsContent>
        ))}
      </Tabs>

      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Popular accords</p>
        <div className="flex flex-wrap gap-2">
          {visibleFilters.map((accord) => (
            <Badge key={accord.value} variant="outline">
              {accord.label}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
