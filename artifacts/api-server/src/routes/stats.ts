import { Router, type IRouter } from "express";
import { db, connectionSessionsTable } from "@workspace/db";
import {
  GetStatsResponse,
  ListConnectionHistoryResponse,
} from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (_req, res): Promise<void> => {
  const sessions = await db.select().from(connectionSessionsTable);

  const totalDownloadBytes = sessions.reduce((acc, s) => acc + s.downloadBytes, 0);
  const totalUploadBytes = sessions.reduce((acc, s) => acc + s.uploadBytes, 0);
  const totalSessionSeconds = sessions.reduce((acc, s) => acc + s.durationSeconds, 0);
  const sessionsCount = sessions.length;

  const countryCounts = new Map<string, number>();
  const protocolCounts = new Map<string, number>();

  for (const s of sessions) {
    countryCounts.set(s.country, (countryCounts.get(s.country) ?? 0) + 1);
    protocolCounts.set(s.protocol, (protocolCounts.get(s.protocol) ?? 0) + 1);
  }

  let mostUsedCountry: string | null = null;
  let maxCountryCount = 0;
  for (const [country, count] of countryCounts) {
    if (count > maxCountryCount) {
      mostUsedCountry = country;
      maxCountryCount = count;
    }
  }

  let favoriteProtocol: string | null = null;
  let maxProtocolCount = 0;
  for (const [protocol, count] of protocolCounts) {
    if (count > maxProtocolCount) {
      favoriteProtocol = protocol;
      maxProtocolCount = count;
    }
  }

  res.json(
    GetStatsResponse.parse({
      totalDownloadBytes,
      totalUploadBytes,
      totalSessionSeconds,
      sessionsCount,
      mostUsedCountry,
      favoriteProtocol,
    })
  );
});

router.get("/stats/history", async (_req, res): Promise<void> => {
  const sessions = await db
    .select()
    .from(connectionSessionsTable)
    .orderBy(desc(connectionSessionsTable.connectedAt));

  res.json(ListConnectionHistoryResponse.parse(sessions));
});

export default router;
