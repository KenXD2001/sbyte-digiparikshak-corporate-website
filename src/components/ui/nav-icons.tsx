import { createElement, type ReactElement } from "react";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CircleHelp,
  ClipboardList,
  ClipboardSignature,
  FileCheck,
  Fingerprint,
  FolderKanban,
  GitMerge,
  GraduationCap,
  Info,
  Landmark,
  LayoutDashboard,
  MapPin,
  Monitor,
  MonitorCheck,
  MonitorPlay,
  Newspaper,
  Rocket,
  ScanLine,
  School,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Building2,
  type LucideIcon,
} from "lucide-react";

/**
 * Icon registry for navigation data. The JSON only stores keys so the data
 * stays serialisable; components resolve them here.
 */
export const NAV_ICONS: Record<string, LucideIcon> = {
  monitor: Monitor,
  "monitor-play": MonitorPlay,
  "building-2": Building2,
  "git-merge": GitMerge,
  "clipboard-list": ClipboardList,
  "shield-check": ShieldCheck,
  "file-check": FileCheck,
  sparkles: Sparkles,
  "scan-line": ScanLine,
  "scroll-text": ScrollText,
  "graduation-cap": GraduationCap,
  "monitor-check": MonitorCheck,
  "layout-dashboard": LayoutDashboard,
  fingerprint: Fingerprint,
  school: School,
  landmark: Landmark,
  "briefcase-business": BriefcaseBusiness,
  "badge-check": BadgeCheck,
  target: Target,
  info: Info,
  users: Users,
  rocket: Rocket,
  "folder-kanban": FolderKanban,
  newspaper: Newspaper,
  "circle-help": CircleHelp,
  "map-pin": MapPin,
  "clipboard-signature": ClipboardSignature,
};

export function getNavIcon(key: string): LucideIcon {
  return NAV_ICONS[key] ?? Sparkles;
}

/**
 * Renders a nav icon by registry key. Returns an element (not a component) so
 * callers can drop it straight into JSX without tripping the
 * react-hooks/static-components rule.
 */
export function NavIcon({
  iconKey,
  className,
}: {
  iconKey: string;
  className?: string;
}): ReactElement {
  return createElement(getNavIcon(iconKey), { className });
}
