'use server';

/**
 * @fileOverview An AI agent to validate mangrove incident reports using geotagged photos and satellite data.
 *
 * - validateMangroveReport - A function that validates mangrove incident reports.
 * - ValidateMangroveReportInput - The input type for the validateMangroveReport function.
 * - ValidateMangroveReportOutput - The return type for the validateMangroveReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateMangroveReportInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A geotagged photo of the incident, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the incident.'),
  latitude: z.number().describe('Latitude of the incident.'),
  longitude: z.number().describe('Longitude of the incident.'),
  satelliteData: z.string().describe('Satellite data related to the location.'),
});
export type ValidateMangroveReportInput = z.infer<typeof ValidateMangroveReportInputSchema>;

const ValidateMangroveReportOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the report is valid or not.'),
  validationReason: z
    .string()
    .describe('The reason for the validation decision.'),
});
export type ValidateMangroveReportOutput = z.infer<typeof ValidateMangroveReportOutputSchema>;

export async function validateMangroveReport(
  input: ValidateMangroveReportInput
): Promise<ValidateMangroveReportOutput> {
  return validateMangroveReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateMangroveReportPrompt',
  input: {schema: ValidateMangroveReportInputSchema},
  output: {schema: ValidateMangroveReportOutputSchema},
  prompt: `You are an expert in validating mangrove incident reports.

You will be given a photo, a description, the location coordinates, and satellite data.  Your job is to determine if the report is valid or not.

Description: {{{description}}}
Photo: {{media url=photoDataUri}}
Latitude: {{{latitude}}}
Longitude: {{{longitude}}}
Satellite Data: {{{satelliteData}}}

Based on this information, determine the isValid field and provide a validationReason.
`,
});

const validateMangroveReportFlow = ai.defineFlow(
  {
    name: 'validateMangroveReportFlow',
    inputSchema: ValidateMangroveReportInputSchema,
    outputSchema: ValidateMangroveReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
