import { Worker } from "bullmq";

import prisma from "../config/prisma";
import redis from "../config/redis";

import { callAI } from "../services/ai.service";

import { validationPrompt } from "../ai/prompts/validation.prompt";
import { competitorsPrompt } from "../ai/prompts/competitors.prompt";
import { roadmapPrompt } from "../ai/prompts/roadmap.prompt";
import { marketingPrompt } from "../ai/prompts/marketing.prompt";

const extractJSON = (text: string): string => {
  text = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .replace(/\/\/.*$/gm, "")
    .trim();

  const firstBrace = text.indexOf("{");

  if (firstBrace === -1) {
    throw new Error("No JSON object found");
  }

  let braceCount = 0;
  let endIndex = -1;

  for (let i = firstBrace; i < text.length; i++) {
    if (text[i] === "{") braceCount++;
    if (text[i] === "}") braceCount--;

    if (braceCount === 0) {
      endIndex = i;
      break;
    }
  }

  if (endIndex === -1) {
    throw new Error("Malformed JSON");
  }

  return text.slice(firstBrace, endIndex + 1);
};

const parseAIResponse = (
  label: string,
  response: string
) => {
  try {
    const cleaned = extractJSON(response);

    console.log(
      `\n========== ${label} CLEANED JSON ==========\n`
    );

    console.log(cleaned);

    return JSON.parse(cleaned);

  } catch (error) {

    console.error(
      `\n========== ${label} PARSE ERROR ==========\n`
    );

    console.log(response);

    throw error;
  }
};

export const reportWorker = new Worker(
  "report-generation",

  async (job) => {
    try {

      const { startupIdeaId } = job.data;

      console.log(
        "Worker processing:",
        startupIdeaId
      );

      const idea =
        await prisma.startupIdea.findUnique({
          where: {
            id: startupIdeaId,
          },
        });

      if (!idea) {
        throw new Error("Idea not found");
      }

      const user =
        await prisma.user.findUnique({
          where: {
            id: idea.userId,
          },
        });

      if (!user) {
        throw new Error("User not found");
      }

      const [
        validationRes,
        competitorsRes,
        roadmapRes,
        marketingRes,
      ] = await Promise.all([
        callAI(validationPrompt(idea)),
        callAI(competitorsPrompt(idea)),
        callAI(roadmapPrompt(idea)),
        callAI(marketingPrompt(idea)),
      ]);

      console.log(
        "\n========== RAW AI RESPONSES ==========\n"
      );

      console.log(
        "\nVALIDATION RESPONSE:\n",
        validationRes
      );

      console.log(
        "\nCOMPETITORS RESPONSE:\n",
        competitorsRes
      );

      console.log(
        "\nROADMAP RESPONSE:\n",
        roadmapRes
      );

      console.log(
        "\nMARKETING RESPONSE:\n",
        marketingRes
      );

      const validation =
        parseAIResponse(
          "VALIDATION",
          validationRes || "{}"
        );

      const competitors =
        parseAIResponse(
          "COMPETITORS",
          competitorsRes || "{}"
        );

      const roadmap =
        parseAIResponse(
          "ROADMAP",
          roadmapRes || "{}"
        );

      const marketing =
        parseAIResponse(
          "MARKETING",
          marketingRes || "{}"
        );

      await prisma.report.create({
        data: {
          startupIdeaId,

          validation,
          competitors,
          roadmap,
          marketing,

          score:
            Number(validation?.score) || 0,
        },
      });

      await prisma.user.update({
        where: {
          id: user.id,
        },
        data: {
          credits: {
            decrement: 1,
          },
        },
      });

      await prisma.startupIdea.update({
        where: {
          id: startupIdeaId,
        },
        data: {
          status: "completed",
        },
      });

      console.log(
        "Report generated:",
        startupIdeaId
      );

    } catch (error) {

      console.error(
        "Worker failed:",
        error
      );

      const startupIdeaId =
        job.data.startupIdeaId;

      try {

        await prisma.startupIdea.update({
          where: {
            id: startupIdeaId,
          },
          data: {
            status: "failed",
          },
        });

      } catch (dbError) {

        console.error(
          "Failed updating idea status:",
          dbError
        );
      }
    }
  },

  {
    connection: redis,
  }
);

console.log(
  "Report worker running..."
);