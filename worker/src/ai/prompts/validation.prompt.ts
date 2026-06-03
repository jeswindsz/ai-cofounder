export const validationPrompt = (idea: any) => `
You are a startup analyst.

Analyze this idea:
Title: ${idea.title}
Description: ${idea.description}
Industry: ${idea.industry}
Target Audience: ${idea.targetAudience}

Return STRICT JSON:
{
  "score": number (0-100),
  "strengths": string[],
  "weaknesses": string[],
  "risks": string[],
  "summary": string
}
`;