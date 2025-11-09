'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const notes = ["Floral", "Gourmand", "Citrus", "Woody", "Amber", "Fresh", "Aromatic", "Musk", "Green"];
const knownFragrances = ["Delina", "Santal 33", "Baccarat Rouge 540", "Gypsy Water", "Replica Jazz Club"];

export function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [selectedFragrances, setSelectedFragrances] = useState<string[]>([]);
  const [manualFragrance, setManualFragrance] = useState("");

  const toggle = (item: string, state: string[], setter: (value: string[]) => void) => {
    setter(state.includes(item) ? state.filter((n) => n !== item) : [...state, item]);
  };

  const handleSubmit = () => {
    // Capturing values now keeps the business logic hook ready once the API ships.
    console.log({ selectedNotes, selectedFragrances, manualFragrance });
    setStep(3);
  };

  const StepContent = () => {
    if (step === 1) {
      return (
        <CardContent className="space-y-6">
          <p className="text-ink/70">Choose up to five notes so the rule-based engine has enough contrast to work with.</p>
          <div className="flex flex-wrap gap-2">
            {notes.map((note) => (
              <button
                key={note}
                onClick={() => toggle(note, selectedNotes, setSelectedNotes)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  selectedNotes.includes(note) ? "border-transparent bg-accent text-accent-foreground" : "border-border text-ink"
                }`}
              >
                {note}
              </button>
            ))}
          </div>
          <div className="flex justify-end">
            <Button variant="accent" onClick={() => setStep(2)} disabled={!selectedNotes.length}>
              Continue
            </Button>
          </div>
        </CardContent>
      );
    }

    if (step === 2) {
      return (
        <CardContent className="space-y-6">
          <p className="text-ink/70">Select a few fragrances you already reach for or add your own reference scent.</p>
          <div className="flex flex-wrap gap-2">
            {knownFragrances.map((fragrance) => (
              <Badge
                key={fragrance}
                variant={selectedFragrances.includes(fragrance) ? "soft" : "outline"}
                className="cursor-pointer"
                onClick={() => toggle(fragrance, selectedFragrances, setSelectedFragrances)}
              >
                {fragrance}
              </Badge>
            ))}
          </div>
          <Input
            placeholder="Type another fragrance you love"
            value={manualFragrance}
            onChange={(event) => setManualFragrance(event.target.value)}
          />
          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button variant="accent" onClick={handleSubmit}>
              Save taste profile
            </Button>
          </div>
        </CardContent>
      );
    }

    return (
      <CardContent className="space-y-4 text-center">
        <p className="text-xl font-semibold text-ink">Taste profile saved</p>
        <p className="text-ink/70">
          Your preferences will be sent to the onboarding endpoint once wired up. For now we keep them in component
          state so the UI can progress through the flow.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {selectedNotes.map((note) => (
            <Badge key={note} variant="muted">
              {note}
            </Badge>
          ))}
        </div>
      </CardContent>
    );
  };

  return (
    <Card className="border border-border bg-white">
      <CardHeader className="space-y-4">
        <CardTitle className="text-2xl text-ink">Tailor your discoveries</CardTitle>
        <Tabs value={String(step)} className="w-full">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="1">Notes</TabsTrigger>
            <TabsTrigger value="2">Fragrances</TabsTrigger>
            <TabsTrigger value="3">Summary</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <StepContent />
    </Card>
  );
}
