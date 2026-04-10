import { Router } from "express";
import { db } from "@workspace/db";
import { todos } from "@workspace/db";
import {
  CreateTodoBody,
  UpdateTodoBody,
  UpdateTodoParams,
  DeleteTodoParams,
} from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/todos", async (_req, res) => {
  const result = await db.select().from(todos).orderBy(desc(todos.createdAt));
  res.json(result);
});

router.post("/todos", async (req, res) => {
  const body = CreateTodoBody.parse(req.body);
  const [todo] = await db.insert(todos).values({ text: body.text }).returning();
  res.status(201).json(todo);
});

router.put("/todos/:id", async (req, res) => {
  const { id } = UpdateTodoParams.parse({ id: Number(req.params.id) });
  const body = UpdateTodoBody.parse(req.body);
  const [todo] = await db
    .update(todos)
    .set(body)
    .where(eq(todos.id, id))
    .returning();
  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }
  res.json(todo);
});

router.delete("/todos/:id", async (req, res) => {
  const { id } = DeleteTodoParams.parse({ id: Number(req.params.id) });
  const result = await db.delete(todos).where(eq(todos.id, id)).returning();
  if (!result.length) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }
  res.status(204).send();
});

export default router;
