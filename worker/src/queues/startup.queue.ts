import { Queue } from "bullmq";
import connection from "../config/redis";

export const startupQueue = new Queue(
  "startup-analysis",
  {
    connection,
  }
);