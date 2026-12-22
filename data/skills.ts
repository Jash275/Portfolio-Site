const audit = { name: "IT audit", slug: "it-audit-user-access-control-analysis" };
const regulatory = { name: "Regulatory risk", slug: "regulatory-risk-audit-analytics" };
const anomaly = { name: "Anomaly detection", slug: "financial-anomaly-detection-audit-dashboard" };
const quality = { name: "Data quality", slug: "data-quality-kpi-automation-pipeline" };
const mes = { name: "Automotive MES", slug: "automotive-mes-traceability-analytics" };
const loan = { name: "Loan risk", slug: "loan-portfolio-risk-collection-analytics" };

type SkillGroup = { name: string; items: string[]; projects?: { name: string; slug: string }[]; usedIn?: string; link?: { name: string; url: string } };

export const skillGroups: SkillGroup[] = [
  { name: "Audit & Risk Analytics", items: ["IT Audit", "Access Controls", "Control Testing", "Exception Reporting", "Anomaly Detection", "IFRS 9 & RWA (familiar)", "Prudential Analytics"], projects: [audit, regulatory, anomaly] },
  { name: "Programming & Databases", items: ["Python", "SQL (Joins, Window Functions, CTEs)", "MySQL", "PostgreSQL", "Java", "C", "C++", "JavaScript", "TypeScript"], projects: [regulatory, anomaly, quality, mes, loan] },
  { name: "Analytics & Business Intelligence", items: ["Power BI", "DAX", "Excel (VBA)", "Pandas", "NumPy", "Scikit-learn", "Tableau (familiar)", "OpenPyXL", "Matplotlib", "KPI Analysis", "EDA"], projects: [audit, regulatory, anomaly, quality, mes, loan] },
  { name: "GenAI, Web & DevOps", items: ["LangChain", "LlamaIndex", "RAG", "Prompt Engineering", "FAISS", "Weaviate", "AWS Bedrock", "FastAPI", "React", "Next.js (familiar)", "Node.js (familiar)", "Git/GitHub", "Docker (familiar)"], usedIn: "my ISICVA 2026 paper and this website.", link: { name: "Shopfloor platform", url: "https://github.com/Jash275/Shopfloor-Operations-Execution-Platform" } },
  { name: "Professional", items: ["Requirements Analysis", "Root Cause Analysis", "Stakeholder Communication", "Cross-functional Collaboration", "Report Writing & Presentations"] },
];
