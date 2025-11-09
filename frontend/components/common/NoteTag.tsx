import { Badge } from "@/components/ui/badge";

interface NoteTagProps {
  label: string;
}

export function NoteTag({ label }: NoteTagProps) {
  return <Badge variant="muted">{label}</Badge>;
}
