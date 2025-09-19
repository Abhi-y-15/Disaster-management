'use server';

/**
 * @fileOverview Generates a personalized study guide based on quiz performance and learning needs.
 *
 * - generatePersonalizedStudyGuide - A function that generates the personalized study guide.
 * - PersonalizedStudyGuideInput - The input type for the generatePersonalizedStudyGuide function.
 * - PersonalizedStudyGuideOutput - The return type for the generatePersonalizedStudyGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStudyGuideInputSchema = z.object({
  quizScores: z
    .record(z.string(), z.number())
    .describe('A map of disaster types to quiz scores (0-100).'),
  learningNeeds: z
    .string()
    .describe(
      'A description of the specific areas where the student needs help.'
    ),
});
export type PersonalizedStudyGuideInput = z.infer<
  typeof PersonalizedStudyGuideInputSchema
>;

const PersonalizedStudyGuideOutputSchema = z.object({
  studyGuide: z.string().describe('The personalized study guide content.'),
});
export type PersonalizedStudyGuideOutput = z.infer<
  typeof PersonalizedStudyGuideOutputSchema
>;

export async function generatePersonalizedStudyGuide(
  input: PersonalizedStudyGuideInput
): Promise<PersonalizedStudyGuideOutput> {
  return personalizedStudyGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStudyGuidePrompt',
  input: {schema: PersonalizedStudyGuideInputSchema},
  output: {schema: PersonalizedStudyGuideOutputSchema},
  prompt: `You are an expert educator specializing in disaster preparedness.

  Based on the student's quiz scores and learning needs, create a personalized study guide.

  Quiz Scores: {{{quizScores}}}
  Learning Needs: {{{learningNeeds}}}

  Study Guide:
  `,
});

const personalizedStudyGuideFlow = ai.defineFlow(
  {
    name: 'personalizedStudyGuideFlow',
    inputSchema: PersonalizedStudyGuideInputSchema,
    outputSchema: PersonalizedStudyGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
