import {
  CalendarCheck,
  Flower2,
  Hammer,
  Leaf,
  Scissors,
  Shovel,
  Sprout,
  Sun,
  Trash2,
  TreePine,
  Trees,
  Wheat
} from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/data/business";

const iconMap: Record<ServiceIconName, typeof Leaf> = {
  mowing: Leaf,
  landscaping: Trees,
  planting: Sprout,
  mulch: Shovel,
  rock: Hammer,
  pineStraw: Wheat,
  weed: Flower2,
  pruning: Scissors,
  debris: Trash2,
  spring: Sun,
  fall: TreePine,
  maintenance: CalendarCheck
};

export function ServiceIcon({ icon, className }: { icon: ServiceIconName; className?: string }) {
  const Icon = iconMap[icon];

  return <Icon className={className} aria-hidden="true" />;
}
