import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Stripe webhook nao implementado (Sprint 4)" },
    { status: 501 },
  );
}
