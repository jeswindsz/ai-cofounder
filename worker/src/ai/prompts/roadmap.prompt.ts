export const roadmapPrompt = (idea: any) => `
Create a startup roadmap (6 months):

Idea: ${idea.title}

Return STRICT JSON:
{
  "phase1": string[],
  "phase2": string[],
  "phase3": string[]
}
`;