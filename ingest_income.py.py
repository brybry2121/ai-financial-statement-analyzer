import pyodbc
import random
from datetime import date

conn = pyodbc.connect(
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=localhost;"
    "DATABASE=FinancialAnalizer2;"
    "Trusted_Connection=yes;"
)

cursor = conn.cursor()
cursor.execute("DELETE FROM IncomeStatements")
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

            revenue = random.randint(50000000, 500000000)

            cost_of_revenue = revenue * random.uniform(0.45, 0.65)

            gross_profit = revenue - cost_of_revenue

            rnd = revenue * random.uniform(0.03, 0.08)

            sales_marketing = revenue * random.uniform(0.02, 0.05)

            general_admin = revenue * random.uniform(0.01, 0.03)

            operating_expenses = (
                rnd +
                sales_marketing +
                general_admin
            )

            operating_income = (
                gross_profit -
                operating_expenses
            )

            interest_expense = revenue * 0.003

            interest_income = revenue * 0.001

            other_income_expense = revenue * 0.0005

            pretax_income = (
                operating_income
                - interest_expense
                + interest_income
                + other_income_expense
            )

            income_tax_expense = pretax_income * 0.21

            net_income = (
                pretax_income -
                income_tax_expense
            )

            shares_outstanding = 10000000

            basic_eps = (
                net_income /
                shares_outstanding
            )

            diluted_eps = basic_eps * 0.98

            if quarter == "Q1":
                report_date = f"{year}-03-31"
            elif quarter == "Q2":
                report_date = f"{year}-06-30"
            elif quarter == "Q3":
                report_date = f"{year}-09-30"
            else:
                report_date = f"{year}-12-31"

            cursor.execute("""
            INSERT INTO IncomeStatements
            (
                CompanyID,
                FiscalYear,
                FiscalQuarter,
                Revenue,
                CostOfRevenue,
                GrossProfit,
                ResearchAndDevelopment,
                SalesAndMarketing,
                GeneralAdministrative,
                OperatingExpenses,
                OperatingIncome,
                InterestExpense,
                InterestIncome,
                OtherIncomeExpense,
                PretaxIncome,
                IncomeTaxExpense,
                NetIncome,
                BasicEPS,
                DilutedEPS,
                SharesOutstanding,
                ReportDate
            )
            VALUES
            (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            """,

            company_id,
            year,
            quarter,
            revenue,
            cost_of_revenue,
            gross_profit,
            rnd,
            sales_marketing,
            general_admin,
            operating_expenses,
            operating_income,
            interest_expense,
            interest_income,
            other_income_expense,
            pretax_income,
            income_tax_expense,
            net_income,
            basic_eps,
            diluted_eps,
            shares_outstanding,
            report_date)

conn.commit()

print("Income Statements Loaded Successfully")

conn.close()
