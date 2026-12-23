import { NextResponse } from "next/server";
import { pratikBilgiler } from "../../../data/pratikBilgiler";

export function GET() {
  return NextResponse.json({
    ok: true,
    data: { ...pratikBilgiler, generatedAt: new Date().toISOString() },
  });
}
