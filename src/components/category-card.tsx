import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Category } from '@/lib/data';
import Link from 'next/link';

export function CategoryCard({ name, description, icon: Icon, path }: Category) {
  return (
    <Link href={path}>
      <Card className="group h-full transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <CardHeader className="flex flex-row items-start gap-4 space-y-0">
          <div className="rounded-lg bg-primary/10 p-3">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle>{name}</CardTitle>
            <CardDescription className="mt-1 line-clamp-2">{description}</CardDescription>
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
