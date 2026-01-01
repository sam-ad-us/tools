import { CategoryCard } from '@/components/category-card';
import { categories } from '@/lib/data';

export function CategoriesSection() {
  return (
    <section className="bg-secondary/50">
      <div className="container py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Tools, Your Rules</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover a wide range of tools designed to simplify your digital tasks and boost productivity.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
