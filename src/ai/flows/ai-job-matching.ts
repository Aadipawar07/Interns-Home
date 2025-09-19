'use server';

/**
 * @fileOverview This file defines the AI job matching flow.
 *
 * It takes user profile and preferences as input and returns a list of relevant job opportunities.
 *
 * @fileOverview AI-powered job matching flow.
 * Implements:
 * - aiJobMatching - A function that handles the job matching process.
 * - AIJobMatchingInput - The input type for the aiJobMatching function.
 * - AIJobMatchingOutput - The return type for the aiJobMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIJobMatchingInputSchema = z.object({
  userProfile: z
    .string()
    .describe('A detailed description of the user profile, including skills, experience, and education.'),
  jobPreferences: z
    .string()
    .describe('The job preferences of the user, including desired job titles, industries, and locations.'),
});
export type AIJobMatchingInput = z.infer<typeof AIJobMatchingInputSchema>;

const AIJobMatchingOutputSchema = z.object({
  jobOpportunities: z
    .array(z.string())
    .describe('A list of relevant job opportunities based on the user profile and preferences.'),
});
export type AIJobMatchingOutput = z.infer<typeof AIJobMatchingOutputSchema>;

export async function aiJobMatching(input: AIJobMatchingInput): Promise<AIJobMatchingOutput> {
  return aiJobMatchingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiJobMatchingPrompt',
  input: {schema: AIJobMatchingInputSchema},
  output: {schema: AIJobMatchingOutputSchema},
  prompt: `You are an AI-powered job matching expert. You will receive a user profile and their job preferences, and you will return a list of relevant job opportunities.

User Profile: {{{userProfile}}}
Job Preferences: {{{jobPreferences}}}

Based on the user profile and job preferences, provide a list of job opportunities that are most relevant to the user.

Job Opportunities:`,
});

const aiJobMatchingFlow = ai.defineFlow(
  {
    name: 'aiJobMatchingFlow',
    inputSchema: AIJobMatchingInputSchema,
    outputSchema: AIJobMatchingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
