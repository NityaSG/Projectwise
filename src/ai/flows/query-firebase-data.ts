'use server';

/**
 * @fileOverview An AI agent that translates natural language queries into Firebase queries and retrieves the data.
 *
 * - queryFirebaseData - A function that handles the query process.
 * - QueryFirebaseDataInput - The input type for the queryFirebaseData function.
 * - QueryFirebaseDataOutput - The return type for the queryFirebaseData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QueryFirebaseDataInputSchema = z.object({
  query: z.string().describe('The natural language query about the project data.'),
});
export type QueryFirebaseDataInput = z.infer<typeof QueryFirebaseDataInputSchema>;

const QueryFirebaseDataOutputSchema = z.object({
  firebaseQuery: z.string().describe('The Firebase query generated from the natural language query.'),
  results: z.string().describe('The results from the Firebase query.'),
});
export type QueryFirebaseDataOutput = z.infer<typeof QueryFirebaseDataOutputSchema>;

export async function queryFirebaseData(input: QueryFirebaseDataInput): Promise<QueryFirebaseDataOutput> {
  return queryFirebaseDataFlow(input);
}

const queryFirebaseDataPrompt = ai.definePrompt({
  name: 'queryFirebaseDataPrompt',
  input: {schema: QueryFirebaseDataInputSchema},
  output: {schema: QueryFirebaseDataOutputSchema},
  prompt: `You are an AI assistant that translates natural language queries into Firebase queries.

  Translate the following natural language query into a Firebase query:
  {{query}}

  Return the Firebase query and the results from the query.
  `,
  tools: [],
});

const queryFirebaseDataFlow = ai.defineFlow(
  {
    name: 'queryFirebaseDataFlow',
    inputSchema: QueryFirebaseDataInputSchema,
    outputSchema: QueryFirebaseDataOutputSchema,
  },
  async input => {
    const {output} = await queryFirebaseDataPrompt(input);
    // TODO: Actually connect to firebase and execute the query.
    // This is just a placeholder.
    return {
      firebaseQuery: output!.firebaseQuery,
      results: 'PLACEHOLDER - Firebase query results will be shown here.',
    };
  }
);
