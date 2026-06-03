import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const callAI = async (prompt: string) => {

  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",

    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],

    temperature: 0.7,
  });

  return response.choices[0].message.content;
};