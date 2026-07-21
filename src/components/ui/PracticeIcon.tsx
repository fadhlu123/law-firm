import {
  Building2,
  Gavel,
  Scale,
  Users,
  Home,
  Plane,
  Briefcase,
  Landmark,
  Banknote,
  HardHat,
  ShieldAlert,
  Handshake,
  Lightbulb,
  Receipt,
  Anchor,
  Globe2,
  ScrollText,
  Building,
  BadgeCheck,
  FileCheck2,
  type LucideIcon,
} from "lucide-react";
import { clsx } from "clsx";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Gavel,
  Scale,
  Users,
  Home,
  Plane,
  Briefcase,
  Landmark,
  Banknote,
  HardHat,
  ShieldAlert,
  Handshake,
  Lightbulb,
  Receipt,
  Anchor,
  Globe2,
  ScrollText,
  Building,
  BadgeCheck,
  FileCheck2,
};

export function PracticeIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Scale;
  return <Icon className={clsx("h-6 w-6", className)} strokeWidth={1.75} />;
}
