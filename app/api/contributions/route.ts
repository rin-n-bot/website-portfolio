import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

let lastKnownData: Record<string, unknown> | null = null;

export async function GET() {
  try {
    const res = await fetch(
      "https://github-contributions-api.jogruber.de/v4/rin-n-bot?y=last",
      { cache: "no-store" }
    );

    if (!res.ok) {
      if (lastKnownData) {
        return NextResponse.json({ ...lastKnownData, fallback: true });
      }
      return NextResponse.json({ error: "Failed to fetch" }, { status: 502 });
    }

    const data = await res.json();
    lastKnownData = data;
    return NextResponse.json({ ...data, fallback: false });
  } catch {
    if (lastKnownData) {
      return NextResponse.json({ ...lastKnownData, fallback: true });
    }
    return NextResponse.json(
      { error: "Error fetching contributions" },
      { status: 500 }
    );
  }
}