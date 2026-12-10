import { useEffect, useState } from "react";
import api from "../api";

export default function AiReportAnalysis({ period, income, balance, cash }) {
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setAnalysis(null);
    setError("");

    api
      .post(
        "/ai-analysis",
        { period: period.label, income, balance, cash },
        { signal: controller.signal }
      )
      .then((response) => {
        if (!controller.signal.aborted) setAnalysis(response.data);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError("Could not generate the AI analysis. Please try again.");
        }
      });

    return () => controller.abort();
  }, [period.label, income, balance, cash]);

  if (error) return <p role="alert">{error}</p>;
  if (!analysis) return <p role="status">Generating analysis…</p>;

  return (
    <section aria-labelledby="ai-analysis-title">
      <h3 id="ai-analysis-title">AI-generated interpretation</h3>
      <p>{analysis.summary}</p>

      <ul>
        {analysis.observations.map((item, index) => (
          <li key={`${item.title}-${index}`}>
            <strong>{item.title}:</strong> {item.interpretation}
            <br />
            <small>Based on: {item.evidence}</small>
          </li>
        ))}
      </ul>

      {analysis.limitations.length > 0 && (
        <>
          <h4>Limitations</h4>
          <ul>
            {analysis.limitations.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}