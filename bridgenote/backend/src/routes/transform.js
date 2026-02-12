import { Router } from "express";
import { runTransforms } from "../services/transformService.js";

const router = Router();

router.post("/", async (req, res) => {
  const { note, options } = req.body || {};
  if (!note) {
    return res.status(400).json({ error: "note is required" });
  }

  const result = await runTransforms(note, options);
  return res.json(result);
});

export default router;
