
'use client';

import { useState, useTransition, useEffect, type FC } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { verifyPaymentAction } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { SolanaIcon } from './icons';
import { CheckCircle2, Copy, ExternalLink, Loader2, Sparkles, UploadCloud, Wallet, XCircle } from 'lucide-react';
import { Progress } from './ui/progress';

const tokenSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(32, "Name must be 32 characters or less"),
  symbol: z.string().min(2, "Symbol must be at least 2 characters").max(10, "Symbol must be 10 characters or less").regex(/^[A-Z]+$/, "Symbol must be uppercase letters only"),
  supply: z.coerce.number().min(1000, "Supply must be at least 1,000"),
  decimals: z.coerce.number().min(0, "Decimals must be between 0 and 9").max(9, "Decimals must be between 0 and 9"),
  description: z.string().min(10, "Description must be at least 10 characters").max(500, "Description must be 500 characters or less"),
  logo: z.any().refine(files => files?.length > 0 ? files?.[0]?.size <= 5000000 : true, `Max image size is 5MB.`).optional(),
  walletAddress: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/, "Please enter a valid Solana wallet address."),
  twitter: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
  telegram: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
  website: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
});

type TokenFormData = z.infer<typeof tokenSchema>;

type Step = 'form' | 'payment' | 'verifying' | 'deploying' | 'summary';

type DeploymentResult = {
  tokenAddress: string;
  transactionId: string;
  solscanLink: string;
};

export function MemeCoinWizard() {
  const [step, setStep] = useState<Step>('form');
  const [formData, setFormData] = useState<TokenFormData | null>(null);
  const [deploymentResult, setDeploymentResult] = useState<DeploymentResult | null>(null);

  const handleReset = () => {
    setStep('form');
    setFormData(null);
    setDeploymentResult(null);
  }

  const renderStep = () => {
    switch (step) {
      case 'form':
        return <TokenFormStep onSubmit={(data) => { setFormData(data); setStep('payment'); }} />;
      case 'payment':
        return <PaymentStep onVerified={() => setStep('deploying')} walletAddress={formData!.walletAddress} />;
      case 'verifying':
        return <VerifyingStep />;
      case 'deploying':
        return <DeployingStep onDeployed={(result) => { setDeploymentResult(result); setStep('summary'); }} />;
      case 'summary':
        return <SummaryStep formData={formData!} deploymentResult={deploymentResult!} onReset={handleReset} />;
      default:
        return null;
    }
  };

  return (
    <section className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline mb-4 tracking-tight">Launch Your Meme Coin on Solana</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">In a few clicks, your idea can become the next big thing. No code, no hassle. Just pure meme energy.</p>
        </div>

        <Card className="shadow-2xl shadow-primary/10 animate-fade-in">
          {renderStep()}
        </Card>
      </div>
    </section>
  );
}

