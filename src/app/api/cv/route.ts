import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cvs } from "@/lib/schema";
import { eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const guestId = request.nextUrl.searchParams.get("guestId");
  if (!guestId) {
    return NextResponse.json({ error: "guestId is required" }, { status: 400 });
  }
  if (!db) {
    return NextResponse.json([]);
  }
  try {
    const userCvs = await db.select().from(cvs).where(eq(cvs.guestId, guestId));
    return NextResponse.json(userCvs);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { guestId, templateSlug, data } = body;

    if (!guestId || !templateSlug || !data) {
      return NextResponse.json(
        { error: "guestId, templateSlug, and data are required" },
        { status: 400 }
      );
    }

    if (!db) {
      return NextResponse.json({ saved: true, message: "Saved locally" });
    }

    const newCv = await db
      .insert(cvs)
      .values({ guestId, templateSlug, data })
      .returning();

    return NextResponse.json(newCv[0]);
  } catch {
    return NextResponse.json({ saved: false });
  }
}
