'use server';

/**
 * @fileOverview Payment verification flow to confirm if the user has sent the correct amount of SOL to the specified address.
 *
 * - verifyPayment - A function that handles the payment verification process.
 * - VerifyPaymentInput - The input type for the verifyPayment function.
 * - VerifyPaymentOutput - The return type for the verifyPayment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyPaymentInputSchema = z.object({
  transactionId: z.string().describe('The transaction ID of the payment.'),
  senderWalletAddress: z.string().describe('The wallet address of the user who sent the payment.'),
  recipientWalletAddress: z.string().describe('The expected recipient wallet address.'),
  amountInSol: z.number().describe('The amount in SOL that should have been sent.'),
});
export type VerifyPaymentInput = z.infer<typeof VerifyPaymentInputSchema>;

const VerifyPaymentOutputSchema = z.object({
  isValidPayment: z.boolean().describe('Whether the payment is valid or not.'),
});
export type VerifyPaymentOutput = z.infer<typeof VerifyPaymentOutputSchema>;

export async function verifyPayment(input: VerifyPaymentInput): Promise<VerifyPaymentOutput> {
  return verifyPaymentFlow(input);
}

const verifyPaymentPrompt = ai.definePrompt({
  name: 'verifyPaymentPrompt',
  input: {schema: VerifyPaymentInputSchema},
  output: {schema: VerifyPaymentOutputSchema},
  prompt: `You are a payment verification expert.

You will receive the following information about a payment:
- Transaction ID: {{{transactionId}}}
- Sender Wallet Address: {{{senderWalletAddress}}}
- Recipient Wallet Address: {{{recipientWalletAddress}}}
- Amount in SOL: {{{amountInSol}}}

Determine if the payment is valid based on the following criteria:
- The recipient wallet address must match the expected recipient wallet address.
- The amount in SOL must match the expected amount in SOL.

Return a JSON object with a single boolean field called isValidPayment. Set isValidPayment to true if the payment is valid, and false otherwise.

Ensure that the output is parsable JSON.

For example:
{
  "isValidPayment": true
}
`,
});

const verifyPaymentFlow = ai.defineFlow(
  {
    name: 'verifyPaymentFlow',
    inputSchema: VerifyPaymentInputSchema,
    outputSchema: VerifyPaymentOutputSchema,
  },
  async input => {
    const {output} = await verifyPaymentPrompt(input);
    return output!;
  }
);
