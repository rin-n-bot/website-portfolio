import { NextResponse } from "next/server";

const URL = process.env.KV_REST_API_URL;
const TOKEN = process.env.KV_REST_API_TOKEN;
const KEY = "portfolio:visitors";

async function redisCommand(command: "GET" | "INCR") {
  if (!URL || !TOKEN) return null;

  const res = await fetch(`${URL}/${command}/${KEY}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = await res.json();
  return typeof data.result === "number" ? data.result : Number(data.result);
}

export async function GET() {
  const count = await redisCommand("GET");
  return NextResponse.json({ count: count ?? 0 });
}

export async function POST() {
  const count = await redisCommand("INCR");
  return NextResponse.json({ count: count ?? 0 });
}