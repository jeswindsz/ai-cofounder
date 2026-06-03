import { Worker } from "bullmq";
import connection from "../config/redis";

const worker = new Worker(
  "startup-analysis",
  async (job) => {
    console.log(job.data);
  },
  {
    connection,
  }
);

export default worker;