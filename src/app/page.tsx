'use client';

import { useFormState } from 'react-dom';
import { getAIDiagnosis } from '@/app/actions';
import type { DiagnosisState } from '@/lib/types';
import { DiagnosisForm } from '@/components/diagnosis-form';
import { DiagnosisResult } from '@/components/diagnosis-result';
import Header from '@/components/header';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState: DiagnosisState = {
  result: null,
  error: null,
};

export default function Home() {
  const [state, formAction] = useFormState(getAIDiagnosis, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Diagnosis Failed',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <>
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <DiagnosisForm formAction={formAction} />
          <DiagnosisResult state={state} />
        </div>
      </main>
    </>
  );
}
