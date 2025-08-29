'use server';
/**
 * @fileOverview AI flow for summarizing weekly incident reports.
 *
 * - summarizeWeeklyIncidents - A function that triggers the summarization flow.
 * - SummarizeWeeklyIncidentsInput - The input type for the summarizeWeeklyIncidents function (currently empty).
 * - SummarizeWeeklyIncidentsOutput - The return type for the summarizeWeeklyIncidents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeWeeklyIncidentsInputSchema = z.object({});
export type SummarizeWeeklyIncidentsInput = z.infer<typeof SummarizeWeeklyIncidentsInputSchema>;

const SummarizeWeeklyIncidentsOutputSchema = z.object({
  summary: z.string().describe('A summary of the validated incident types and locations for the week.'),
});
export type SummarizeWeeklyIncidentsOutput = z.infer<typeof SummarizeWeeklyIncidentsOutputSchema>;

export async function summarizeWeeklyIncidents(
  input: SummarizeWeeklyIncidentsInput
): Promise<SummarizeWeeklyIncidentsOutput> {
  return summarizeWeeklyIncidentsFlow(input);
}

const summarizeWeeklyIncidentsPrompt = ai.definePrompt({
  name: 'summarizeWeeklyIncidentsPrompt',
  input: {schema: SummarizeWeeklyIncidentsInputSchema},
  output: {schema: SummarizeWeeklyIncidentsOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing weekly incident reports related to mangrove forests.

  Your goal is to provide a concise and informative summary of the validated incident types and their locations.

  Here are the validated incident reports for the week:
  {{incidents}}

  Based on these reports, provide a summary of the key incident types and locations, highlighting any trends or patterns.
  Keep the summary brief and easy to understand for authorities who need to allocate resources effectively.
  Make sure to list the incident types and the locations where they occurred, also provide a count of how many times each incident occurred.
  If there are no incidents, state that there were no incidents to report this week.
  `,
});

const summarizeWeeklyIncidentsFlow = ai.defineFlow(
  {
    name: 'summarizeWeeklyIncidentsFlow',
    inputSchema: SummarizeWeeklyIncidentsInputSchema,
    outputSchema: SummarizeWeeklyIncidentsOutputSchema,
  },
  async input => {
    // Fetch the weekly incident data here.
    // For now, we'll use mock data.
    const incidents = [
      {type: 'Cutting', location: 'Location A'},
      {type: 'Dumping', location: 'Location B'},
      {type: 'Cutting', location: 'Location A'},
    ];

    // Format the incident data for the prompt.
    const formattedIncidents = incidents
      .map(incident => `- Type: ${incident.type}, Location: ${incident.location}`)
      .join('\n');

    const {output} = await summarizeWeeklyIncidentsPrompt({
      ...input,
      incidents: formattedIncidents,
    });
    return output!;
  }
);
