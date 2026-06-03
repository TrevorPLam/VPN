import { Router, type IRouter } from "express";
import { ilike, or, eq } from "drizzle-orm";
import { db, serversTable } from "@workspace/db";
import {
  ListServersQueryParams,
  ListServersResponse,
  GetServerParams,
  GetServerResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/servers", async (req, res): Promise<void> => {
  const query = ListServersQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  let rows = await db.select().from(serversTable);

  if (query.data.country) {
    rows = rows.filter(
      (s) => s.countryCode.toLowerCase() === query.data.country!.toLowerCase() ||
             s.country.toLowerCase() === query.data.country!.toLowerCase()
    );
  }

  if (query.data.search) {
    const term = query.data.search.toLowerCase();
    rows = rows.filter(
      (s) =>
        s.name.toLowerCase().includes(term) ||
        s.country.toLowerCase().includes(term) ||
        s.city.toLowerCase().includes(term)
    );
  }

  res.json(ListServersResponse.parse(rows));
});

router.get("/servers/countries", async (_req, res): Promise<void> => {
  const servers = await db.select().from(serversTable);

  const countryMap = new Map<string, { code: string; name: string; count: number; flagEmoji: string }>();

  const flagEmoji = (code: string): string => {
    return code
      .toUpperCase()
      .split("")
      .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
      .join("");
  };

  for (const s of servers) {
    if (!countryMap.has(s.countryCode)) {
      countryMap.set(s.countryCode, {
        code: s.countryCode,
        name: s.country,
        count: 0,
        flagEmoji: flagEmoji(s.countryCode),
      });
    }
    countryMap.get(s.countryCode)!.count++;
  }

  const countries = Array.from(countryMap.values()).map((c) => ({
    code: c.code,
    name: c.name,
    serverCount: c.count,
    flagEmoji: c.flagEmoji,
  }));

  res.json(countries);
});

router.get("/servers/:serverId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.serverId) ? req.params.serverId[0] : req.params.serverId;
  const params = GetServerParams.safeParse({ serverId: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [server] = await db.select().from(serversTable).where(eq(serversTable.id, params.data.serverId));

  if (!server) {
    res.status(404).json({ error: "Server not found" });
    return;
  }

  res.json(GetServerResponse.parse(server));
});

export default router;
