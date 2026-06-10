export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  metrics: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  content: string;
  avatarSeed: string;
  avatarUrl?: string;
}

export interface Partner {
  id: string;
  name: string;
  type: string;
  logoType: string;
}
