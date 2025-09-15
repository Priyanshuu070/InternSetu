'use server';

/**
 * @fileOverview A resume parsing AI agent.
 *
 * - parseResume - A function that handles parsing resume text.
 * - ResumeParserInput - The input type for the parseResume function.
 * - ResumeParserOutput - The return type for the parseResume function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const ResumeParserInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The full text content of a user\'s resume.'),
});
export type ResumeParserInput = z.infer<typeof ResumeParserInputSchema>;

const ResumeParserOutputSchema = z.object({
  skills: z
    .string()
    .describe('A comma-separated list of skills extracted from the resume. e.g. "React, Node.js, Python"'),
  education: z
    .string()
    .describe('A summary of the candidate\'s education and work experience extracted from the resume.'),
});
export type ResumeParserOutput = z.infer<typeof ResumeParserOutputSchema>;

export async function parseResume(input: ResumeParserInput): Promise<ResumeParserOutput> {
  return resumeParserFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resumeParserPrompt',
  input: {schema: ResumeParserInputSchema},
  output: {schema: ResumeParserOutputSchema},
  model: googleAI.model('gemini-1.5-flash'),
  prompt: `You are an expert resume parser. Your task is to extract structured information from the provided resume text.

- Extract the candidate's skills and list them as a comma-separated string.
- Summarize the candidate's education and work experience into a concise paragraph.

Resume Text:
{{{resumeText}}}
`,
});

const resumeParserFlow = ai.defineFlow(
  {
    name: 'resumeParserFlow',
    inputSchema: ResumeParserInputSchema,
    outputSchema: ResumeParserOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
