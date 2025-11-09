import { Card, CardContent } from "@/components/ui/card";

interface ReviewCardProps {
  author: string;
  rating: number;
  text: string;
  createdAt: string;
}

export function ReviewCard({ author, rating, text, createdAt }: ReviewCardProps) {
  return (
    <Card>
      <CardContent className="space-y-3 py-6">
        <div className="flex items-center justify-between text-sm">
          <p className="font-medium text-ink">{author}</p>
          <span className="rounded-full bg-accent/60 px-3 py-1 text-xs text-accent-foreground">{rating}/10</span>
        </div>
        <p className="text-base text-ink/80">{text}</p>
        <p className="text-xs uppercase tracking-[0.2em] text-ink/40">{createdAt}</p>
      </CardContent>
    </Card>
  );
}
