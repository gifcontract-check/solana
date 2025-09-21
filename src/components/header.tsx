import Link from 'next/link';
import { Coins } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 px-4 md:px-8 border-b border-border/40 bg-background/80 backdrop-blur-lg sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg transition-opacity hover:opacity-80">
          <Coins className="h-6 w-6 text-primary" />
          <span className="font-headline">Solana Meme Machine</span>
        </Link>
      </div>
    </header>
  );
}
