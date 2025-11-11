import { SectionHeader } from "@/components/common/SectionHeader";
import { NoteTag } from "@/components/common/NoteTag";
import { Card, CardContent } from "@/components/ui/card";
import { fetchUser } from "@/lib/api";

export default async function ProfilePage() {
  const user = await fetchUser(1);
  const tasteProfile = user.taste_profile;
  const savedFragrances = tasteProfile?.liked_fragrances ?? [];

  return (
    <section className="space-y-section">
      <SectionHeader
        eyebrow="Profile"
        title={user.name}
        description={user.bio ?? "Tell us about your scent journey."}
        action={<p className="text-sm text-ink/60">Member since 2024</p>}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="space-y-4 py-6">
            <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Taste profile</p>
            <div className="flex flex-wrap gap-2">
              {(tasteProfile?.liked_notes ?? []).map((note) => (
                <NoteTag key={note} label={note} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-4 py-6">
            <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Review activity</p>
            <p className="text-4xl font-semibold text-ink">{savedFragrances.length}</p>
            <p className="text-sm text-ink/60">fragrances saved so far.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="space-y-3 py-6">
          <p className="text-sm uppercase tracking-[0.3em] text-ink/40">Saved fragrances</p>
          {savedFragrances.length === 0 ? (
            <p className="text-sm text-ink/60">No favorites yet. Use onboarding or the catalogue to add some.</p>
          ) : (
            <ul className="space-y-2">
              {savedFragrances.map((item) => (
                <li key={item} className="rounded-2xl border border-border px-4 py-3 text-sm font-medium text-ink">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
