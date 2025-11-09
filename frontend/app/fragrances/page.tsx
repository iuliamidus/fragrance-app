import { SectionHeader } from "@/components/common/SectionHeader";
import { ScentCard } from "@/components/common/ScentCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const mockFragrances = [
  { id: "1", name: "Velvet Bloom", brand: "Atelier Scent", notes: ["rose", "vanilla"], season: "Spring" },
  { id: "2", name: "Cedar Pulse", brand: "Nordic Woods", notes: ["cedar", "amber"], season: "Fall" },
  { id: "3", name: "Solar Drift", brand: "Lumen", notes: ["citrus", "musks"], season: "Summer" },
  { id: "4", name: "Mist Lab", brand: "Urban Botanica", notes: ["green", "musk"], season: "All" },
];

const accords = ["Floral", "Woody", "Amber", "Fresh", "Gourmand"];

export default function FragrancesPage() {
  return (
    <div className="space-y-section">
      <SectionHeader
        eyebrow="Library"
        title="Curated fragrance catalogue"
        description="Filter by the accords you love most. Backend wiring will plug into FastAPI later."
      />

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          {accords.map((accord) => (
            <TabsTrigger key={accord} value={accord.toLowerCase()}>
              {accord}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="all">
          <div className="grid gap-6 md:grid-cols-2">
            {mockFragrances.map((fragrance) => (
              <ScentCard key={fragrance.id} {...fragrance} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Popular accords</p>
        <div className="flex flex-wrap gap-2">
          {accords.map((accord) => (
            <Badge key={accord} variant="outline">
              {accord}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
