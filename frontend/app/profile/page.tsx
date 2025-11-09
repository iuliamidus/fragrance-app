import { SectionHeader } from "@/components/common/SectionHeader";
import { NoteTag } from "@/components/common/NoteTag";
import { Card, CardContent } from "@/components/ui/card";

const mockProfile = {
  name: "Avery",
  bio: "Exploring cozy gourmands and crisp woods.",
  likedNotes: ["vanilla", "amber", "vetiver"],
  savedFragrances: ["Velvet Bloom", "Amber Ember"],
  reviewsCount: 4,
};

export default function ProfilePage() {
  return (
    <section className="space-y-section">
      <SectionHeader
        eyebrow="Profile"
        title={mockProfile.name}
        description={mockProfile.bio}
        action={<p className="text-sm text-ink/60">Member since 2024</p>}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="space-y-4 py-6">
            <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Taste profile</p>
            <div className="flex flex-wrap gap-2">
              {mockProfile.likedNotes.map((note) => (
                <NoteTag key={note} label={note} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-4 py-6">
            <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Review activity</p>
            <p className="text-4xl font-semibold text-ink">{mockProfile.reviewsCount}</p>
            <p className="text-sm text-ink/60">reviews shared with the community.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="space-y-3 py-6">
          <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Saved fragrances</p>
          <ul className="space-y-2">
            {mockProfile.savedFragrances.map((item) => (
              <li key={item} className="rounded-2xl border border-border px-4 py-3 text-sm font-medium text-ink">
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
