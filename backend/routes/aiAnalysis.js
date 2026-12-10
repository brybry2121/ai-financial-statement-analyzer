const { Router } = require("express");
const OpenAI = require("openai");

const router = Router();

const fields = {
  income: ["Revenue", "NetIncome"],
  balance: ["TotalAssets", "TotalLiabilities", "TotalEquity"],
  cash: ["OperatingCashFlow", "InvestingCashFlow", "FinancingCashFlow"],
};

function normalizeAmount(value) {
  if (value == null || value === "") return null;

  if (typeof value === "number") {
    if (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER) {
      throw new Error("Invalid numeric value.");
    }
    return String(value);
  }

  if (
    typeof value === "string" &&
    /^-?\d{1,38}(?:\.\d{1,38})?$/.test(value.trim())
  ) {
    return value.trim();
  }

  throw new Error("Invalid numeric value.");
}

function normalizeStatement(row, allowedFields) {
  if (row == null) return null;
  if (typeof row !== "object" || Array.isArray(row)) {
    throw new Error("Invalid statement.");
  }

  return Object.fromEntries(
    allowedFields.map((field) => [field, normalizeAmount(row[field])])
  );
}

function isText(value, maxLength = 1000) {
  return typeof value === "string" && value.length <= maxLength;
}

router.post("/", async (req, res) => {
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "AI analysis is not configured." });
  }

  const { period, income, balance, cash } = req.body ?? {};

  if (
    typeof period !== "string" ||
    !/^FY [1-9]\d{3} (?:Q[1-4]|\(full year\))$/.test(period)
  ) {
    return res.status(400).json({ error: "Invalid fiscal period." });
  }

  let statements;

  try {
    statements = {
      income: normalizeStatement(income, fields.income),
      balance: normalizeStatement(balance, fields.balance),
      cash: normalizeStatement(cash, fields.cash),
    };
  } catch {
    return res.status(400).json({ error: "Invalid statement values." });
  }

  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      timeout: 30_000,
      maxRetries: 1,
    });

    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      response_format: { type: "json_object" },
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: `Interpret the supplied financial statements for the selected period.
Return only a JSON object with this shape:
{
  "summary": "Brief overall summary",
  "observations": [
    { "title": "Short topic", "interpretation": "Cautious explanation", "evidence": "Exact source field(s) used" }
  ],
  "limitations": ["Important data limitation"]
}
Use only supplied values. Do not invent figures, units, causes, trends, or missing data.
If statements are missing or values are null, say so. Fiscal labels do not prove reporting periods match.
Do not give investment recommendations. State that this is informational and may be wrong.`,
        },
        {
          role: "user",
          content: JSON.stringify({ period, statements }),
        },
      ],
    });

    const content = response.choices[0]?.message?.content;
    const analysis = JSON.parse(content || "");

    const valid =
      isText(analysis.summary) &&
      Array.isArray(analysis.observations) &&
      analysis.observations.length <= 6 &&
      analysis.observations.every(
        (item) =>
          item &&
          isText(item.title, 120) &&
          isText(item.interpretation) &&
          isText(item.evidence)
      ) &&
      Array.isArray(analysis.limitations) &&
      analysis.limitations.length <= 6 &&
      analysis.limitations.every((item) => isText(item));

    if (!valid) throw new Error("The AI returned an invalid response.");

    return res.json(analysis);
  } catch (error) {
    console.error("AI analysis request failed:", error.message);
    return res.status(502).json({ error: "Unable to generate analysis." });
  }
});

module.exports = router;