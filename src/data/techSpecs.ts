import { Layers, Globe, Heart, type LucideIcon } from "lucide-react";

export interface TechSpecData {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}

export const techSpecsData: TechSpecData[] = [
  {
    id: "4k-display",
    title: "4K por olho",
    description: "Painéis Micro-OLED duplos com taxa de atualização de 120Hz para visuais cristalinos e fluidos.",
    Icon: Layers,
  },
  {
    id: "wide-fov",
    title: "120° FOV",
    description: "Lentes Pancake personalizadas oferecem um campo de visão ultralargo sem distorção nas bordas.",
    Icon: Globe,
  },
  {
    id: "lightweight",
    title: "350 gramas",
    description: "Design em fibra de carbono incrivelmente leve, distribuindo o peso perfeitamente para longas sessões.",
    Icon: Heart,
  }
];
