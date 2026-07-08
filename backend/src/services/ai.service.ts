import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../utils/prompt";
import { createBatches } from "../utils/batch";
import { retry } from "../utils/retry";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export interface CRMRecord {
  created_at?: string;
  name?: string;
  email?: string;
  country_code?: string;
  mobile_without_country_code?: string;
  company?: string;
  city?: string;
  state?: string;
  country?: string;
  lead_owner?: string;
  crm_status?: string;
  crm_note?: string;
  data_source?: string;
  possession_time?: string;
  description?: string;
}

async function extractSingleBatch(rows: any[]) {
  const prompt = `
${SYSTEM_PROMPT}

Input Records:
${JSON.stringify(rows, null, 2)}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  const text = response.text ?? "";
  console.log("\n===== GEMINI RAW RESPONSE =====");
  console.log(text);
  console.log("===============================\n");

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    console.log(cleaned);
    throw new Error("Gemini returned invalid JSON.");
  }
}

export async function extractCRMRecords(rows: any[]) {
  const batches = createBatches(rows, 25);

  const records: CRMRecord[] = [];

  for (const batch of batches) {
    const result = await retry(() => extractSingleBatch(batch));

    if (result.records) {
      records.push(...result.records);
    }
  }

  return {
    records,
  };
}