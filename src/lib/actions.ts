'use server';

import { validateMangroveReport, ValidateMangroveReportOutput } from '@/ai/flows/validate-mangrove-report';
import { z } from 'zod';
import { addIncident, updateUserPoints } from './data';
import { revalidatePath } from 'next/cache';

const reportSchema = z.object({
  type: z.enum(['Cutting', 'Dumping', 'Pollution', 'Other']),
  description: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  photoDataUri: z.string(),
});

type ReportInput = z.infer<typeof reportSchema>;

export async function submitIncidentReport(
  input: ReportInput
): Promise<ValidateMangroveReportOutput> {
  const validatedInput = reportSchema.parse(input);

  // In a real app, you would fetch real satellite data.
  const mockSatelliteData = `Mock satellite data for coordinates: ${validatedInput.latitude}, ${validatedInput.longitude}. Clear skies, moderate vegetation index.`;
  
  const validationResult = await validateMangroveReport({
    ...validatedInput,
    satelliteData: mockSatelliteData,
  });

  // For demo purposes, we add the incident even if rejected to show on map, but only give points if valid.
  // In a real app, you might have different logic.
  const incidentData = {
    ...validatedInput,
    photoUrl: validatedInput.photoDataUri, // For demo, using data URI directly.
    status: validationResult.isValid ? 'validated' : 'rejected',
    validationReason: validationResult.validationReason,
  };
  
  // A mock user ID. In a real app, this would come from the session.
  const userId = 'user-1'; 

  addIncident(incidentData, userId);
  
  if (validationResult.isValid) {
    // Award points for valid reports
    updateUserPoints(userId, 10);
  }

  // Revalidate paths to show new data
  revalidatePath('/');
  revalidatePath('/profile');
  revalidatePath('/leaderboard');
  
  return validationResult;
}
