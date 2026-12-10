function ExecutiveSummary({
  revenue,
  netIncome,
  currentRatio,
  roe
}) {

  return (

    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginBottom: "20px"
      }}
    >
      <h2>Executive Summary</h2>

      <p>
        Revenue: {revenue.toLocaleString()}
      </p>

      <p>
        Net Income: {netIncome.toLocaleString()}
      </p>

      <p>
        Current Ratio: {currentRatio}
      </p>

      <p>
        Return on Equity: {roe}
      </p>

      <p>
        Financial performance remains healthy with
        positive profitability and liquidity metrics.
      </p>

    </div>

  );

}

export default ExecutiveSummary;