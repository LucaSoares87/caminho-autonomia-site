import { NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validators";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = waitlistSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: parsed.error.flatten() }, { status: 400 });
  }

  // MVP: aqui você pode integrar com Google Sheets/Airtable/webhook.
  return NextResponse.json({ ok: true }, { status: 200 });
}
