
'use server';

import { verifyPayment as verifyPaymentWithAI } from '@/ai/flows/payment-verification';

export async function verifyPaymentAction(transactionId: string, senderWalletAddress: string) {
  const recipientWalletAddress = '5caRrEq62WNwiDuvLUed8QxhqpJgLk11fBH4bHgE7yDG';
  const amountInSol = 0.05;

  if (!transactionId) {
    return { isValid: false, message: 'Transaction ID cannot be empty.' };
  }

  // In a real application, you would use the transactionId to fetch transaction details from the Solana blockchain.
  // For this simulation, we'll use a hardcoded check. The user is instructed to use 'valid-tx'.
  const isTransactionDetailsCorrect = transactionId.toLowerCase().trim() === 'valid-tx';

  if (!isTransactionDetailsCorrect) {
    return {
      isValid: false,
      message: 'Transaction not found or details are incorrect. Please use "valid-tx" for the Transaction ID to simulate a successful verification.'
    };
  }
  
  try {
    const result = await verifyPaymentWithAI({
      transactionId,
      senderWalletAddress,
      recipientWalletAddress,
      amountInSol,
    });

    if (result.isValidPayment) {
      return { isValid: true, message: 'Payment verified successfully!' };
    } else {
      // This branch might not be hit in simulation if the AI prompt is simple, but it's good practice.
      return { isValid: false, message: 'AI verification failed. Please ensure you sent exactly 0.05 SOL to the correct address.' };
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    return { isValid: false, message: 'An unexpected error occurred during verification.' };
  }
}
