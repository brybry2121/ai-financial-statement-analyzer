import { useEffect, useState } from "react";
import api from "./api";
import AiReportAnalysis from "./components/AiReportAnalysis";
const datasets = [
  [
    "income",
    "Income Statements",
    "income-statements",
    [
      ["Revenue", "Revenue"],
      ["NetIncome", "Net Income"],
    ],
  ],
  [
    "balance",
    "Balance Sheets",
    "balance-sheets",
    [
      ["TotalAssets", "Total Assets"],
      ["TotalLiabilities", "Total Liabilities"],
      ["TotalEquity", "Total Equity"],
    ],
  ],
  [
    "cash",
    "Cash Flow Statements",
    "cash-flows",
    [
      ["OperatingCashFlow", "Operating Cash Flow"],
      ["InvestingCashFlow", "Investing Cash Flow"],
      ["FinancingCashFlow", "Financing Cash Flow"],
    ],
  ],
  [
    "ratios",
    "Financial Ratios",
    "financial-ratios",
    [["ReturnOnEquity", "ROE (as supplied)"]],
  ],
];

const integerFormat = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 0,
});

const decimalSeparator =
  new Intl.NumberFormat()
    .formatToParts(1.5)
    .find((part) => part.type === "decimal")?.value || ".";

// Accept SQL decimal strings without converting them to floating-point numbers.
function decimalValue(value) {
  if (typeof value === "number") {
    if (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER) {
      return null;
    }

    return value.toLocaleString("en-US", {
      useGrouping: false,
      maximumFractionDigits: 20,
    });
  }

  if (typeof value !== "string") return null;

  const text = value.trim();
  return /^-?\d{1,38}(?:\.\d{1,38})?$/.test(text) ? text : null;
}

function formatAmount(value) {
  const text = decimalValue(value);
  if (text === null) return "N/A";

  const [whole, fraction = ""] = text.split(".");
  const integer = BigInt(whole);
  const formattedInteger = integerFormat.format(
    whole.startsWith("-") && integer === 0n ? -0 : integer
  );

  return fraction
    ? `${formattedInteger}${decimalSeparator}${fraction}`
    : formattedInteger;
}

function signOf(value) {
  const text = decimalValue(value);
  if (text === null) return null;
  if (!/[1-9]/.test(text)) return 0;
  return text.startsWith("-") ? -1 : 1;
}

function netProfitMargin(income) {
  const revenue = decimalValue(income?.Revenue);
  const netIncome = decimalValue(income?.NetIncome);

  if (revenue === null || netIncome === null || signOf(revenue) !== 1) {
    return "N/A";
  }

  // Scale both amounts equally, then round the percentage to two decimals.
  const fixed = (text) => {
    const [whole, fraction = ""] = text.split(".");
    return BigInt(`${whole}${fraction.padEnd(38, "0")}`);
  };

  const denominator = fixed(revenue);
  const numerator = fixed(netIncome);
  const absolute = numerator < 0n ? -numerator : numerator;
  const rounded = (absolute * 20000n + denominator) / (denominator * 2n);
  const sign = numerator < 0n && rounded !== 0n ? "-" : "";
  const whole = integerFormat.format(rounded / 100n);
  const fraction = String(rounded % 100n).padStart(2, "0");

  return `${sign}${whole}${decimalSeparator}${fraction}%`;
}

function fiscalPeriod(row) {
  const year = String(row.FiscalYear ?? "").trim();
  const raw = String(row.FiscalQuarter ?? "").trim().toUpperCase();

  // Accept 1 and Q1, for example. Keep full year distinct from Q4.
  const period = /^Q?[1-4]$/.test(raw)
    ? `Q${raw.slice(-1)}`
    : raw === "FY"
      ? "FY"
      : null;

  if (!/^[1-9]\d{3}$/.test(year) || !period) return null;

  return {
    key: `${year}-${period}`,
    label: period === "FY" ? `FY ${year} (full year)` : `FY ${year} ${period}`,
  };
}

function periodType(row) {
  const labels = {
    quarter: "Quarter",
    ytd: "Year to date",
    annual: "Full year",
    as_of: "As of date",
  };
  const type = String(row.PeriodType ?? "").trim().toLowerCase();

  return Object.hasOwn(labels, type) ? labels[type] : "Not specified";
}

async function getRows(path, signal) {
  const response = await api.get(path, { signal });

  if (!Array.isArray(response.data)) {
    throw new Error("Expected an array from the API.");
  }

  return response.data.filter(
    (row) => row !== null && typeof row === "object" && !Array.isArray(row)
  );
}

