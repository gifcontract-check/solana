import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Faq } from '@/components/faq';
import { MemeCoinWizard } from '@/components/meme-coin-wizard';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full">
        <MemeCoinWizard />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
