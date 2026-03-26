import type { LucideIcon } from "lucide-react";
import {
  Beaker,
  BookOpen,
  Droplet,
  Hammer,
  Leaf,
  Microscope,
  Search,
  Sparkles,
  Thermometer,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  leaf: Leaf,
  beaker: Beaker,
  book: BookOpen,
  sparkle: Sparkles,
  droplet: Droplet,
  microscope: Microscope,
  hammer: Hammer,
  search: Search,
  thermometer: Thermometer,
};

export function getIcon(name?: string) {
  if (!name) return Leaf;
  return iconMap[name] ?? Leaf;
}
