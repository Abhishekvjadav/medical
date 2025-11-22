// src/ai/flows/ai-diagnosis-with-confidence.ts
'use server';
/**
 * @fileOverview AI-powered diagnosis with confidence score for medical images.
 *
 * - aiDiagnosisWithConfidence - A function that handles the diagnosis process.
 * - AIDiagnosisWithConfidenceInput - The input type for the aiDiagnosisWithConfidence function.
 * - AIDiagnosisWithConfidenceOutput - The return type for the aiDiagnosisWithConfidence function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDiagnosisWithConfidenceInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A medical image (X-ray, MRI) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AIDiagnosisWithConfidenceInput = z.infer<typeof AIDiagnosisWithConfidenceInputSchema>;

const AIDiagnosisWithConfidenceOutputSchema = z.object({
  diagnosis: z.string().describe('The AI-powered diagnosis for the medical image.'),
  confidenceScore: z.number().describe('The confidence score (0-1) of the AI in the diagnosis.'),
});
export type AIDiagnosisWithConfidenceOutput = z.infer<typeof AIDiagnosisWithConfidenceOutputSchema>;

export async function aiDiagnosisWithConfidence(input: AIDiagnosisWithConfidenceInput): Promise<AIDiagnosisWithConfidenceOutput> {
  return aiDiagnosisWithConfidenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDiagnosisWithConfidencePrompt',
  input: {schema: AIDiagnosisWithConfidenceInputSchema},
  output: {schema: AIDiagnosisWithConfidenceOutputSchema},
  prompt: `You are a medical AI diagnostic assistant. Analyze the provided medical image and provide a diagnosis along with a confidence score.

Analyze the following image:
{{media url=photoDataUri}}

Respond with a diagnosis and a confidence score between 0 and 1.

Output:
Diagnosis: <diagnosis>
Confidence Score: <confidence_score>`,
});

const aiDiagnosisWithConfidenceFlow = ai.defineFlow(
  {
    name: 'aiDiagnosisWithConfidenceFlow',
    inputSchema: AIDiagnosisWithConfidenceInputSchema,
    outputSchema: AIDiagnosisWithConfidenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
