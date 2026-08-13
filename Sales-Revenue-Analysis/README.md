# 📊 Sales & Revenue Analysis Dashboard

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat&logo=chartdotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

An interactive, browser-based sales analytics dashboard built for a college/internship submission. No installation required — simply open `index.html` in any modern browser.

---

## 🎯 Project Objective

Analyze 2024 sales data across products, categories, regions, and countries to derive actionable business insights. The dashboard demonstrates end-to-end data analytics skills: data cleaning, KPI computation, interactive visualization, and business storytelling.

---

## 📁 Project Structure

```
Sales-Revenue-Analysis/
├── Sales_Data.csv           ← 500-row realistic synthetic dataset
├── index.html               ← Main dashboard (open this!)
├── css/
│   └── style.css            ← Premium dark-mode design system
├── js/
│   ├── data.js              ← CSV loading & data cleaning (PapaParse)
│   ├── kpi.js               ← KPI card calculations & rendering
│   ├── charts.js            ← All Chart.js visualizations
│   └── filters.js           ← Filter/slicer logic
├── README.md                ← This file
└── Dashboard_Screenshot.png ← Live dashboard screenshot
```

---

## 🗂️ Dataset Description

**File:** `Sales_Data.csv`  
**Rows:** 500 synthetic transactions  
**Period:** January 1, 2024 – December 31, 2024

| Field | Type | Description |
|---|---|---|
| Order ID | String | Unique transaction ID (ORD-XXXX) |
| Order Date | Date | YYYY-MM-DD format |
| Customer Name | String | Full name of buyer |
| Product | String | Product name |
| Category | Categorical | Electronics · Clothing · Home & Garden · Sports · Books |
| Quantity | Integer | Units purchased |
| Unit Price | Float | Price per unit (USD) |
| Revenue | Float | Quantity × Unit Price |
| Region | Categorical | North America · Europe · Asia-Pacific · Latin America |
| Country | Categorical | 12 countries across 4 regions |

### Categories
- 🖥️ **Electronics** — Phones, laptops, cameras, gaming, wearables
- 👗 **Clothing** — Jackets, dresses, shirts, activewear
- 🏡 **Home & Garden** — Garden tools, outdoor furniture, planters
- ⚽ **Sports** — Fitness equipment, outdoor sports, gym gear
- 📚 **Books** — Fiction, non-fiction, box sets, bundles

### Countries Covered
USA, Canada, UK, Germany, France, Australia, Japan, India, Brazil, Mexico, Italy, Singapore

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Dashboard structure & semantics |
| Vanilla CSS3 | — | Premium dark-mode design system |
| JavaScript (ES6+) | — | Data processing, filtering, rendering |
| [Chart.js](https://www.chartjs.org/) | 4.4.3 | All chart visualizations (CDN) |
| [PapaParse](https://www.papaparse.com/) | 5.4.1 | CSV parsing in the browser (CDN) |
| [SheetJS (xlsx)](https://sheetjs.com/) | 0.18.5 | Excel (.xlsx/.xls) parsing in-browser (CDN, optional) |
| Google Fonts (Inter) | — | Typography |

> **Zero install required.** Chart.js and PapaParse are loaded from CDN. Simply open `index.html`.

### Importing Your Own Data

The dashboard ships with `Sales_Data.csv` as a sample. You can also import your own CSV or Excel file using the Import control in the top-right of the dashboard. Accepted formats:

- `.csv` — Column headers should match the sample (Order ID, Order Date, Customer Name, Product, Category, Quantity, Unit Price, Region, Country)
- `.xlsx`, `.xls` — First sheet will be read and converted to the same structure

If headers differ, rename them or export a new CSV with matching column names.

---

## 📊 Dashboard Features

### KPI Cards (6 metrics)
| KPI | Description |
|---|---|
| 💰 Total Revenue | Sum of all transaction revenues |
| 📦 Total Orders | Count of unique transactions |
| 🛒 Units Sold | Total quantity across all orders |
| 📊 Avg Order Value | Mean revenue per transaction |
| 🏷️ Products | Count of distinct products |
| 👥 Customers | Count of unique buyers |

### Visualizations (6 charts)
| Chart | Type | Insight |
|---|---|---|
| Monthly Revenue Trend | Line | Seasonal patterns across 12 months |
| Revenue by Category | Horizontal Bar | Category contribution ranking |
| Top 10 Products | Bar | Highest revenue items |
| Sales by Region | Doughnut | Geographic revenue share |
| Category Performance | Radar | Revenue · Orders · Units comparison |
| Revenue by Country | Bar | Country-level breakdown |

### Interactive Features
- **5 filter slicers**: Date range, Category, Region, Country
- **Table search**: Real-time full-text search across all fields
- **Sortable columns**: Click any column header to sort
- **Pagination**: 20 rows per page, navigate by page number
- **Auto-updating**: All KPIs, charts, and insights re-render on filter change
- **Reset filters**: One-click to restore full dataset

---

## 💡 Business Insights

The dashboard auto-generates 6 insights from the filtered data:
- **Top Category** — Highest revenue-contributing category
- **Best-Selling Product** — Highest revenue single product
- **Dominant Region** — Region with largest revenue share
- **Top Country** — Country with highest total sales
- **Peak Sales Month** — Month with highest revenue
- **Average Unit Price** — Average across all transactions

---

## 🚀 How to Run

### Option 1 — Direct Browser (simplest)
> **Note:** Some browsers block `fetch()` for local files. If charts don't load, use Option 2.

1. Download/clone the repository
2. Double-click `index.html` to open in your browser

### Option 2 — VS Code Live Server (recommended)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option 3 — Python HTTP Server
```bash
cd Sales-Revenue-Analysis
python -m http.server 8080
# Then open: http://localhost:8080
```

### Option 4 — Node.js
```bash
npx serve .
# Then open the URL shown in terminal
```

---

## 📈 Project Outcome

This project demonstrates proficiency in:
- **Data Analysis** — Aggregation, grouping, filtering, KPI computation
- **Data Visualization** — 6 chart types with Chart.js
- **JavaScript Programming** — Modular ES6+ code architecture
- **Front-End Development** — Responsive dark-mode UI design
- **Business Intelligence** — Insight extraction from raw data

---

## 👨‍💻 Author

Submitted as part of a Sales & Revenue Analysis project.  
Dashboard built with HTML · CSS · JavaScript · Chart.js · PapaParse.

---

## 📝 License

This project is licensed under the MIT License.
