'use server';

import { diagnoseImageWithConfidenceReasoning } from '@/ai/flows/reasoned-confidence-score';
import type { DiagnosisState } from '@/lib/types';

export async function getAIDiagnosis(
  prevState: DiagnosisState,
  formData: FormData
): Promise<DiagnosisState> {
  const imageFile = formData.get('image') as File;
  const description = formData.get('description') as string;

  if (!imageFile || imageFile.size === 0) {
    return { result: null, error: 'Please upload a medical image.' };
  }
  if (!description) {
    return { result: null, error: 'Please provide a description.' };
  }

  try {
    const buffer = await imageFile.arrayBuffer();
    const photoDataUri = `data:${imageFile.type};base64,${Buffer.from(
      buffer
    ).toString('base64')}`;

    const result = await diagnoseImageWithConfidenceReasoning({
      photoDataUri,
      description,
    });
    
    // Pass the data URI to the result so the client can display it
    const resultWithImage = { ...result, photoDataUri };

    return { result: resultWithImage, error: null };
  } catch (error) {
    console.error('Diagnosis failed:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { result: null, error: `AI diagnosis failed. ${errorMessage}` };
  }
}
