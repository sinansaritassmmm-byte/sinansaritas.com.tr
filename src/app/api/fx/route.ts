import { NextResponse } from "next/server";
import { GET as getTcmb } from "../tcmb/route";

export async function GET() {
  try {
    const r = await getTcmb();

    if (!r.ok) {
      return NextResponse.json(
        { ok: false, error: "FX kaynak hatası" },
        { status: 502, headers: { "Cache-Control": "no-store" } }
      );
    }

    const j = await r.json();

    return NextResponse.json(j, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Sunucu hatası" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
