'use server';

/**
 * @fileOverview AI-powered career path builder.
 *
 * - generateCareerRoadmap - A function that generates a personalized career roadmap.
 * - CareerRoadmapInput - The input type for the generateCareerRoadmap function.
 * - CareerRoadmapOutput - The return type for the generateCareerRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerRoadmapInputSchema = z.object({
  chosenCareerPath: z
    .string()
    .describe('The user-selected career path for which to generate a roadmap.'),
  userSkills: z.array(z.string()).optional().describe('The user current skills.'),
});
export type CareerRoadmapInput = z.infer<typeof CareerRoadmapInputSchema>;

const CareerRoadmapOutputSchema = z.object({
  roadmapSteps: z
    .array(z.string())
    .describe('A list of steps to guide the user toward their career goals.'),
  suggestedSkills: z
    .array(z.string())
    .describe('Skills to learn to reach career goals.'),
});
export type CareerRoadmapOutput = z.infer<typeof CareerRoadmapOutputSchema>;

export async function generateCareerRoadmap(input: CareerRoadmapInput): Promise<CareerRoadmapOutput> {
  return generateCareerRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerRoadmapPrompt',
  input: {schema: CareerRoadmapInputSchema},
  output: {schema: CareerRoadmapOutputSchema},
  prompt: `You are an expert career counselor. Generate a personalized career roadmap for a user based on their chosen career path and current skills.

Chosen Career Path: {{{chosenCareerPath}}}

{{#if userSkills}}
Current Skills:
{{#each userSkills}}
- {{{this}}}
{{/each}}
{{else}}
No skills listed.
{{/if}}

Roadmap Steps: A list of actionable steps to guide the user toward their career goals. This should be very detailed and comprehensive.

Suggested Skills: Skills the user should learn in order to reach their career goals. Focus on specific technologies, methodologies, and soft skills.

Format the output in a way that is easy to read and follow.
`,
});

const generateCareerRoadmapFlow = ai.defineFlow(
  {
    name: 'generateCareerRoadmapFlow',
    inputSchema: CareerRoadmapInputSchema,
    outputSchema: CareerRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
