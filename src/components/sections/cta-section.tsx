import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section className="bg-background">
      <div className="container py-20">
        <div className="mx-auto max-w-4xl rounded-xl bg-muted p-8 text-center shadow-sm md:p-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            More Tools Coming Soon
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Our library is always growing. Sign up to get notified when new tools are released and stay ahead of the curve.
          </p>
          <div className="mt-8 flex justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Stay Updated
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
