'use server';
/**
 * @fileOverview An AI experiment flow for generating images from text prompts.
 *
 * - generateImageExperiment - A function that handles the image generation process.
 * - GenerateImageInput - The input type for the generateImageExperiment function.
 * - GenerateImageOutput - The return type for the generateImageExperiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageInputSchema = z.object({
  prompt: z.string().describe('A text description for the image to be generated.'),
});
export type GenerateImageInput = z.infer<typeof GenerateImageInputSchema>;

const GenerateImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateImageOutput = z.infer<typeof GenerateImageOutputSchema>;

const aiToolInteractionFlow = ai.defineFlow(
  {
    name: 'aiToolInteractionFlow',
    inputSchema: GenerateImageInputSchema,
    outputSchema: GenerateImageOutputSchema,
  },
  async (input) => {
    const {prompt} = input;

    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: prompt,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image or retrieve its URL.');
    }

    return {
      imageUrl: media.url,
    };
  }
);

export async function generateImageExperiment(input: GenerateImageInput): Promise<GenerateImageOutput> {
  return aiToolInteractionFlow(input);
}
