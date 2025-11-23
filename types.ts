export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'CMS' | 'Backend';
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface ContactInfo {
  location: string;
  phone: string;
  whatsapp: string;
  email?: string;
}