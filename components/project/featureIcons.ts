import {
  BookOpen,
  Eye,
  FlaskConical,
  Hand,
  Landmark,
  Languages,
  MonitorSmartphone,
  Moon,
  Route,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { FeatureIcon } from "@/data/projects";

export const featureIcons: Record<FeatureIcon, LucideIcon> = {
  hand: Hand,
  flask: FlaskConical,
  eye: Eye,
  voice: Languages,
  landmark: Landmark,
  route: Route,
  devices: MonitorSmartphone,
  book: BookOpen,
  users: Users,
  moon: Moon,
};
