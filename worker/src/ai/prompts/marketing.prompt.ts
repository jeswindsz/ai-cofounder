export const marketingPrompt = (idea: any) => `
Create go-to-market strategy:

Idea: ${idea.title}

Return STRICT JSON:
{
  "channels": string[],
  "growthHacks": string[],
  "positioning": string
}
`;