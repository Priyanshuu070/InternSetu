'use server';

/**
 * @fileOverview A skill gap analysis AI agent.
 *
 * - analyzeSkillGaps - A function that handles the skill gap analysis process.
 * - SkillGapAnalysisInput - The input type for the analyzeSkillGaps function.
 * - SkillGapAnalysisOutput - The return type for the analyzeSkillGaps function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  candidateProfile: z
    .string()
    .describe('A description of the candidate profile, including skills and experience.'),
  targetInternships: z
    .string()
    .describe('A description of the target internships, including required skills and experience.'),
});
export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapAnalysisOutputSchema = z.object({
  skillGaps: z
    .string()
    .describe('A description of the skill gaps between the candidate profile and the target internships.'),
  recommendations: z
    .string()
    .describe('Recommendations for the candidate to improve their skills and experience.'),
});
export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

export async function analyzeSkillGaps(input: SkillGapAnalysisInput): Promise<SkillGapAnalysisOutput> {
  return analyzeSkillGapsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  model: googleAI.model('gemini-1.5-flash'),
  prompt: `You are a career advisor specializing in identifying skill gaps for students and providing actionable recommendations. Your goal is to help the student understand what skills they are missing for a specific job and what they can do to acquire those skills.

Analyze the provided candidate profile against the target internship description.
1.  **Identify Skill Gaps:** Clearly list the key skills and qualifications mentioned in the internship description that are missing from the candidate's profile. Be specific. For example, instead of "more experience," say "missing experience with React Hooks and state management."
2.  **Provide Actionable Recommendations:** For each identified gap, provide a list of concrete, actionable recommendations. These should be practical steps the student can take. Examples include: "Take a specific online course on Coursera for 'Advanced React Patterns'", "Build a small project that uses the Twitter API to demonstrate API integration skills", or "Contribute to an open-source project that uses TypeScript."

Candidate Profile:
{{{candidateProfile}}}

Target Internship:
{{{targetInternships}}}
`,
});

const analyzeSkillGapsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapsFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
