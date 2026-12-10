import pyodbc
import random

conn = pyodbc.connect(
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=localhost;"
    "DATABASE=FinancialAnalizer2;"
    "Trusted_Connection=yes;"
)

cursor = conn.cursor()

# Clear old balance sheet data
cursor.execute("DELETE FROM BalanceSheets")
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

            cash = random.randint(10000000, 80000000)

            short_term_investments = random.randint(5000000, 20000000)

            accounts_receivable = random.randint(3000000, 15000000)

            inventory = random.randint(3000000, 12000000)

            prepaid_expenses = random.randint(500000, 3000000)

            total_current_assets = (
                cash +
                short_term_investments +
                accounts_receivable +
                inventory +
                prepaid_expenses
            )

            property_plant_equipment = random.randint(20000000, 100000000)

            goodwill = random.randint(1000000, 10000000)

            intangible_assets = random.randint(1000000, 15000000)

            long_term_investments = random.randint(5000000, 30000000)

            total_non_current_assets = (
                property_plant_equipment +
                goodwill +
                intangible_assets +
                long_term_investments
            )

            total_assets = (
                total_current_assets +
                total_non_current_assets
            )

            accounts_payable = random.randint(1000000, 10000000)

            accrued_liabilities = random.randint(1000000, 5000000)

            short_term_debt = random.randint(1000000, 7000000)

            total_current_liabilities = (
                accounts_payable +
                accrued_liabilities +
                short_term_debt
            )

            long_term_debt = random.randint(10000000, 50000000)

            deferred_tax_liabilities = random.randint(500000, 5000000)

            total_non_current_liabilities = (
                long_term_debt +
                deferred_tax_liabilities
            )

            total_liabilities = (
                total_current_liabilities +
                total_non_current_liabilities
            )

            total_equity = (
                total_assets -
                total_liabilities
            )

            common_stock = total_equity * 0.40

            retained_earnings = total_equity * 0.45

            treasury_stock = total_equity * 0.05

            other_equity = (
                total_equity
                - common_stock
                - retained_earnings
                - treasury_stock
            )

            if quarter == "Q1":
                report_date = f"{year}-03-31"
            elif quarter == "Q2":
                report_date = f"{year}-06-30"
            elif quarter == "Q3":
                report_date = f"{year}-09-30"
            else:
                report_date = f"{year}-12-31"

            cursor.execute("""
            INSERT INTO BalanceSheets
            (
                CompanyID,
                FiscalYear,
                FiscalQuarter,
                CashAndCashEquivalents,
                ShortTermInvestments,
                AccountsReceivable,
                Inventory,
                PrepaidExpenses,
                TotalCurrentAssets,
                PropertyPlantEquipment,
                Goodwill,
                IntangibleAssets,
                LongTermInvestments,
                TotalNonCurrentAssets,
                TotalAssets,
                AccountsPayable,
                AccruedLiabilities,
                ShortTermDebt,
                TotalCurrentLiabilities,
                LongTermDebt,
                DeferredTaxLiabilities,
                TotalNonCurrentLiabilities,
                TotalLiabilities,
                CommonStock,
                RetainedEarnings,
                TreasuryStock,
                OtherEquity,
                TotalEquity,
                ReportDate
            )
            VALUES
            (
                ?,?,?,?,?,?,?,?,?,?,
                ?,?,?,?,?,?,?,?,?,?,
                ?,?,?,?,?,?,?,?,?
            )
            """,
            company_id,
            year,
            quarter,
            cash,
            short_term_investments,
            accounts_receivable,
            inventory,
            prepaid_expenses,
            total_current_assets,
            property_plant_equipment,
            goodwill,
            intangible_assets,
            long_term_investments,
            total_non_current_assets,
            total_assets,
            accounts_payable,
            accrued_liabilities,
            short_term_debt,
            total_current_liabilities,
            long_term_debt,
            deferred_tax_liabilities,
            total_non_current_liabilities,
            total_liabilities,
            common_stock,
            retained_earnings,
            treasury_stock,
            other_equity,
            total_equity,
            report_date
            )

conn.commit()

print("Balance Sheets Loaded Successfully!")

conn.close()