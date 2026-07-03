import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { templates } from "@/lib/schema";

export async function GET() {
  const staticTemplates = [
    { id: "modern", name: "Modern", description: "Professional con barra lateral elegante", slug: "modern" },
    { id: "classic", name: "Classic", description: "Tradicional y cronológico", slug: "classic" },
    { id: "minimalist", name: "Minimalist", description: "Limpio y minimalista", slug: "minimalist" },
    { id: "creative", name: "Creative", description: "Para diseñadores y creativos", slug: "creative" },
  ];

  if (!db) {
    return NextResponse.json(staticTemplates);
  }

  try {
    const allTemplates = await db.select().from(templates);
    return NextResponse.json(allTemplates.length > 0 ? allTemplates : staticTemplates);
  } catch {
    return NextResponse.json(staticTemplates);
  }
}
