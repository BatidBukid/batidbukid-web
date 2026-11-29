import {
  Beef,
  BookOpen,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  Handshake,
  Leaf,
  PackageOpen,
  ShoppingBasket,
  Sprout,
  Tractor,
  UsersRound,
} from "lucide-react";

type IconName =
  | "handshake"
  | "package"
  | "basket"
  | "book"
  | "sprout"
  | "users"
  | "tractor"
  | "leaf"
  | "calendar"
  | "beef"
  | "trend"
  | "building";

const icons = {
  handshake: Handshake,
  package: PackageOpen,
  basket: ShoppingBasket,
  book: BookOpen,
  sprout: Sprout,
  users: UsersRound,
  tractor: Tractor,
  leaf: Leaf,
  calendar: CalendarDays,
  beef: Beef,
  trend: ChartNoAxesCombined,
  building: Building2,
};

export default function Icon({ name }: { name: IconName }) {
  const IconComponent = icons[name];
  return <IconComponent className="line-icon" aria-hidden="true" strokeWidth={1.7} />;
}
