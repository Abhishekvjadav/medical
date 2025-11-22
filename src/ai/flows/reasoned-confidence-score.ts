'use server';

/**
 * @fileOverview Diagnoses medical images and provides a confidence score with reasoning.
 *
 * - diagnoseImageWithConfidenceReasoning - A function that handles the image diagnosis process and confidence score reasoning.
 * - DiagnoseImageInput - The input type for the diagnoseImageWithConfidenceReasoning function.
 * - DiagnoseImageOutput - The return type for the diagnoseImageWithConfidenceReasoning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiagnoseImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A medical image (X-ray, MRI, etc.) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the image and any relevant patient information.'),
});
export type DiagnoseImageInput = z.infer<typeof DiagnoseImageInputSchema>;

const DiagnoseImageOutputSchema = z.object({
  diagnosis: z.string().describe('The diagnosis of the medical image.'),
  confidenceScore: z.number().describe('The confidence score of the diagnosis (0-1).'),
  reasoning: z.string().describe('The reasoning behind the confidence score.'),
});
export type DiagnoseImageOutput = z.infer<typeof DiagnoseImageOutputSchema>;

export async function diagnoseImageWithConfidenceReasoning(input: DiagnoseImageInput): Promise<DiagnoseImageOutput> {
  return diagnoseImageWithConfidenceReasoningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnoseImageWithConfidenceReasoningPrompt',
  input: {schema: DiagnoseImageInputSchema},
  output: {schema: DiagnoseImageOutputSchema},
  prompt: `You are an AI expert specializing in medical image diagnosis.

You will analyze the provided medical image and its description to provide a diagnosis, a confidence score (0-1), and reasoning for the confidence score.

Description: {{{description}}}
Image: {{media url=photoDataUri}}

Provide the diagnosis, confidence score, and reasoning in the following format:
{
  "diagnosis": "diagnosis",
  "confidenceScore": 0.0,
  "reasoning": "reasoning"
}
`,
});

const diagnoseImageWithConfidenceReasoningFlow = ai.defineFlow(
  {
    name: 'diagnoseImageWithConfidenceReasoningFlow',
    inputSchema: DiagnoseImageInputSchema,
    outputSchema: DiagnoseImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
