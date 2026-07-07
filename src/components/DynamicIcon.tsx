import {
  Activity,
  Bone,
  Brain,
  Footprints,
  HeartPulse,
  Home,
  Shield,
  TrendingUp,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  activity: Activity,
  bone: Bone,
  brain: Brain,
  footprints: Footprints,
  "heart-pulse": HeartPulse,
  home: Home,
  shield: Shield,
  "trending-up": TrendingUp,
  "user-check": UserCheck,
};

interface IconProps {
  name: string;
  className?: string;
  "aria-hidden"?: boolean;
}

export default function DynamicIcon({ name, className, ...props }: IconProps) {
  const Icon = iconMap[name] ?? Activity;
  return <Icon className={className} aria-hidden={props["aria-hidden"] ?? true} />;
}
