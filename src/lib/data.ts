import { ImageIcon, Type, Code, LineChart, Calculator, File } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Category = {
  name: string;
  description: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  {
    name: 'Image Tools',
    description: 'Edit, convert, and generate images with ease.',
    icon: ImageIcon,
  },
  {
    name: 'Text Tools',
    description: 'Format, analyze, and manipulate your text content.',
    icon: Type,
  },
  {
    name: 'Developer Tools',
    description: 'Utilities to streamline your coding workflow.',
    icon: Code,
  },
  {
    name: 'SEO Tools',
    description: 'Optimize your content for search engines.',
    icon: LineChart,
  },
  {
    name: 'Calculator Tools',
    description: 'A collection of handy calculators for various needs.',
    icon: Calculator,
  },
  {
    name: 'File Utilities',
    description: 'Convert and manage different file formats.',
    icon: File,
  },
];
