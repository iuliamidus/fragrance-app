import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NoteTag } from "@/components/common/NoteTag";

interface ScentCardProps {
  id: number;
  name: string;
  brand: string;
  notes: string[];
  season?: string | null;
}

export function ScentCard({ id, name, brand, notes, season }: ScentCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="gap-2">
        <p className="text-xs uppercase tracking-[0.2em] text-ink/50">{brand}</p>
        <CardTitle>{name}</CardTitle>
        {season && <p className="text-sm text-ink/50">Ideal for {season}</p>}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {notes.slice(0, 4).map((note) => (
            <NoteTag key={note} label={note} />
          ))}
        </div>
        <Link href={`/fragrances/${id}`} className="text-sm font-semibold text-ink hover:text-accent-foreground">
          View fragrance →
        </Link>
      </CardContent>
    </Card>
  );
}
