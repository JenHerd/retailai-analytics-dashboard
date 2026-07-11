# RetailAI Analytics Dashboard

An enterprise-grade, data-driven analytical web application that implements unsupervised machine learning techniques to discover transactional purchasing patterns and behavioral customer segments within the cosmetics and skincare retail sector. Developed as a mini-project for **CSC 649: Special Topics in Computer Science** at **Universiti Teknologi MARA Kampus Kuala Terengganu**.

## 📊 Project Overview

This platform decouples complex data science processing from consumer visualization by combining a robust Python data mining pipeline with a high-fidelity React interactive dashboard. The system aggregates historical transaction records into structural customer metrics to optimize cross-selling models and precision marketing initiatives.

### Key Data Mining Steps:

1.  **RFM Feature Engineering:** Aggregates raw transactional line items into distinct customer behavioral matrices quantified by Recency, Frequency, and Monetary value.

2.  **K-Means Clustering ($k=4$):** Standardizes the RFM values and sections the customer base into four structurally distinct profiles using Euclidean distance calculations.

3.  **Apriori Association Mapping:** Isolates the high-value "VIP" customer cluster dataset to extract positive-lift cross-selling product bundles.

---

## 🚀 Key Features

- **Interactive 3D Customer Matrix:** A fully responsive, hardware-accelerated 3D scatter plot built with SVG geometry allowing full drag-to-rotate inspection of the 17,415 customer nodes mapped across RFM vectors.
- **Dynamic Rule Engine Matrix:** A customized interactive Bubble Chart plotting Apriori itemset Support against Confidence, scaling bubble radiuses by their relative mathematical Lift strengths.
- **Actionable Cross-Sell Flow:** A tabular layout showcasing strong association pairings complete with text-based keyword automated categorization and simulated web-hook storefront configuration deployment widgets.
- **Local CSV File Pipeline:** Uses asynchronous client-side parsing engines via `PapaParse` to decouple heavy frontend layout rendering from local file system analytics logs.

---

## 🛠 Tech Stack

### Data Pipeline & Machine Learning

- **Language:** Python
- **Libraries:** Pandas, NumPy, Scikit-Learn, MLxtend

### Frontend Web Framework

- **Framework:** React (Vite SPA template)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4 Architecture)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **CSV Parsing:** PapaParse

---

## 📁 Project Directory Structure

```text
RETAIL-AI-ANALYTICS-DASHBOARD/
├── machine_learning/             # Backend Python analytics workspace
│   ├── preprocessing.ipynb       # Jupyter notebook containing data cleaning & mining scripts
│   ├── Global skincare...xlsx    # Raw corporate e-commerce database transaction logs
│   └── app.py                    # Supplementary model compilation runner
├── public/                       # Local decoupled static CSV output datastore
│   ├── rfm_clusters_final.csv    # Exported K-Means customer coordinates data
│   └── vip_association_rules.csv # Exported high-lift Apriori cross-sell rules data
├── src/                          # Modern React web client space
│   ├── components/               # High-fidelity dashboard application views
│   │   ├── AprioriSection.tsx    # Market basket bubble metrics and tables engine
│   │   ├── KMeansSection.tsx     # 3D spatial matrix render template
│   │   ├── MetricCards.tsx       # Dynamic high-level KPI visual summary chips
│   │   ├── OverviewSection.tsx   # Project details and pipeline integrity tracker
│   │   ├── SettingsSection.tsx   # Simulated parameter controls HUD mapping
│   │   ├── Header.tsx            # Global dashboard title and clock banner layout
│   │   └── Sidebar.tsx           # Dynamic single-page navigation layout menu
│   ├── types.ts                  # Core strict TypeScript object interfaces
│   ├── App.tsx                   # Central route logic traffic coordinator
│   ├── index.css                 # Custom glassmorphic utilities and styles
│   ├── main.tsx                  # Web deployment client bootstrapping node
│   └── vite-env.d.ts             # Global environment assets references configurations
├── index.html                    # Root browser application core container
├── package.json                  # Node client manifest and packages mapping registry
├── tsconfig.json                 # TypeScript strict compilation configurations
└── vite.config.ts                # Bundle optimization setup parameters

```

---

## 💻 Installation & Setup

### Frontend Dashboard Environment Setup

1. **Clone the repository:**

```bash
git clone https://github.com/YOUR-USERNAME/retailai-analytics-dashboard.git
cd retailai-analytics-dashboard

```

2. **Install frontend node dependencies:**

```bash
npm install

```

3. **Launch the local Vite environment development server:**

```bash
npm run dev

```

_The dashboard application will automatically open and compile at `http://localhost:3000/`._

### Data Science Implementation Workspace

To run or replicate the core analytical processing, navigate to the machine learning directory and execute the Jupyter notebook workspace inside an environment configured with required data libraries:

```bash
pip install pandas numpy scikit-learn mlxtend jupyter
cd machine_learning
jupyter notebook preprocessing.ipynb

```

---

## 📉 Algorithmic Specifications

### K-Means Customer Clustering Parameters

- **Optimal Clusters ($K$):** 4 profiles resolved mathematically via the Elbow Method.

- **Distance Metric Evaluation:** Standard Euclidean Spatial Vector Distance.

- **Primary Profiles Engineered:** Cluster 3 (VIPs), Cluster 2 (Loyal Champions), Cluster 1 (Recent Buyers), and Cluster 0 (Churned).

### Apriori Association Engine Thresholds

- **Isolating Focus Constraint:** Filtered exclusively for Cluster 3 (VIP Segment).

- **Minimum Support:** 2.0% (0.02 base probability filtering boundary).

- **Minimum Confidence:** 30.0% (0.30 structural accuracy likelihood constraint).

- **Strongest Combination Rule Recovered:** Accessories + Nail care products ➔ Eye shadows and pencils (Lift: 2.07).

---

## 👥 Contributors (Group Members)

This mini-project was designed, implemented, and compiled by the following team members from group **T5CDCS2305B1**:

- **MUHAMMAD AMIRUL HUSNI BIN KAMAL ARIFIN** (2024757817)

- **MUHAMAD FARIS BIN MOHD ROZI** (2024962977)

- **NIK NASYAD BIN NIK SHAUKI** (2024752633)

- **ALIF DANIAL BIN AMIN NASIR** (2024540075)

**Prepared For:** DR. WAN SAFRA DIYANA BINTI WAN ABDUL GHANI
