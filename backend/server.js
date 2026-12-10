require("dotenv").config();

const express = require("express");
const cors = require("cors");
const sql = require("mssql");

const app = express();

app.use(cors());
app.use(express.json());
const aiAnalysisRouter = require("./routes/aiAnalysis");
app.use("/ai-analysis", aiAnalysisRouter);

const dbConfig = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,

    options: {
        trustServerCertificate: true
    }
};


app.get("/", (req, res) => {
    res.send("Financial Analyzer API Running");
});

app.get("/companies", async (req, res) => {

    try {

        await sql.connect(dbConfig);

        const result = await sql.query(`
            SELECT CompanyId,
                   CompanyTicker,
                   CompanyName
            FROM Companies1
            ORDER BY CompanyName
        `);

        res.json(result.recordset);

    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }

});

app.get("/income-statements/:companyId", async (req, res) => {

    try {

        await sql.connect(dbConfig);

        const result = await sql.query(`
            SELECT *
            FROM IncomeStatements
            WHERE CompanyID = ${req.params.companyId}
            ORDER BY FiscalYear, FiscalQuarter
        `);

        res.json(result.recordset);

    } catch (err) {

        console.error(err);

        res.status(500).send(err.message);

    }

});

app.get("/balance-sheets/:companyId", async (req, res) => {

    try {

        await sql.connect(dbConfig);

        const result = await sql.query(`
            SELECT *
            FROM BalanceSheets
            WHERE CompanyID = ${req.params.companyId}
            ORDER BY FiscalYear, FiscalQuarter
        `);

        res.json(result.recordset);

    } catch (err) {

        console.error(err);

        res.status(500).send(err.message);

    }

});
app.get("/cash-flows/:companyId", async (req, res) => {

    try {

        await sql.connect(dbConfig);

        const result = await sql.query(`
            SELECT *
            FROM CashFlowStatements
            WHERE CompanyID = ${req.params.companyId}
            ORDER BY FiscalYear, FiscalQuarter
        `);

        res.json(result.recordset);

    } catch (err) {

        console.error(err);

        res.status(500).send(err.message);

    }

});
app.get("/financial-ratios/:companyId", async (req, res) => {

    try {

        await sql.connect(dbConfig);

        const result = await sql.query(`
            SELECT *
            FROM FinancialRatios
            WHERE CompanyID = ${req.params.companyId}
            ORDER BY FiscalYear, FiscalQuarter
        `);

        res.json(result.recordset);

    } catch (err) {

        console.error(err);

        res.status(500).send(err.message);

    }

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});