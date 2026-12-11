import {
  Award,
  BookOpen,
  Compass,
  FileCheck,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/data/siteConfig";

const iconMap = {
  compass: Compass,
  graduationCap: GraduationCap,
  bookOpen: BookOpen,
  users: Users,
  sparkles: Sparkles,
  shieldCheck: ShieldCheck,
  target: Target,
  lightbulb: Lightbulb,
  award: Award,
  heartHandshake: HeartHandshake,
  mapPin: MapPin,
  fileCheck: FileCheck,
} as const;

interface IconResolverProps extends LucideProps {
  name: IconName;
}

export function IconResolver({ name, ...props }: IconResolverProps) {
  const Icon = iconMap[name] ?? Compass;
  return <Icon {...props} />;
}
