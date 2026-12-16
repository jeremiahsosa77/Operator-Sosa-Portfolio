import {
  ContactRound,
  Layers3,
  Scan,
  Cpu,
  ListChecks,
  Radio,
} from "lucide-react";
export const navigation = [
  {
    href: "/service-record",
    name: "Service Record",
    label: "About",
    Icon: ContactRound,
  },
  { href: "/projects", name: "Operations", label: "Projects", Icon: Layers3 },
  { href: "/loadout", name: "Loadout", label: "Inspect", Icon: Scan },
  { href: "/systems", name: "Systems", label: "Skills", Icon: Cpu },
  {
    href: "/mission-log",
    name: "Mission Log",
    label: "Objectives",
    Icon: ListChecks,
  },
  { href: "/contact", name: "Comms", label: "Contact", Icon: Radio },
];