const TokenFormStep: FC<{ onSubmit: (data: TokenFormData) => void }> = ({ onSubmit }) => {
  const form = useForm<TokenFormData>({
    resolver: zodResolver(tokenSchema),
    defaultValues: {
      name: '',
      symbol: '',
      supply: 1000000,
      decimals: 9,
      description: '',
      walletAddress: '',
      twitter: '',
      telegram: '',
      website: ''
    }
  });
  
  const [isPending, startTransition] = useTransition();

  const processSubmit: SubmitHandler<TokenFormData> = (data) => {
    startTransition(() => {
        onSubmit(data);
    });
  };

  const generateWithAI = () => {
    // This is a mock implementation. In a real app, you would call an AI service.
    const ideas = [
        { name: 'Cosmic Cat', symbol: 'COCAT', description: 'A cat that has seen the secrets of the universe.' },
        { name: 'Rocket Doge', symbol: 'RDOGE', description: 'To the moon and beyond, on a rocket fueled by memes.' },
        { name: 'Pixel Pirate', symbol: 'PIXEL', description: 'Sailing the digital seas in search of blockchain treasure.' },
        { name: 'Quantum Quokka', symbol: 'QUOK', description: 'The happiest and most fundamentally uncertain animal in crypto.' },
    ];
    const idea = ideas[Math.floor(Math.random() * ideas.length)];
    form.setValue('name', idea.name);
    form.setValue('symbol', idea.symbol);
    form.setValue('description', idea.description);
    form.setValue('supply', Math.floor(Math.random() * (1000000000 - 1000000) + 1000000));
  }
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(processSubmit)}>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Create Your Meme Coin</CardTitle>
              <CardDescription>Fill in the details for your new SPL token.</CardDescription>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={generateWithAI}>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate with AI
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <FormField control={form.control} name="walletAddress" render={({ field }) => (
            <FormItem>
              <FormLabel>Your Solana Wallet Address</FormLabel>
              <FormControl>
                <div className="relative">
                  <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Enter your wallet address to receive the tokens" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormDescription>This is where your new meme coins will be sent.</FormDescription>
              <FormMessage />
            </FormItem>
          )} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Token Name</FormLabel>
                <FormControl><Input placeholder="e.g. DogeWithHat" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="symbol" render={({ field }) => (
              <FormItem>
                <FormLabel>Symbol</FormLabel>
                <FormControl><Input placeholder="e.g. WIF" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField control={form.control} name="supply" render={({ field }) => (
              <FormItem>
                <FormLabel>Total Supply</FormLabel>
                <FormControl><Input type="number" placeholder="e.g. 1000000000" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
             <FormField control={form.control} name="decimals" render={({ field }) => (
              <FormItem>
                <FormLabel>Decimals</FormLabel>
                <FormControl><Input type="number" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
          <FormField control={form.control} name="description" render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl><Textarea placeholder="Tell the world about your coin..." {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
           <FormField control={form.control} name="logo" render={({ field }) => (
            <FormItem>
              <FormLabel>Logo (Optional)</FormLabel>
              <FormControl>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground"/>
                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-muted-foreground">PNG, JPG or GIF (MAX. 5MB)</p>
                        </div>
                        <Input id="dropzone-file" type="file" className="hidden" {...form.register("logo")} />
                    </label>
                </div> 
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <div>
            <h3 className="text-lg font-medium mb-4">Social Links (Optional)</h3>
            <div className="space-y-4">
              <FormField control={form.control} name="website" render={({ field }) => (
                  <FormItem><FormControl><Input placeholder="https://yoursite.com" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="twitter" render={({ field }) => (
                  <FormItem><FormControl><Input placeholder="https://twitter.com/yourcoin" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="telegram" render={({ field }) => (
                  <FormItem><FormControl><Input placeholder="https://t.me/yourcoin" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" size="lg" className="w-full" disabled={isPending}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Proceed to Payment
          </Button>
        </CardFooter>
      </form>
    </Form>
  );
};


const PaymentStep: FC<{ onVerified: () => void, walletAddress: string }> = ({ onVerified, walletAddress }) => {
  const [transactionId, setTransactionId] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const paymentAddress = '5caRrEq62WNwiDuvLUed8QxhqpJgLk11fBH4bHgE7yDG';

  const handleVerify = () => {
    startTransition(async () => {
      const result = await verifyPaymentAction(transactionId, walletAddress);
      if (result.isValid) {
        toast({ title: "Success", description: result.message, variant: "default" });
        onVerified();
      } else {
        toast({ title: "Verification Failed", description: result.message, variant: "destructive" });
      }
    });
  };
  
  const copyToClipboard = () => {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(paymentAddress);
        toast({title: "Copied!", description: "Payment address copied to clipboard."})
    }
  }

  return (
    <>
      <CardHeader>
        <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4">
            <SolanaIcon className="h-8 w-8" />
        </div>
        <CardTitle>Final Step: Payment</CardTitle>
        <CardDescription>Send exactly 0.05 SOL to the address below to launch your token.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert>
          <SolanaIcon className="h-4 w-4" />
          <AlertTitle className="font-bold">Payment Details</AlertTitle>
          <AlertDescription>
            <div className="space-y-2 mt-2">
              <p><strong>Amount:</strong> 0.05 SOL</p>
              <p><strong>Recipient Address:</strong></p>
              <div className="flex items-center gap-2 p-2 rounded-md bg-muted">
                <code className="text-sm break-all">{paymentAddress}</code>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={copyToClipboard}>
                    <Copy className="h-4 w-4"/>
                </Button>
              </div>
            </div>
          </AlertDescription>
        </Alert>
        <div className="space-y-2">
          <Label htmlFor="txId">Transaction ID</Label>
          <Input id="txId" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} placeholder="Enter the transaction ID after sending" />
          <p className="text-xs text-muted-foreground">For simulation, use 'valid-tx' to succeed.</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleVerify} disabled={isPending} className="w-full" size="lg">
           {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Verify Payment & Launch
        </Button>
      </CardFooter>
    </>
  );
};


const VerifyingStep: FC = () => (
    <div className="flex flex-col items-center justify-center p-16 space-y-4">
        <Loader2 className="h-12 w-12 text-primary animate-spin"/>
        <h2 className="text-2xl font-semibold">Verifying Payment...</h2>
        <p className="text-muted-foreground">Please wait while we confirm your transaction on the blockchain.</p>
    </div>
);

const DeployingStep: FC<{ onDeployed: (result: DeploymentResult) => void }> = ({ onDeployed }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return prev;
        }
        return prev + 5;
      });
    }, 200);

    const timer = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      const fakeTxId = `5sim...${Math.random().toString(36).substring(2, 60)}`;
      onDeployed({
        tokenAddress: `tok_${Math.random().toString(36).substring(2, 40)}`,
        transactionId: fakeTxId,
        solscanLink: `https://solscan.io/tx/${fakeTxId}?cluster=devnet`,
      });
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onDeployed]);

  return (
    <div className="flex flex-col items-center justify-center p-16 space-y-4 text-center">
      <Loader2 className="h-12 w-12 text-primary animate-spin" />
      <h2 className="text-2xl font-semibold">Deploying Your Token...</h2>
      <p className="text-muted-foreground">Your meme coin is being created on the Solana blockchain. This may take a moment.</p>
      <Progress value={progress} className="w-full mt-4" />
    </div>
  );
};

const SummaryStep: FC<{ formData: TokenFormData, deploymentResult: DeploymentResult, onReset: () => void }> = ({ formData, deploymentResult, onReset }) => {
    const { toast } = useToast();
    const copyToClipboard = (text: string, name: string) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text);
            toast({title: "Copied!", description: `${name} copied to clipboard.`})
        }
    }
  return (
    <>
      <CardHeader className="text-center">
        <div className="mx-auto bg-green-500/10 rounded-full p-3 w-fit mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
        </div>
        <CardTitle className="text-2xl">Congratulations!</CardTitle>
        <CardDescription>Your meme coin <span className="font-bold text-primary">{formData.name} (${formData.symbol})</span> has been successfully launched!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <h3 className="font-semibold text-lg border-b pb-2">Deployment Summary</h3>
        <div className="space-y-3">
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Token Address:</span>
                <div className="flex items-center gap-2 font-mono">
                    <span className="truncate max-w-[150px] md:max-w-xs">{deploymentResult.tokenAddress}</span>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => copyToClipboard(deploymentResult.tokenAddress, 'Token Address')}><Copy className="h-4 w-4"/></Button>
                </div>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total Supply:</span>
                <span className="font-semibold">{Number(formData.supply).toLocaleString()} ${formData.symbol}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Your Wallet:</span>
                <div className="flex items-center gap-2 font-mono">
                    <span className="truncate max-w-[150px] md:max-w-xs">{formData.walletAddress}</span>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => copyToClipboard(formData.walletAddress, 'Wallet Address')}><Copy className="h-4 w-4"/></Button>
                </div>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Deployment TX:</span>
                <a href={deploymentResult.solscanLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                    View on Solscan <ExternalLink className="h-4 w-4"/>
                </a>
            </div>
        </div>
         <Alert variant="default" className="bg-accent/20 border-accent/30">
          <XCircle className="h-4 w-4 text-accent" />
          <AlertTitle className="font-bold">What's next?</AlertTitle>
          <AlertDescription>
           To make your token tradable, you need to create a liquidity pool on a DEX like Raydium or Orca. This is a separate, advanced process. Good luck!
          </AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter>
          <Button onClick={onReset} className="w-full" size="lg">Create Another Coin</Button>
      </CardFooter>
    </>
  );
};

    