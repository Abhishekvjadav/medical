import type { DiagnoseImageOutput } from '@/ai/flows/reasoned-confidence-score';

export type DiagnosisResultData = DiagnoseImageOutput & { photoDataUri: string };

export type DiagnosisState = {
  result: DiagnosisResultData | null;
  error: string | null;
};
