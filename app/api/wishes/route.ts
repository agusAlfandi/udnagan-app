import { Redis } from "@upstash/redis";
import { connection } from "next/server";
import { parseWishInput, type Wish } from "@/lib/wishes";

const WISHES_KEY = "rsvp:wishes";

/** null jika environment variable Upstash belum dipasang. */
function getRedis() {
  // Nama variabel tergantung cara integrasi dipasang di Vercel.
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? new Redis({ url, token }) : null;
}

function notConfigured() {
  console.error("Upstash Redis belum terhubung: environment variable kosong.");
  return Response.json({ error: "Database belum terhubung." }, { status: 503 });
}

export async function GET() {
  // Selalu jalan per permintaan, jangan dibekukan saat build.
  await connection();
  const redis = getRedis();
  if (!redis) return notConfigured();

  try {
    return Response.json(await redis.lrange<Wish>(WISHES_KEY, 0, -1));
  } catch (error) {
    console.error("Gagal mengambil ucapan:", error);
    return Response.json({ error: "Gagal memuat ucapan." }, { status: 502 });
  }
}

export async function POST(request: Request) {
  const input = parseWishInput(await request.json().catch(() => null));
  if (!input) {
    return Response.json({ error: "Data ucapan tidak valid." }, { status: 400 });
  }
  const redis = getRedis();
  if (!redis) return notConfigured();

  const wish: Wish = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };
  try {
    await redis.lpush(WISHES_KEY, wish); // terbaru di urutan pertama
    return Response.json(wish, { status: 201 });
  } catch (error) {
    console.error("Gagal menyimpan ucapan:", error);
    return Response.json({ error: "Gagal menyimpan ucapan." }, { status: 502 });
  }
}
