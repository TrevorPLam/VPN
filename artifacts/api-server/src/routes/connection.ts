import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, connectionStateTable, connectionSessionsTable, serversTable, accountTable } from "@workspace/db";
import {
  ConnectBody,
  ConnectResponse,
  DisconnectResponse,
  GetConnectionResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

async function getOrCreateConnectionState() {
  const [existing] = await db.select().from(connectionStateTable).limit(1);
  if (existing) return existing;
  const [created] = await db.insert(connectionStateTable).values({ status: "disconnected" }).returning();
  return created;
}

router.get("/connection", async (_req, res): Promise<void> => {
  const state = await getOrCreateConnectionState();
  res.json(GetConnectionResponse.parse(state));
});

router.post("/connection/connect", async (req, res): Promise<void> => {
  const parsed = ConnectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [server] = await db.select().from(serversTable).where(eq(serversTable.id, parsed.data.serverId));
  if (!server) {
    res.status(400).json({ error: "Server not found" });
    return;
  }

  const protocol = parsed.data.protocol ?? server.protocol;
  const fakeIp = `${Math.floor(Math.random() * 200 + 10)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

  const state = await getOrCreateConnectionState();

  const [updated] = await db
    .update(connectionStateTable)
    .set({
      status: "connected",
      serverId: server.id,
      serverName: server.name,
      country: server.country,
      countryCode: server.countryCode,
      protocol,
      ip: fakeIp,
      connectedAt: new Date(),
      downloadBytes: 0,
      uploadBytes: 0,
    })
    .where(eq(connectionStateTable.id, state.id))
    .returning();

  await db.update(accountTable).set({ devicesConnected: 1 }).where(eq(accountTable.id, 1));

  res.json(ConnectResponse.parse(updated));
});

router.post("/connection/disconnect", async (req, res): Promise<void> => {
  const state = await getOrCreateConnectionState();

  if (state.status === "connected" && state.connectedAt && state.serverId) {
    const now = new Date();
    const durationSeconds = Math.floor((now.getTime() - new Date(state.connectedAt).getTime()) / 1000);
    const downloadBytes = Math.floor(Math.random() * 500_000_000 + 50_000_000);
    const uploadBytes = Math.floor(Math.random() * 100_000_000 + 10_000_000);

    await db.insert(connectionSessionsTable).values({
      serverId: state.serverId,
      serverName: state.serverName ?? "Unknown",
      country: state.country ?? "Unknown",
      countryCode: state.countryCode ?? "??",
      protocol: state.protocol ?? "WireGuard",
      connectedAt: state.connectedAt,
      disconnectedAt: now,
      downloadBytes,
      uploadBytes,
      durationSeconds,
    });

    await db.update(accountTable).set({ devicesConnected: 0 }).where(eq(accountTable.id, 1));
  }

  const [updated] = await db
    .update(connectionStateTable)
    .set({
      status: "disconnected",
      serverId: null,
      serverName: null,
      country: null,
      countryCode: null,
      protocol: null,
      ip: null,
      connectedAt: null,
      downloadBytes: 0,
      uploadBytes: 0,
    })
    .where(eq(connectionStateTable.id, state.id))
    .returning();

  res.json(DisconnectResponse.parse(updated));
});

export default router;
