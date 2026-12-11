import type { simpleCard } from "@/types/card";

export interface simpleFeatureGroup {
  eyebrow: string;
  label: string;
  description?: string;
  features: simpleCard[];
}
