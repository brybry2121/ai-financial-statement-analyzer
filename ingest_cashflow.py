import pyodbc
import random

conn = pyodbc.connect(
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=localhost;"
    "DATABASE=FinancialAnalizer2;"
    "Trusted_Connection=yes;"
)

cursor = conn.cursor()

# Clear old data
cursor.execute("DELETE FROM CashFlowStatements")
conn.commit()

cursor.execute("""
SELECT CompanyId
FROM Companies1
""")

companies = cursor.fetchall()

quarters = ["Q1", "Q2", "Q3", "Q4"]

for company in companies:

    company_id = company[0]

    beginning_cash = random.randint(
        10000000,
        50000000
    )

    for year in range(2021, 2026):

        for quarter in quarters:

            net_income = random.randint(
                5000000,
                50000000
            )

            depreciation = random.randint(
                1000000,
                5000000
            )

            stock_comp = random.randint(
                500000,
                3000000
            )

            ar_change = random.randint(
                -2000000,
                2000000
            )

            inventory_change = random.randint(
                -1500000,
                1500000
            )

            ap_change = random.randint(
                -1500000,
                1500000
            )

            operating_cash_flow = (
                net_income
                + depreciation
                + stock_comp
                - ar_change
                - inventory_change
                + ap_change
            )

            capital_expenditures = random.randint(
                1000000,
                10000000
            )

            acquisitions = random.randint(
                0,
                5000000
            )

            investments_purchased = random.randint(
                1000000,
                7000000
            )

            investments_sold = random.randint(
                500000,
                5000000
            )

            investing_cash_flow = (
                -capital_expenditures
                - acquisitions
                - investments_purchased
                + investments_sold
            )

            debt_issued = random.randint(
                1000000,
                15000000
            )

            debt_repaid = random.randint(
                500000,
                10000000
            )

            dividends_paid = random.randint(
                500000,
                4000000
            )

            share_repurchases = random.randint(
                500000,
                6000000
            )

            financing_cash_flow = (
                debt_issued
                - debt_repaid
                - dividends_paid
                - share_repurchases
            )

            net_change_cash = (
                operating_cash_flow
                + investing_cash_flow
                + financing_cash_flow
            )

            ending_cash = (
                beginning_cash
                + net_change_cash
            )

            if ending_cash < 1000000:
                ending_cash = 1000000

            if quarter == "Q1":
                report_date = f"{year}-03-31"
            elif quarter == "Q2":
                report_date = f"{year}-06-30"
            elif quarter == "Q3":
                report_date = f"{year}-09-30"
            else:
                report_date = f"{year}-12-31"

            cursor.execute("""
            INSERT INTO CashFlowStatements
            (
                CompanyID,
                FiscalYear,
                FiscalQuarter,
                NetIncome,
                DepreciationAmortization,
                StockBasedCompensation,
                AccountsReceivableChange,
                InventoryChange,
                AccountsPayableChange,
                OperatingCashFlow,
                CapitalExpenditures,
                Acquisitions,
                InvestmentsPurchased,
                InvestmentsSold,
                InvestingCashFlow,
                DebtIssued,
                DebtRepaid,
                DividendsPaid,
                ShareRepurchases,
                FinancingCashFlow,
                NetChangeCash,
                BeginningCash,
                EndingCash,
                ReportDate
            )
            VALUES
            (
                ?,?,?,?,?,?,?,?,?,?,
                ?,?,?,?,?,?,?,?,?,?,
                ?,?,?,?
            )
            """,
            company_id,
            year,
            quarter,
            net_income,
            depreciation,
            stock_comp,
            ar_change,
            inventory_change,
            ap_change,
            operating_cash_flow,
            capital_expenditures,
            acquisitions,
            investments_purchased,
            investments_sold,
            investing_cash_flow,
            debt_issued,
            debt_repaid,
            dividends_paid,
            share_repurchases,
            financing_cash_flow,
            net_change_cash,
            beginning_cash,
            ending_cash,
            report_date
            )

            beginning_cash = ending_cash

conn.commit()

print("Cash Flow Statements Loaded Successfully!")

conn.close()