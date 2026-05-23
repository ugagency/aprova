import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Exportacao de PDF nao implementada (Sprint 3)" },
    { status: 501 },
  );
}
