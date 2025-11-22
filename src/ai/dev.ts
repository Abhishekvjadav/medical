import { config } from 'dotenv';
config();

import '@/ai/flows/reasoned-confidence-score.ts';
import '@/ai/flows/ai-diagnosis-with-confidence.ts';
import '@/ai/flows/upload-image-and-get-diagnosis.ts';