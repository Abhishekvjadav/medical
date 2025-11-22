'use server';
/**
 * @fileOverview This file defines a Genkit flow for diagnosing medical images (X-rays, MRIs) using a pre-trained CNN model.
 *
 * - uploadImageAndGetDiagnosis -  A function that handles the image diagnosis process.
 * - UploadImageAndGetDiagnosisInput - The input type for the uploadImageAndGetDiagnosis function.
 * - UploadImageAndGetDiagnosisOutput - The return type for the uploadImageAndGetDiagnosis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UploadImageAndGetDiagnosisInputSchema = z.object({
  medicalImageDataUri: z
    .string()
    .describe(
      "A medical image (X-ray, MRI) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type UploadImageAndGetDiagnosisInput = z.infer<typeof UploadImageAndGetDiagnosisInputSchema>;

const UploadImageAndGetDiagnosisOutputSchema = z.object({
  diagnosis: z.string().describe('The diagnosis of the medical image.'),
  confidence: z.number().describe('The confidence level of the diagnosis (0-1).'),
});
export type UploadImageAndGetDiagnosisOutput = z.infer<typeof UploadImageAndGetDiagnosisOutputSchema>;

export async function uploadImageAndGetDiagnosis(
  input: UploadImageAndGetDiagnosisInput
): Promise<UploadImageAndGetDiagnosisOutput> {
  return uploadImageAndGetDiagnosisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'uploadImageAndGetDiagnosisPrompt',
  input: {schema: UploadImageAndGetDiagnosisInputSchema},
  output: {schema: UploadImageAndGetDiagnosisOutputSchema},
  prompt: `You are a medical AI assistant that diagnoses medical images.

  Analyze the provided medical image and provide a diagnosis and confidence level.

  Image: {{media url=medicalImageDataUri}}
  `,
});

const uploadImageAndGetDiagnosisFlow = ai.defineFlow(
  {
    name: 'uploadImageAndGetDiagnosisFlow',
    inputSchema: UploadImageAndGetDiagnosisInputSchema,
    outputSchema: UploadImageAndGetDiagnosisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
