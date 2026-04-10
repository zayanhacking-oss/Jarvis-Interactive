import { Router, type IRouter } from "express";
import healthRouter from "./health";
import openaiRouter from "./openai";
import notesRouter from "./notes";
import todosRouter from "./todos";

const router: IRouter = Router();

router.use(healthRouter);
router.use(openaiRouter);
router.use(notesRouter);
router.use(todosRouter);

export default router;
