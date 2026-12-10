\# AI-Powered Financial Statement Analyzer



A full-stack financial analytics application that brings company financial statements, key performance indicators, data-quality checks, and AI-assisted commentary into one dashboard.



> \*\*Portfolio project:\*\* Financial figures are for demonstration. AI-generated commentary is informational only and is not financial or investment advice.



\## Project Overview



Financial statements contain important information about a company’s performance and financial position. However, reviewing multiple statements and reporting periods separately can be time-consuming.



This project provides a centralized dashboard for exploring financial data, reviewing historical reports, monitoring KPIs, and generating explainable financial insights.



The application combines \*\*React, Express.js, SQL Server, Python, and the OpenAI API\*\* to turn structured financial data into understandable reports.



\## Business Problem



This application helps users explore questions such as:



\- How has revenue or net income changed over time?

\- What do assets and equity reveal about financial position?

\- Is the company generating operating cash flow?

\- Are the reporting periods complete and comparable?

\- What financial figures support an observation?

\- What limitations should be considered before drawing a conclusion?



Rather than presenting generic recommendations, the project emphasizes \*\*financial evidence, data quality, and clear limitations\*\*.



\## Project Objectives



\- Build a centralized financial analytics dashboard.

\- Organize income statements, balance sheets, cash flow statements, and financial ratios.

\- Display historical financial information.

\- Calculate and present important KPIs.

\- Identify missing, duplicated, or mismatched reporting data.

\- Generate explainable financial observations.

\- Integrate AI-assisted commentary using supplied financial data.

\- Demonstrate full-stack development and financial analysis skills.



\## Dashboard Screenshots



\### Financial Dashboard



The main dashboard provides a centralized view of company financial information.



!\[Financial dashboard](./screenshots/dashboard.png)



\### Financial KPIs



KPI cards highlight important financial measures for the selected company.



!\[Financial KPI cards](./screenshots/kpis.png)



\### AI-Assisted Analysis



The AI analysis section presents structured commentary based on the financial data supplied to the application.



!\[AI-assisted financial analysis](./screenshots/ai-analysis.png)



\### Historical Financial Statements



Historical tables allow users to review financial statements across reporting periods.



!\[Historical financial statements](./screenshots/statements.png)



\## Key Features



\### Company Selection



Users can select a company and load its available financial information through the application.



\### Financial Statement Reporting



The dashboard displays historical financial data, including:



\- Income statements

\- Balance sheets

\- Cash flow statements

\- Financial ratios, including stored return on equity values



\### KPI Dashboard



The dashboard highlights key financial indicators:



\- Revenue

\- Net income

\- Total assets

\- Total equity

\- Operating cash flow

\- Net profit margin



\### Financial Data Validation



The application checks for issues that could make financial analysis misleading, such as:



\- Missing financial data

\- Duplicate fiscal-period labels

\- Incomplete reporting periods

\- Mismatched periods, such as comparing a quarter with a full year



Warnings and limitations help users understand when the available data may not support a reliable conclusion.



\### Explainable Financial Insights



The analysis focuses on the connection between financial figures and observations:



1\. \*\*Observation:\*\* What the financial data appears to show.

2\. \*\*Evidence:\*\* The figures supporting the observation.

3\. \*\*Limitation:\*\* Missing data or context that could affect interpretation.



\### AI-Assisted Commentary



Users can request AI-assisted interpretation of financial data. The backend sends relevant information to the OpenAI API and validates the response structure before returning it to the frontend.



The AI is instructed to use the supplied information, avoid unsupported conclusions, explain limitations, and avoid investment recommendations.



\## System Architecture



```text

Financial data

&#x20;     |

&#x20;     v

Python ingestion

&#x20;     |

&#x20;     v

SQL Server database

&#x20;     |

&#x20;     v

Express.js REST API

&#x20;     |

&#x20;     v

React financial dashboard

&#x20;     |

&#x20;     +---- Financial statements and KPIs

&#x20;     |

&#x20;     +---- Data-quality validation

&#x20;     |

&#x20;     +---- Financial analysis

&#x20;     |

&#x20;     +---- Optional AI-assisted commentary

&#x20;                  |

&#x20;                  v

&#x20;              OpenAI API

```



The AI API key is configured on the backend and is not exposed to the browser.



\## Application Workflow



1\. Financial data is stored in SQL Server.

2\. Python supports the financial data ingestion process.

3\. Express.js provides REST APIs for company and financial statement data.

4\. The React frontend loads and displays financial reports and KPIs.

5\. Validation checks help identify data-quality and reporting-period issues.

6\. Financial analysis evaluates the available figures.

7\. When requested, the backend sends financial data to the OpenAI API.

8\. The backend validates the structured AI response and returns it to the dashboard.



\## Financial Data Model



| Data Area | Purpose |

|---|---|

| Companies | Company identification and selection |

| Income statements | Revenue and profitability analysis |

| Balance sheets | Assets, equity, and financial position |

