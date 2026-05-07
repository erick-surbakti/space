'use server';
/**
 * @fileOverview A Genkit flow that acts as a technical architect, creating project ideas.
 *
 * - generateProjectBlueprint - A function that creates a technical project concept.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProjectBlueprintInputSchema = z.object({
  topic: z.string().describe('A general area of interest (e.g., "climate tech", "gaming", "productivity").'),
});
export type ProjectBlueprintInput = z.infer<typeof ProjectBlueprintInputSchema>;

const ProjectBlueprintOutputSchema = z.object({
  title: z.string().describe('A catchy name for the project.'),
  description: z.string().describe('A high-level description of what the project does.'),
  techStack: z.array(z.string()).describe('Recommended technologies to use.'),
  keyFeatures: z.array(z.string()).describe('3-5 core features of the MVP.'),
  visualPrompt: z.string().describe('A detailed prompt to generate a visual representation of this project.'),
});
export type ProjectBlueprintOutput = z.infer<typeof ProjectBlueprintOutputSchema>;

const projectArchitectPrompt = ai.definePrompt({
  name: 'projectArchitectPrompt',
  input: { schema: ProjectBlueprintInputSchema },
  output: { schema: ProjectBlueprintOutputSchema },
  prompt: `You are a Senior Solutions Architect. 
Given a topic: "{{{topic}}}", create a unique, innovative software project blueprint.
Focus on modern engineering patterns (serverless, edge, AI integration).
Provide a "visualPrompt" that describes a futuristic UI or technical concept for this project, suitable for an image generator.`,
});

const projectArchitectFlow = ai.defineFlow(
  {
    name: 'projectArchitectFlow',
    inputSchema: ProjectBlueprintInputSchema,
    outputSchema: ProjectBlueprintOutputSchema,
  },
  async (input) => {
    const { output } = await projectArchitectPrompt(input);
    if (!output) throw new Error('Failed to generate blueprint');
    return output;
  }
);

export async function generateProjectBlueprint(input: ProjectBlueprintInput): Promise<ProjectBlueprintOutput> {
  return projectArchitectFlow(input);
}
