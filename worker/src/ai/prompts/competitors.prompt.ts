export const competitorsPrompt = (idea: any) => `
List competitors for:

${idea.title} - ${idea.description}

Return STRICT JSON:
{
  "direct": string[],
  "indirect": string[],
  "marketGaps": string[]
}
`;