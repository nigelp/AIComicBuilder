import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { dialogues } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; shotId: string; dialogueId: string }> }
) {
  const { dialogueId } = await params;
  const body = (await request.json()) as { text: string };

  const [updated] = await db
    .update(dialogues)
    .set({ text: body.text })
    .where(eq(dialogues.id, dialogueId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Dialogue not found" }, { status: 404 });
  }

  return NextResponse.json(updated);
}
