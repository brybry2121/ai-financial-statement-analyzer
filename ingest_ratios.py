import pyodbc
import random

conn = pyodbc.connect(
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=localhost;"
    "DATABASE=FinancialAnalizer2;"
    "Trusted_Connection=yes;"
)

cursor = conn.cursor()

cursor.execute("DELETE FROM FinancialRatios")
conn.commit()

cursor.execute("""
SELECT CompanyId
FROM Companies1
""")

companies = cursor.fetchall()

quarters = ["Q1", "Q2", "Q3", "Q4"]

for company in companies:

    company_id = company[0]

    for year in range(2021, 2026):

        for quarter in quarters:

            current_ratio = round(
                random.uniform(1.2, 4.0), 2
            )

            quick_ratio = round(
                random.uniform(0.9, 3.5), 2
            )

            debt_to_equity = round(
                random.uniform(0.2, 2.5), 2
            )

            gross_margin = round(
                random.uniform(25, 75), 2
            )

            operating_margin = round(
                random.uniform(10, 45), 2
            )

            net_profit_margin = round(
                random.uniform(5, 35), 2
            )

            return_on_assets = round(
                random.uniform(2, 20), 2
            )

            return_on_equity = round(
                random.uniform(5, 35), 2
            )

            asset_turnover = round(
                random.uniform(0.3, 2.5), 2
            )

            interest_coverage_ratio = round(
                random.uniform(2, 30), 2
            )

            cursor.execute("""
            INSERT INTO FinancialRatios
            (
                CompanyID,
                FiscalYear,
                FiscalQuarter,
                CurrentRatio,
                QuickRatio,
                DebtToEquity,
                GrossMargin,
                OperatingMargin,
                NetProfitMargin,
                ReturnOnAssets,
                ReturnOnEquity,
                AssetTurnover,
                InterestCoverageRatio
            )
            VALUES
            (?,?,?,?,?,?,?,?,?,?,?,?,?)
            """,
            company_id,
            year,
            quarter,
            current_ratio,
            quick_ratio,
            debt_to_equity,
            gross_margin,
            operating_margin,
            net_profit_margin,
            return_on_assets,
            return_on_equity,
            asset_turnover,
            interest_coverage_ratio
            )

conn.commit()

print("Financial Ratios Loaded Successfully!")

conn.close()
