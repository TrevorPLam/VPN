import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, accountTable } from "@workspace/db";
import {
  UpdateAccountBody,
  GetAccountResponse,
  UpdateAccountResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

async function getOrCreateAccount() {
  const [existing] = await db.select().from(accountTable).limit(1);
  if (existing) return existing;
  const [created] = await db
    .insert(accountTable)
    .values({
      email: "user@nordshield.io",
      name: "Alex Johnson",
      plan: "pro",
      planExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      dataLimitBytes: null,
      dataUsedBytes: 0,
      maxDevices: 6,
      devicesConnected: 0,
    })
    .returning();
  return created;
}

router.get("/account", async (_req, res): Promise<void> => {
  const account = await getOrCreateAccount();
  res.json(GetAccountResponse.parse(account));
});

router.patch("/account", async (req, res): Promise<void> => {
  const parsed = UpdateAccountBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const account = await getOrCreateAccount();

  const [updated] = await db
    .update(accountTable)
    .set(parsed.data)
    .where(eq(accountTable.id, account.id))
    .returning();

  res.json(UpdateAccountResponse.parse(updated));
});

export default router;
