export function Footer() {
  return (
    <footer className="py-8 bg-card/50 mt-auto">
      <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
        <p className="font-bold mb-2">DISCLAIMER: This is not financial advice.</p>
        <p>Creating and investing in meme coins is extremely risky. The value of meme coins is highly volatile and can result in significant financial loss. Always do your own research (DYOR) before investing.</p>
        <p className="mt-4">&copy; {new Date().getFullYear()} Solana Meme Machine. All Rights Reserved. | Legal Notice</p>
      </div>
    </footer>
  );
}
