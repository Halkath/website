import { NextResponse } from "next/server";

const apiBase = (process.env.RAINY_API_BASE_URL || "http://127.0.0.1:3001").replace(/\/$/, "");

export async function GET(
  _request: Request,
  context: { params: Promise<{ dealId: string }> },
) {
  const { dealId } = await context.params;
  try {
    const response = await fetch(`${apiBase}/api/public/deals/${encodeURIComponent(dealId)}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ success: false, error: "Deal lookup is temporarily unavailable." }, { status: 503 });
  }
}
