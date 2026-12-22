export type ProjectSection = { title: string; paragraphs?: string[]; bullets?: string[]; code?: string };
export type PortfolioProject = {
  name: string; slug: string; summary: string; coverCaption: string; colors: { field: string; shape: string }; description: string; tags: string[]; repository: string;
  highlights: string[]; sections: ProjectSection[];
  gallery?: { src: string; alt: string; width: number; height: number }[]; structure?: string[];
};

export const projects: PortfolioProject[] = [
  {
    name: "IT Audit: User Access Control Analysis",
    slug: "it-audit-user-access-control-analysis",
    summary: "Tested all 2,398 accounts and found 1,065 exceptions, 44.4%.",
    coverCaption: "The first 600 of 2,398 accounts. Bright squares are exceptions.",
    colors: { field: "#1b3b2d", shape: "#ff8068" },
    description: "Full-population access-control testing across 2,398 accounts identified 1,065 exceptions (44.4%) across provisioning, deprovisioning, inactive accounts and privileged access.",
    tags: ["Power BI", "DAX", "Excel", "Risk Matrix"],
    repository: "https://github.com/Jash275/IT-Audit-User-Access-Control-Analysis",
    highlights: [
      "389 termination-related exceptions across post-termination access and accounts still active after termination.",
      "Findings prioritized with a 5 × 5 Impact × Likelihood risk matrix.",
      "Four-page Power BI dashboard with DAX risk scoring and an exception register for audit evidence."
    ],
    sections: [
      { title: "Overview", paragraphs: ["An access-control review of a synthetic, anonymized account population. The analysis tests whether access was provisioned and removed appropriately, inactive accounts remained controlled, and privileged access was governed."] },
      { title: "Methodology", bullets: ["Tested 2,398 accounts across four control areas using full-population checks.", "Classified and risk-rated exceptions with a 5 × 5 Impact × Likelihood matrix.", "Presented the results in a four-page Power BI report with an auditable exception register."] },
      { title: "Results & findings", bullets: ["1,065 exceptions (44.4% of the tested population).", "389 termination-related exceptions, including 196 post-termination and 193 active terminated accounts.", "Other recorded groups include 448 dormant and 228 never-logged-in accounts."] },
      { title: "Getting Started", paragraphs: ["Open the Power BI report in Power BI Desktop. The repository describes synthetic, anonymized data."], code: "git clone https://github.com/Jash275/IT-Audit-User-Access-Control-Analysis.git\n# Open the .pbix report in Power BI Desktop" }
    ],
    gallery: [
      { src: "/images/projects/it-audit-user-access-control-analysis/audit-1.webp", alt: "Executive Risk Overview", width: 1312, height: 811 },
      { src: "/images/projects/it-audit-user-access-control-analysis/audit-2.webp", alt: "Access control Analysis", width: 1400, height: 732 },
      { src: "/images/projects/it-audit-user-access-control-analysis/audit-3.webp", alt: "Detailed Exceptions", width: 1400, height: 774 },
      { src: "/images/projects/it-audit-user-access-control-analysis/audit-4.webp", alt: "Risk scoring methodology", width: 1371, height: 727 },
    ]
  },
  {
    name: "Regulatory Risk Audit Analytics",
    slug: "regulatory-risk-audit-analytics",
    summary: "SQL control tests on synthetic banking data, sorted into 14 rated findings.",
    coverCaption: "Exceptions per finding, from 81 to 2. The three bright bars are rated high risk.",
    colors: { field: "#3b1a38", shape: "#f3a9d6" },
    description: "SQL control tests on simulated banking data cover capital and RWA, ICAAP, ILAAP liquidity, and IFRS 9 staging and ECL using full populations rather than samples.",
    tags: ["SQL", "Python", "Pandas", "NumPy", "IFRS 9"],
    repository: "https://github.com/Jash275/Regulatory-Risk-Audit-Analytics",
    highlights: [
      "Flags reported-versus-recalculated differences and risk-appetite breaches that were not escalated.",
      "Consolidates exceptions into risk-rated findings with recommended next steps."
    ],
    sections: [
      { title: "Overview", paragraphs: ["A data-driven internal audit review using simulated banking data. It applies targeted control tests to regulatory and risk-management data; the repository describes simplified checks rather than full regulatory models."] },
      { title: "Methodology", bullets: ["Generate or load simulated banking data.", "Run SQL control tests across capital and RWA, ICAAP and risk appetite, ILAAP liquidity, and IFRS 9 staging and expected credit loss.", "Consolidate test exceptions with Python into a findings summary and audit note."] },
      { title: "Key features", bullets: ["Tests include missing risk weights, RWA variances, unowned or unreviewed ICAAP assumptions, un-escalated risk appetite breaches, liquidity concentration and buffer issues, and IFRS 9 delinquency staging or ECL variances.", "Exports a risk-rated findings summary with recommended next steps."] },
      { title: "Getting Started", paragraphs: ["The repository documents a Python setup and scripts for generating synthetic inputs and producing the findings summary."], code: "pip install -r requirements.txt\npython 01_generate_synthetic_regulatory_data.py\npython 02_generate_audit_findings_summary.py" }
    ]
  },
  {
    name: "Financial Anomaly Detection & Audit Dashboard",
    slug: "financial-anomaly-detection-audit-dashboard",
    summary: "4,345 of 217,441 transactions flagged for review, about 2%.",
    coverCaption: "About 2 in every 100 transactions were flagged for review. Positions are illustrative.",
    colors: { field: "#17305a", shape: "#93caff" },
    description: "SQL audit queries and an Isolation Forest model flag unusual activity for review across 217,441 transactions; flagged activity is not presented as confirmed fraud.",
    tags: ["SQL (MySQL)", "Python", "Scikit-learn", "Excel VBA", "Power BI"],
    repository: "https://github.com/Jash275/Financial-Anomaly-Detection",
    structure: ["Notebook: analysis workflow", "audit_queries.sql: MySQL audit queries", "dashboard_screenshot.png: Power BI dashboard", "requirements.txt: Python dependencies"],
    highlights: [
      "4,345 transactions flagged for review, representing INR 176.21M in exposure.",
      "Duplicate payments and high-value outliers surfaced; report formatting automated with Excel VBA.",
      "Five-visual Power BI dashboard covers exposure, merchant risk ranking and geographic distribution."
    ],
    sections: [
      { title: "Overview", paragraphs: ["A transaction review workflow combining SQL audit queries, anomaly detection, spreadsheet reporting and dashboard analysis. The Isolation Forest uses transaction amount as its model feature and its flagged items require review."] },
      { title: "Methodology", bullets: ["Run MySQL queries for duplicate payments and other audit conditions.", "Apply Isolation Forest to transaction amounts with a 2% contamination setting.", "Export flagged transactions, format the exception report with Excel VBA, and summarize findings in Power BI."] },
      { title: "Results & findings", bullets: ["217,441 transactions analyzed; 4,345 (about 2%) were flagged.", "Flagged exposure totals INR 176.21M.", "The repository notes that the model uses amount only and depends on the selected contamination assumption."] },
      { title: "Getting Started", paragraphs: ["The repository expects Python, MySQL and Jupyter. Its source dataset is external and is not included in the repository."], code: "pip install -r requirements.txt\njupyter notebook" }
    ],
    gallery: [{ src: "/images/projects/financial-anomaly-detection-audit-dashboard/dashboard.webp", alt: "Financial anomaly detection Power BI dashboard", width: 1147, height: 626 }]
  },
  {
    name: "Data Quality & KPI Automation Pipeline",
    slug: "data-quality-kpi-automation-pipeline",
    summary: "541,909 rows in, 397,884 valid rows kept.",
    coverCaption: "Rows before cleaning (top) and after (bottom), to scale.",
    colors: { field: "#0e3f49", shape: "#84e3d3" },
    description: "A modular Python pipeline checks 541,909 retail transactions and retains 397,884 valid records for KPI analysis and a formatted Excel report.",
    tags: ["Python", "Pandas", "OpenPyXL", "ETL", "Automation"],
    repository: "https://github.com/Jash275/Excel-Automation-Data-Cleaning-Pipeline",
    structure: ["main.py: pipeline entry point", "scripts/: cleaning, KPI, quality-audit and Excel-report modules", "reports/: generated workbook outputs"],
    highlights: [
      "Detected 5,268 duplicate rows and 135,080 records with missing customer IDs.",
      "Computes KPIs and creates a three-sheet Excel report for cleaned data, metrics and data-quality findings."
    ],
    sections: [
      { title: "Overview", paragraphs: ["An automated cleaning and reporting pipeline for the Online Retail dataset. It applies auditable quality rules before calculating business KPIs and exporting the results."] },
      { title: "Methodology", bullets: ["Validate and clean invoice, customer, quantity and price fields.", "Remove duplicate records and invalid transactions, then calculate sales metrics.", "Write cleaned data, KPI results and quality findings to a formatted workbook."] },
      { title: "Results & findings", bullets: ["541,909 source rows; 397,884 retained after cleaning.", "The README reports 5,268 duplicates, 135,080 missing customer IDs, 10,624 nonpositive quantities and 2,517 nonpositive prices.", "Reported KPIs include revenue of 8,911,407.90 and 18,532 orders."] },
      { title: "Getting Started", paragraphs: ["The repository documents Python 3.10 or later and a command-line entry point."], code: "python -m venv .venv\n# Activate the environment, then install requirements\npip install -r requirements.txt\npython main.py" }
    ],
    gallery: [
      { src: "/images/projects/data-quality-kpi-automation-pipeline/quality-1.webp", alt: "Pipeline execution", width: 1188, height: 728 },
      { src: "/images/projects/data-quality-kpi-automation-pipeline/quality-2.webp", alt: "Clean Data sheet", width: 1400, height: 742 },
      { src: "/images/projects/data-quality-kpi-automation-pipeline/quality-3.webp", alt: "KPI Summary sheet", width: 1400, height: 745 },
      { src: "/images/projects/data-quality-kpi-automation-pipeline/quality-4.webp", alt: "Data Quality Report sheet", width: 1400, height: 743 },
    ]
  },
  {
    name: "Automotive MES Traceability & Analytics",
    slug: "automotive-mes-traceability-analytics",
    summary: "A simulated assembly line where one supplier lot is traced to 148 of 600 units.",
    coverCaption: "600 simulated units in build order. Bright squares used supplier lot L-CAL-2207.",
    colors: { field: "#4a2e10", shape: "#ffc46b" },
    description: "A simulated automotive assembly-line MES using an ISA-95 model, PLC–MES interlocks, BOM verification, press and torque validation, and supplier-lot containment.",
    tags: ["Python", "SQL", "SQLite", "Pytest", "Matplotlib", "ISA-95"],
    repository: "https://github.com/Jash275/Automotive-MES-Traceability-Analytics",
    structure: ["Simulation and application code for MES workflow", "docs/: interlock rules, OPC UA tag map and acceptance tests", "output/figures/: generated production and quality charts", "tests/: Pytest suite"],
    highlights: [
      "Documents 13 interlock rules, an OPC UA tag map and Site Acceptance Test scripts; includes 23 Pytest cases.",
      "A supplier-lot containment query traces 148 affected units within a 600-unit simulation.",
      "Reports first-pass yield and rolled throughput yield metrics."
    ],
    sections: [
      { title: "Overview", paragraphs: ["A fictional automotive assembly-line manufacturing execution system simulation that models traceability, quality gates and production analytics across stations."] },
      { title: "Key features", bullets: ["PLC–MES interlocks and poka-yoke bill-of-material verification.", "Press and torque validation, nonconformance handling and supplier-lot containment.", "ISA-95-oriented architecture, OPC UA tag mapping and acceptance-test scripts."] },
      { title: "Results & findings", bullets: ["The README documents a 600-unit, one-week run: 586 packed, 6 packed after rework and 8 scrapped.", "Reported RTY is 0.9766; the simulation records 21 Andon events.", "Containment identifies 148 affected units from supplier lot L-CAL-2207."] },
      { title: "Getting Started", paragraphs: ["The repository documents Python 3.10 or later, a 600-unit simulation and a pytest suite."], code: "pip install -r requirements.txt\npython simulate.py --units 600\npytest -v" }
    ],
    gallery: [{ src: "/images/projects/automotive-mes-traceability-analytics/mes-1.webp", alt: "First-pass yield by station", width: 1050, height: 600 }, { src: "/images/projects/automotive-mes-traceability-analytics/mes-2.webp", alt: "Torque validation at operation 40", width: 1050, height: 600 }]
  },
  {
    name: "Loan Portfolio Risk & Collection Analytics",
    slug: "loan-portfolio-risk-collection-analytics",
    summary: "On synthetic data, the median credit-score change falls 3 points below healthy peers, three months before default.",
    coverCaption: "Median 3-month credit-score change against healthy peers, from 11 months before default to the month of default.",
    colors: { field: "#2c2558", shape: "#c3b2ff" },
    description: "An observational matched-pair study on synthetic loan data. It compares each defaulting borrower with five similar healthy borrowers to look for behaviour that changes before default.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    repository: "https://github.com/Jash275/Loan-Portfolio-Risk-Collection-Analytics",
    highlights: [
      "Analyzes 135,000 originations and 1,048,575 monthly performance records across 58,275 borrowers.",
      "Uses horizon-aware 5:1 matching; median standardized distance is 0.0899 and 83.05% of pairs match loan amounts exactly.",
      "Three-month credit-score velocity and revolving-utilization changes diverge at T-3 in the reported analysis."
    ],
    sections: [
      { title: "Overview", paragraphs: ["The framework studies early warning indicators by benchmarking defaulting borrowers against five healthy peers with similar origination profiles. It compares trajectories from eleven months before default through the default month, aiming to distinguish leading behavioral changes from coincident delinquency signals."] },
      { title: "Methodology", bullets: ["Filter healthy comparison borrowers to those active through the defaulting borrower's matching month on book.", "Standardize origination credit score, debt-to-income, revolving utilization and loan amount; select five nearest healthy peers.", "Compare six monthly measures against the median trajectory of each matched peer group and run matching sensitivity diagnostics."] },
      { title: "Results & findings", bullets: ["The README reports 6,580 defaulters, 32,900 matched-control rows, and 61,808 borrower-month trajectory records.", "At T-3, the median credit-score velocity gap is -3 points and the revolving-utilization velocity gap is +0.006 (+0.6%).", "At T-0, the reported delinquency gap reaches 90 DPD and payment-ratio gap is -1. These are observational findings, not causal estimates."] },
      { title: "Project structure", bullets: ["data/: origination and monthly performance inputs, matched controls, trajectory tables and matching diagnostics.", "scripts/: ingestion checks, matched-control construction, validation, sensitivity analysis and trajectory reporting."] },
      { title: "Getting Started", paragraphs: ["The README documents Python 3.10 or later. Run the scripts sequentially from the repository root after installing requirements."], code: "git clone https://github.com/Jash275/Loan-Portfolio-Risk-Collection-Analytics.git\ncd Loan-Portfolio-Risk-Collection-Analytics\npython -m venv venv\n.\\venv\\Scripts\\activate\npip install -r requirements.txt\npython scripts/inspect_dataset.py\npython scripts/default_history_analysis.py\npython scripts/build_matched_control.py\npython scripts/inspect_loan_matching.py\npython scripts/validate_matching.py\npython scripts/validate_unmatched_features.py\npython scripts/matching_sensitivity_analysis.py\npython scripts/trajectory_builder.py\npython scripts/trajectory_analysis.py" }
    ]
  }
];
