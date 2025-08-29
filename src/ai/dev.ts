import { config } from 'dotenv';
config();

import '@/ai/flows/validate-mangrove-report.ts';
import '@/ai/flows/summarize-weekly-incidents.ts';