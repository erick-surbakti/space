'use server';
/**
 * @fileOverview A Genkit flow for generating an AI summary or key takeaways for a given blog post.
 *
 * - generateBlogPostAISummary - A function that handles the blog post summary generation process.
 * - BlogPostAISummaryInput - The input type for the generateBlogPostAISummary function.
 * - BlogPostAISummaryOutput - The return type for the generateBlogPostAISummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BlogPostAISummaryInputSchema = z.object({
  blogContent: z
    .string()
    .describe('The full content of the blog post to be summarized.'),
});
export type BlogPostAISummaryInput = z.infer<typeof BlogPostAISummaryInputSchema>;

const BlogPostAISummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise AI-generated summary of the blog post, including key takeaways.'),
});
export type BlogPostAISummaryOutput = z.infer<typeof BlogPostAISummaryOutputSchema>;

export async function generateBlogPostAISummary(
  input: BlogPostAISummaryInput
): Promise<BlogPostAISummaryOutput> {
  return blogPostAISummaryFlow(input);
}

const blogPostAISummaryPrompt = ai.definePrompt({
  name: 'blogPostAISummaryPrompt',
  input: {schema: BlogPostAISummaryInputSchema},
  output: {schema: BlogPostAISummaryOutputSchema},
  prompt: `Summarize the following blog post content and provide key takeaways.
The summary should be concise and capture the main points, allowing a reader to quickly understand the article's essence.

Blog Post Content:
```
{{{blogContent}}}
```
`,
});

const blogPostAISummaryFlow = ai.defineFlow(
  {
    name: 'blogPostAISummaryFlow',
    inputSchema: BlogPostAISummaryInputSchema,
    outputSchema: BlogPostAISummaryOutputSchema,
  },
  async input => {
    const {output} = await blogPostAISummaryPrompt(input);
    return output!;
  }
);
