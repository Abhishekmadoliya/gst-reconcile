import {
  IndianRupee,
  Calculator,
  Building2,
  Award,
  BookOpen,
  FileCheck2,
  FileText,
  RotateCcw,
  ShieldAlert,
  Receipt,
  Percent,
  Briefcase,
  Users,
  Landmark,
  Factory,
  BadgeCheck,
  Utensils,
  CreditCard,
  Hash,
  Globe,
  KeyRound,
  Wallet,
  UserCheck,
  HeartPulse,
  type LucideProps,
} from "lucide-react";
import type { ServiceIconName } from "@/lib/services/types";

const ICON_MAP: Record<ServiceIconName, React.ComponentType<LucideProps>> = {
  IndianRupee,
  Calculator,
  Building2,
  Award,
  BookOpen,
  FileCheck2,
  FileText,
  RotateCcw,
  ShieldAlert,
  Receipt,
  Percent,
  Briefcase,
  Users,
  Landmark,
  Factory,
  BadgeCheck,
  Utensils,
  CreditCard,
  Hash,
  Globe,
  KeyRound,
  Wallet,
  UserCheck,
  HeartPulse,
};

export default function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? FileText;
  return <Icon className={className} />;
}
