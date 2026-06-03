import { Queue } from "bullmq";
import redis from "../config/redis";

export const reportQueue = new Queue(
  "report-generation",
  {
    connection: redis,
  }
);