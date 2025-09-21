import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq() {
  const faqs = [
    {
      question: "What is a meme coin?",
      answer: "A meme coin is a cryptocurrency that originates from an internet meme or has some other humorous characteristic. They are often created for fun and can be highly volatile."
    },
    {
      question: "How much does it cost to launch a token?",
      answer: "There is a flat fee of 0.05 SOL to cover the transaction costs and service fees for creating and deploying your SPL token on the Solana blockchain."
    },
    {
      question: "What is an SPL token?",
      answer: "SPL stands for Solana Program Library. It is the token standard on the Solana blockchain, similar to ERC-20 on Ethereum."
    },
    {
      question: "Do I need a wallet?",
      answer: "Yes, you need a Solana-compatible wallet like Phantom, Solflare, or Backpack to pay the fee and to receive the total supply of your newly created token."
    },
    {
      question: "Is my token listed on an exchange?",
      answer: "No, launching your token here only creates it on the Solana blockchain. To get it listed on a decentralized exchange (DEX) like Raydium or Orca, you will need to create a liquidity pool, which is a separate process."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
