import { Router } from "express";
import { extractCRMRecords } from "../services/ai.service";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { rows } = req.body;

    if (!rows || !Array.isArray(rows)) {
      return res.status(400).json({
        success: false,
        message: "Rows are required.",
      });
    }

    const result = await extractCRMRecords(rows);

    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "AI extraction failed.",
    });
  }
});

export default router;