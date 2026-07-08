import { Router } from "express";
import multer from "multer";
import { parseCSV } from "../services/csv.service";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No CSV file uploaded.",
      });
    }

    // Parse CSV
    const rows = await parseCSV(req.file.buffer);

    // Return preview + all rows
    res.status(200).json({
      success: true,
      totalRows: rows.length,
      preview: rows.slice(0, 10),
      rows, // ✅ This was missing
    });
  } catch (error) {
    console.error("CSV Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to parse CSV.",
    });
  }
});

export default router;