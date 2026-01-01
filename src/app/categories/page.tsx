import { CategoriesSection } from "@/components/sections/categories-section";

export default function CategoriesPage() {
  return (
    <div className="container py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">All Tool Categories</h1>
        <p className="mt-4 text-lg text-muted-foreground">Explore our full range of tool categories to find what you need.</p>
      </div>
      <div className="mt-8">
        <CategoriesSection />
      </div>
    </div>
  );
}
