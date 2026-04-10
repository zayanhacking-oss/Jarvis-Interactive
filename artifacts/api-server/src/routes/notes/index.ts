import { Router } from "express";
import { db } from "@workspace/db";
import { notes } from "@workspace/db";
import {
  CreateNoteBody,
  UpdateNoteBody,
  UpdateNoteParams,
  DeleteNoteParams,
} from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/notes", async (_req, res) => {
  const result = await db.select().from(notes).orderBy(desc(notes.createdAt));
  res.json(result);
});

router.post("/notes", async (req, res) => {
  const body = CreateNoteBody.parse(req.body);
  const [note] = await db
    .insert(notes)
    .values({ title: body.title, content: body.content })
    .returning();
  res.status(201).json(note);
});

router.put("/notes/:id", async (req, res) => {
  const { id } = UpdateNoteParams.parse({ id: Number(req.params.id) });
  const body = UpdateNoteBody.parse(req.body);
  const [note] = await db
    .update(notes)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(notes.id, id))
    .returning();
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

router.delete("/notes/:id", async (req, res) => {
  const { id } = DeleteNoteParams.parse({ id: Number(req.params.id) });
  const result = await db.delete(notes).where(eq(notes.id, id)).returning();
  if (!result.length) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.status(204).send();
});

export default router;
