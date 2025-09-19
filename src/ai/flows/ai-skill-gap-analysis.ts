// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Provides AI-powered suggestions for skills to learn based on user's input.
 *
 * - analyzeSkillGap - A function that analyzes the skill gap based on user input.
 * - SkillGapAnalysisInput - The input type for the analyzeSkillGap function.
 * - SkillGapAnalysisOutput - The return type for the analyzeSkillGap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  currentSkills: z
    .string()
    .describe('A comma-separated list of the user\'s current skills.'),
  careerGoal: z.string().describe('The user\'s desired career goal.'),
});

export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapAnalysisOutputSchema = z.object({
  suggestedSkills: z
    .string()
    .describe(
      'A comma-separated list of skills the user should learn to improve their career prospects and reach their career goal.'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of why the suggested skills are relevant to the user\'s career goal, given the user\'s current skills.'
    ),
});

export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

export async function analyzeSkillGap(
  input: SkillGapAnalysisInput
): Promise<SkillGapAnalysisOutput> {
  return analyzeSkillGapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  prompt: `You are a career advisor. A user will provide their current skills and career goal. You will respond with a list of suggested skills to learn to improve their career prospects and reach their career goal.

User's Current Skills: {{{currentSkills}}}
User's Career Goal: {{{careerGoal}}}

Respond with a comma-separated list of skills the user should learn, and an explanation of why those skills are important.

Skills: {{suggestedSkills}}
Explanation: {{reasoning}}`,
});

const analyzeSkillGapFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
