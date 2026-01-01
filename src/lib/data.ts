import { ImageIcon, Type, Code, LineChart, Calculator, File, Crop, Minimize, RefreshCw, CaseSensitive, Pilcrow, FileText, Braces, Link as LinkIcon, Binary, Tags, Search, Percent, UserCircle, Table2, Landmark, HeartPulse, Receipt, Gift, FunctionSquare } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Tool = {
  name: string;
  description: string;
  icon: LucideIcon;
  path: string;
}

export type Category = {
  name: string;
  description:string;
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
            description: 'Reduce image file size without losing significant quality.',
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
    tools: [
      {
        name: 'Word Counter',
        description: 'Count words, characters, and sentences in your text.',
        icon: FileText,
        path: '/tools/word-counter',
      },
      {
        name: 'Case Converter',
        description: 'Convert text to uppercase, lowercase, sentence case, etc.',
        icon: CaseSensitive,
        path: '/tools/case-converter',
      },
      {
        name: 'Lorem Ipsum Generator',
        description: 'Generate placeholder text for your designs.',
        icon: Pilcrow,
        path: '/tools/lorem-ipsum-generator',
      }
    ]
  },
  {
    name: 'Developer Tools',
    description: 'Utilities to streamline your coding workflow.',
    icon: Code,
    path: '/categories/developer-tools',
    tools: [
      {
        name: 'JSON Formatter',
        description: 'Format and validate your JSON data.',
        icon: Braces,
        path: '/tools/json-formatter',
      },
      {
        name: 'URL Encoder/Decoder',
        description: 'Encode or decode text for use in URLs.',
        icon: LinkIcon,
        path: '/tools/url-encoder-decoder',
      },
      {
        name: 'Base64 Encoder/Decoder',
        description: 'Encode or decode data and images using Base64.',
        icon: Binary,
        path: '/tools/base64-encoder-decoder',
      },
    ]
  },
  {
    name: 'SEO Tools',
    description: 'Optimize your content for search engines.',
    icon: LineChart,
    path: '/categories/seo-tools',
    tools: [
        {
            name: 'Meta Tag Generator',
            description: 'Create meta tags for your web pages.',
            icon: Tags,
            path: '/tools/meta-tag-generator',
        },
        {
            name: 'Keyword Density Checker',
            description: 'Analyze the keyword density of your content.',
            icon: Search,
            path: '/tools/keyword-density-checker',
        }
    ]
  },
  {
    name: 'Calculator Tools',
    description: 'A collection of handy calculators for various needs.',
    icon: Calculator,
    path: '/categories/calculator-tools',
    tools: [
        {
            name: 'Percentage Calculator',
            description: 'Quickly calculate percentages, taxes, and discounts.',
            icon: Percent,
            path: '/tools/percentage-calculator',
        },
        {
            name: 'BMI Calculator',
            description: 'Calculate your Body Mass Index.',
            icon: HeartPulse,
            path: '/tools/bmi-calculator',
        },
        {
            name: 'Loan Calculator',
            description: 'Estimate your monthly loan payments.',
            icon: Landmark,
            path: '/tools/loan-calculator',
        },
        {
            name: 'Age & Date Calculator',
            description: 'Find your age or calculate the duration between two dates.',
            icon: UserCircle,
            path: '/tools/age-calculator',
        },
        {
            name: 'Scientific Calculator',
            description: 'Perform complex mathematical calculations.',
            icon: FunctionSquare,
            path: '/tools/scientific-calculator',
        },
        {
            name: 'Advanced Scientific Calculator',
            description: 'A scientific calculator with calculation history.',
            icon: FunctionSquare,
            path: '/tools/advanced-scientific-calculator',
        }
    ]
  },
  {
    name: 'File Converter',
    description: 'Convert your files from one format to another.',
    icon: File,
    path: '/categories/file-converter',
    tools: [
        {
            name: 'CSV to JSON Converter',
            description: 'Convert CSV files to JSON format.',
            icon: Table2,
            path: '/tools/csv-to-json-converter',
        }
    ]
  },
];
