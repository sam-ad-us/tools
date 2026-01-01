import Link from 'next/link';
import { Cpu } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Toolbox Central Home">
      <div className="rounded-lg bg-primary p-2">
        <Cpu className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="font-bold text-lg text-foreground">Toolbox Central</span>
    </Link>
  );
}
