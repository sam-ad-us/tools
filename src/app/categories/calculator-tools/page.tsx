import { ToolCard } from '@/components/tool-card';
import { categories } from '@/lib/data';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function CalculatorToolsPage() {
  const calculatorToolsCategory = categories.find(c => c.name === 'Calculator Tools');

  if (!calculatorToolsCategory || !calculatorToolsCategory.tools) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-4xl font-bold">Calculator Tools</h1>
        <p className="mt-4 text-lg text-muted-foreground">No tools found in this category.</p>
      </div>
    );
  }

  const { name, description, tools } = calculatorToolsCategory;

  return (
    <div className="container py-12">
       <div className="mb-8">
        <nav className="flex items-center text-sm font-medium text-muted-foreground">
          <Link href="/categories" className="hover:text-primary">Categories</Link>
          <ChevronRight className="mx-2 h-4 w-4" />
          <span className="text-foreground">{name}</span>
        </nav>
      </div>
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{name}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{description}</p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.name} {...tool} />
        ))}
      </div>
    </div>
  );
}
