import { ImageIcon, Type, Code, LineChart, Calculator, File, Crop, Minimize, RefreshCw } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Tool = {
  name: string;
  description: string;
  icon: LucideIcon;
  path: string;
}

export type Category = {
  name: string;
  description: string;
  icon: LucideIcon;
  path: string;
  tools?: Tool[];
};

export const categories: Category[] = [
  {
    name: 'Image Tools',
    description: 'Edit, convert, and generate images with ease.',
    icon: ImageIcon,
    path: '/categories/image-tools',
    tools: [
        {
            name: 'Image Converter',
            description: 'Convert images to different formats like PNG, JPG, WEBP, etc.',
            icon: RefreshCw,
            path: '/tools/image-converter',
        },
        {
            name: 'Image Resizer',
            description: 'Resize images to specific dimensions.',
            icon: Crop,
            path: '/tools/image-resizer',
        },
        {
            name: 'Image Compressor',
            description: 'Reduce image file size without losing quality.',
            icon: Minimize,
            path: '/tools/image-compressor',
        }
    ]
  },
  {
    name: 'Text Tools',
    description: 'Format, analyze, and manipulate your text content.',
    icon: Type,
    path: '/categories/text-tools',
  },
  {
    name: 'Developer Tools',
    description: 'Utilities to streamline your coding workflow.',
    icon: Code,
    path: '/categories/developer-tools',
  },
  {
    name: 'SEO Tools',
    description: 'Optimize your content for search engines.',
    icon: LineChart,
    path: '/categories/seo-tools',
  },
  {
    name: 'Calculator Tools',
    description: 'A collection of handy calculators for various needs.',
    icon: Calculator,
    path: '/categories/calculator-tools',
  },
  {
    name: 'File Utilities',
    description: 'Convert and manage different file formats.',
    icon: File,
    path: '/categories/file-utilities',
  },
];
