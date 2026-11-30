import { NextResponse } from "next/server";

const apiBase = (process.env.RAINY_API_BASE_URL || "http://127.0.0.1:3001").replace(/\/$/, "");

export async function GET(request: Request) {
  try {
    const limit = new URL(request.url).searchParams.get("limit") || "5";
    const response = await fetch(`${apiBase}/api/public/deals?limit=${encodeURIComponent(limit)}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ success: false, error: "Deal history is temporarily unavailable." }, { status: 503 });
  }
}
