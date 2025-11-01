import cron from "node-cron";
import { updateUsers } from "../controllers/user.controller.js";

export const startUpdateUsersCron = () => {
  cron.schedule("0 0 * * *", async () => {
    console.log(`[CRON] running update job at ${new Date().toISOString()}`);
    try {
      await updateUsers(
        { },
        {
          status: (code) => ({
            json: (data) => console.log(`[CRON] updateUsers response:`, code, data)
          })
        }
      );
    } catch (error) {
      console.error("[CRON] failed to update users.", error);
    }
  });
}