function findStatement(dataset, periodKey, label) {
  if (dataset.failed) {
    return { row: null, note: `${label}: API unavailable.` };
  }

  const matches = dataset.rows.filter(
    (row) => fiscalPeriod(row)?.key === periodKey
  );

  if (matches.length === 1) return { row: matches[0], note: null };

  return {
    row: null,
    note:
      matches.length > 1
        ? `${label}: Multiple rows share this fiscal label. Verify the period type or revision before choosing one.`
        : `${label}: No row for this fiscal label.`,
  };
}

function StatementTable({ title, dataset, columns, isRatios }) {
  const rows = [...dataset.rows].sort((a, b) =>
    (fiscalPeriod(b)?.key || "").localeCompare(fiscalPeriod(a)?.key || "")
  );

  return (
    <section className="section">
      <h2>{title}</h2>

      {isRatios && (
        <p>
          ROE is shown as supplied. Verify its formula, period, and units before
          interpreting it.
        </p>
      )}

      {dataset.failed ? (
        <p>Data unavailable from the API.</p>
      ) : rows.length === 0 ? (
        <p>No rows returned.</p>
      ) : (
        <div
          role="region"
          aria-label={`${title} table`}
          tabIndex={0}
          style={{ overflowX: "auto", maxWidth: "100%" }}
        >
          <table style={{ minWidth: "34rem", width: "100%" }}>
            <caption>{title} history for the selected company</caption>
            <thead>
              <tr>
                <th scope="col">Fiscal Label</th>
                <th scope="col">Reported Period Type</th>
                {columns.map(([field, label]) => (
                  <th scope="col" key={field}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${fiscalPeriod(row)?.key || "unknown"}-${index}`}>
                  <td>{fiscalPeriod(row)?.label || "Not specified"}</td>
                  <td>{periodType(row)}</td>
                  {columns.map(([field]) => (
                    <td key={field}>{formatAmount(row[field])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function BusinessAnalysis({ period, incomeMatch, balanceMatch, cashMatch }) {
  const income = incomeMatch.row;
  const balance = balanceMatch.row;
  const cash = cashMatch.row;

  const profitSign = signOf(income?.NetIncome);
  const cashSign = signOf(cash?.OperatingCashFlow);
  const equitySign = signOf(balance?.TotalEquity);

  const profitText =
    profitSign === null
      ? "Net income is unavailable."
      : profitSign < 0
        ? "The income statement reports a loss."
        : profitSign > 0
          ? "The income statement reports a profit. One period does not establish a trend."
          : "The income statement reports zero net income.";

  const cashText =
    cashSign === null
      ? "Operating cash flow is unavailable."
      : cashSign < 0
        ? "Operations used cash in the reported period. Review collections, inventory, and payment timing."
        : cashSign > 0
          ? "Operations generated cash in the reported period. Review the drivers before assuming that will continue."
          : "Net operating cash flow was zero for the reported period.";

  const equityText =
    equitySign === null
      ? "Total equity is unavailable."
      : equitySign < 0
        ? "Reported equity is negative. Review liquidity, obligations, and changes in equity."
        : equitySign > 0
          ? "Reported equity is positive. That alone does not establish liquidity or low risk."
          : "Reported equity is zero. Review liquidity and capital needs.";

  const metrics = [
    ["Revenue", formatAmount(income?.Revenue)],
    ["Net Income", formatAmount(income?.NetIncome)],
    ["Net Profit Margin", netProfitMargin(income)],
    ["Operating Cash Flow", formatAmount(cash?.OperatingCashFlow)],
    ["Total Assets", formatAmount(balance?.TotalAssets)],
    ["Total Equity", formatAmount(balance?.TotalEquity)],
  ];

  const notes = [incomeMatch.note, balanceMatch.note, cashMatch.note].filter(
    Boolean
  );

  return (
    <section className="ai-card" aria-labelledby="analysis-heading">
      <h2 id="analysis-heading">Automated Financial Analysis</h2>

      <p>
        This analysis is generated from reported financial statement values and
        includes data-quality checks to reduce misleading conclusions.
      </p>

      <p>
        <strong>{period.label}.</strong> Matching fiscal labels do not guarantee
        matching reporting periods. Figures are shown in source units.
      </p>

      <div className="kpi-grid">
        {metrics.map(([label, value]) => (
          <div className="kpi-card" key={label}>
            <h3>{label}</h3>
            <p>{value}</p>
          </div>
        ))}
      </div>

      <ul>
        <li>
          <strong>Profitability:</strong> {profitText}
        </li>
        <li>
          <strong>Cash generation:</strong> {cashText}
        </li>
        <li>
          <strong>Financial position:</strong> {equityText}
        </li>
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
 <AiReportAnalysis
        period={period}
        income={income}
        balance={balance}
        cash={cash}
      />
      <p>
        This analysis is informational and should be reviewed alongside official
        financial statements, reporting notes, and company disclosures before
        making investment or business decisions.
      </p>
    </section>
  );
}

export default function App() {
  const [companies, setCompanies] = useState(null);
  const [companyError, setCompanyError] = useState(false);
  const [companyId, setCompanyId] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getRows("/companies", controller.signal)
      .then((rows) => {
        if (!controller.signal.aborted) {
          setCompanies(
            rows.filter(
              (row) => row.CompanyId != null && row.CompanyId !== ""
            )
          );
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setCompanyError(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!companyId) return;

    const controller = new AbortController();
    const id = encodeURIComponent(companyId);

    // Let available statements render even if one endpoint fails.
    Promise.allSettled(
      datasets.map(([, , route]) =>
        getRows(`/${route}/${id}`, controller.signal)
      )
    ).then((responses) => {
      if (controller.signal.aborted) return;

      const reports = Object.fromEntries(
        responses.map((response, index) => [
          datasets[index][0],
          {
            rows: response.status === "fulfilled" ? response.value : [],
            failed: response.status === "rejected",
          },
        ])
      );

      setResult({ companyId, reports });
    });

    // Ignore responses from a previously selected company.
    return () => controller.abort();
  }, [companyId]);

  const reports = result?.companyId === companyId ? result.reports : null;
  const periodMap = new Map();

  for (const key of ["income", "balance", "cash"]) {
    for (const row of reports?.[key]?.rows ?? []) {
      const period = fiscalPeriod(row);
      if (period) periodMap.set(period.key, period);
    }
  }

  const periods = [...periodMap.values()].sort((a, b) =>
    b.key.localeCompare(a.key)
  );
  const period = periodMap.get(selectedPeriod) ?? periods[0];

  return (
    <main className="dashboard">
      <h1 className="dashboard-title">AI-Financial-Statement-Analyzer</h1>

      <div className="filter-card">
        <label htmlFor="company">Company</label>{" "}
        <select
          id="company"
          className="dropdown"
          value={companyId}
          disabled={!companies?.length}
          onChange={(event) => {
            setResult(null);
            setSelectedPeriod("");
            setCompanyId(event.target.value);
          }}
        >
          <option value="">Select a company</option>
          {companies?.map((company) => (
            <option key={company.CompanyId} value={company.CompanyId}>
              {[company.CompanyTicker, company.CompanyName]
                .filter(Boolean)
                .join(" - ") || company.CompanyId}
            </option>
          ))}
        </select>

        {companyError ? (
          <p role="alert">Unable to load companies. Check your API and refresh.</p>
        ) : !companies ? (
          <p role="status">Loading companies…</p>
        ) : companies.length === 0 ? (
          <p>No companies returned.</p>
        ) : null}

        {period && (
          <p>
            <label htmlFor="period">Fiscal period</label>{" "}
            <select
              id="period"
              className="dropdown"
              value={period.key}
              onChange={(event) => setSelectedPeriod(event.target.value)}
            >
              {periods.map(({ key, label }) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </p>
        )}
      </div>

      {companyId && !reports && <p role="status">Loading statements…</p>}

      {reports && !period && (
        <p>No recognized fiscal periods. Check the fiscal labels in the source rows.</p>
      )}

      {reports && period && (
        <BusinessAnalysis
          period={period}
          incomeMatch={findStatement(
            reports.income,
            period.key,
            "Income statement"
          )}
          balanceMatch={findStatement(
            reports.balance,
            period.key,
            "Balance sheet"
          )}
          cashMatch={findStatement(
            reports.cash,
            period.key,
            "Cash flow statement"
          )}
        />
      )}

      {reports &&
        datasets.map(([key, title, , columns]) => (
          <StatementTable
            key={key}
            title={title}
            dataset={reports[key]}
            columns={columns}
            isRatios={key === "ratios"}
          />
        ))}
    </main>
  );
  
}
