import type { DiagnosisState } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, BrainCircuit } from 'lucide-react';
import ConfidenceGauge from './confidence-gauge';
import Image from 'next/image';

export function DiagnosisResult({ state }: { state: DiagnosisState }) {
  if (!state.result) {
    return (
      <Card className="h-full flex flex-col items-center justify-center text-center p-8">
        <div className="p-4 bg-primary/10 rounded-full mb-4">
          <BrainCircuit className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="mb-2">Awaiting Diagnosis</CardTitle>
        <CardDescription>
          Upload a medical image and provide a description to begin the AI-powered analysis.
        </CardDescription>
      </Card>
    );
  }

  const { diagnosis, confidenceScore, reasoning, photoDataUri } = state.result;
  const confidencePercent = Math.round(confidenceScore * 100);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Diagnosis Result</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {photoDataUri && (
          <div className="rounded-lg overflow-hidden border">
             <Image
                src={photoDataUri}
                alt="Diagnosed medical image"
                width={500}
                height={300}
                className="w-full object-cover aspect-video"
              />
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-1 flex flex-col items-center justify-center">
                <ConfidenceGauge value={confidencePercent} />
            </div>
            <div className="md:col-span-2 space-y-2">
                <h3 className="text-lg font-semibold">Diagnosis</h3>
                <p className="text-2xl font-bold text-primary">{diagnosis}</p>
            </div>
        </div>

        <div className="space-y-2">
            <h3 className="text-lg font-semibold flex items-center gap-2">
                <BarChart className="h-5 w-5 text-muted-foreground" />
                AI Reasoning
            </h3>
            <p className="text-muted-foreground bg-secondary/50 p-4 rounded-lg border">
              {reasoning}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