| Cash flow statements | Operating cash generation and cash movement |

| Financial ratios | Historical ratio reporting, including ROE |



The database organizes financial information by company and reporting period.



\## Financial KPIs



| KPI | Description |

|---|---|

| Revenue | Reported income from the company’s operations |

| Net income | Profit remaining after reported expenses |

| Total assets | Resources reported as controlled by the company |

| Total equity | Shareholders’ reported residual interest |

| Operating cash flow | Cash generated or used by operating activities |

| Net profit margin | Net income as a percentage of revenue |



\### Net Profit Margin



```text

Net profit margin = (Net income / Revenue) × 100

```



The figures must refer to compatible reporting periods, and revenue must not be zero.



\## Financial Analysis



The application reviews financial data in several areas:



\- \*\*Profitability:\*\* Revenue, net income, and margin-related observations.

\- \*\*Cash flow:\*\* Operating cash flow and its relationship to reported performance.

\- \*\*Financial position:\*\* Assets and equity indicators.

\- \*\*Historical performance:\*\* Changes across available, comparable reporting periods.



The analysis is limited by the quality and completeness of the available data.



\## AI Safety and Explainability



The AI feature is designed to interpret supplied financial data—not to replace the underlying statements.



Its instructions emphasize:



\- Using only supplied financial information.

\- Avoiding invented figures and unsupported trends.

\- Identifying incomplete information.

\- Explaining limitations.

\- Avoiding investment recommendations.

\- Returning structured JSON for application validation.



These controls help reduce unsupported output, but \*\*AI responses can still be incorrect\*\*. Users should verify commentary against the displayed financial statements.



\## Large Number Handling



Financial statements may contain very large values. The application uses formatting and numeric-handling utilities designed for:



\- Large integer compatibility

\- Decimal validation

\- Consistent number formatting

\- More reliable display of financial figures



\## Security Considerations



\- The OpenAI API key remains on the backend.

\- API keys and database credentials should be stored in environment variables.

\- Secrets and local environment files should not be committed to source control.

\- The backend validates inputs and the structure of AI responses.

\- This portfolio project should not be treated as a production financial reporting or investment-advice system.



\## Built With



\- \*\*React\*\*

\- \*\*Express.js\*\*

\- \*\*Node.js\*\*

\- \*\*Microsoft SQL Server\*\*

\- \*\*Python\*\*

\- \*\*OpenAI API\*\*

\- \*\*JavaScript\*\*

\- \*\*REST APIs\*\*

\- \*\*CSS\*\*



\## Key Accomplishments



\- Designed and implemented a SQL Server financial reporting database.

\- Built REST APIs using Express.js.

\- Developed a React-based analytics dashboard.

\- Created KPI monitoring and historical financial reporting.

\- Implemented data-quality validation and fiscal-period checks.

\- Integrated OpenAI-powered financial commentary.

\- Designed explainable AI workflows using structured JSON responses.

\- Applied secure API-key handling through environment variables.



\## Skills Demonstrated



\### Frontend Development



\- React components and state management

\- API integration

\- Responsive dashboard design

\- Error handling and accessibility improvements



\### Backend Development



\- Node.js and Express.js

\- REST API development

\- Input and response validation

\- Environment-based configuration



\### Database and Data Processing



\- SQL Server relational data modeling

\- Financial statement data storage

\- Python data ingestion

\- Data-quality checks



\### Financial Analytics and AI



\- Financial statement interpretation

\- KPI calculations and historical reporting

\- OpenAI API integration

\- Prompt design and structured responses

\- Explainable financial commentary



\## Getting Started



\### Prerequisites



\- Node.js and npm

\- Python

\- Microsoft SQL Server

\- Financial data loaded into the database

\- An OpenAI API key for the optional AI feature



\### Setup Overview



1\. Create or configure the SQL Server database.

2\. Load financial data using the project’s Python ingestion process.

3\. Configure the backend database connection and environment variables.

4\. Install and start the Express.js backend.

5\. Install and start the React frontend.

6\. Select a company and explore its financial reports.



> \*\*Before publishing:\*\* Add the exact installation commands, database setup instructions, and environment-variable names from your project. Do not include real credentials.



\## Future Improvements



\- Trend visualizations with charting libraries

\- Multi-company comparisons

\- Additional financial ratios

\- Export to PDF and Excel

\- Industry benchmarking

\- Forecasting and scenario analysis

\- Enhanced AI explanations

\- Automated tests for calculations, APIs, and validation

\- Improved deployment and database setup documentation



\## Final Outcome



The \*\*AI-Powered Financial Statement Analyzer\*\* combines structured financial reporting, KPI monitoring, data validation, and AI-assisted commentary in a single full-stack application.



It demonstrates practical experience with:



\*\*React · Express.js · SQL Server · Python · REST APIs · Financial Analytics · OpenAI API · Data Validation\*\*



\## Author



\*\*Your Name\*\*  

Financial analytics and full-stack development portfolio project.



