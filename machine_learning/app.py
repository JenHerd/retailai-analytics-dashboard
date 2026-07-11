import streamlit as st
import pandas as pd
import plotly.express as px
import os

# 1. Page Configuration (This must be the very first Streamlit command)
st.set_page_config(
    page_title="Cosmetic Retail Analytics",
    page_icon="💄",
    layout="wide",
    initial_sidebar_state="expanded"
)

# 2. Application Title & Header
st.title("🛒 E-Commerce Purchasing Patterns Dashboard")
st.markdown("### K-Means Clustering & Apriori Market Basket Analysis")
st.markdown("---")

# 3. Data Loading Strategy (Cached for high performance)
# The @st.cache_data decorator ensures Streamlit only loads these CSVs once, 
# preventing the app from slowing down every time you click a button.
@st.cache_data
def load_data():
    base_path = "dashboard_data"
    rfm_path = os.path.join(base_path, "rfm_clusters_final.csv")
    rules_path = os.path.join(base_path, "vip_association_rules.csv")
    
    try:
        rfm_df = pd.read_csv(rfm_path)
        rules_df = pd.read_csv(rules_path)
        return rfm_df, rules_df
    except FileNotFoundError:
        st.error("Error: Backend data not found. Please ensure the 'dashboard_data' folder contains the exported CSVs.")
        return None, None

# Execute the loading function
rfm, rules = load_data()

# 4. Initial UI Verification Layout
if rfm is not None and rules is not None:
    st.success("Backend data successfully loaded into the dashboard environment!")
    
    # Create a two-column layout for a clean, professional aesthetic
    col1, col2 = st.columns(2)
    
    with col1:
        st.subheader("Customer Segments Overview (RFM)")
        # Display the first 5 rows of the K-Means data
        st.dataframe(rfm.head(), use_container_width=True)
        
    with col2:
        st.subheader("VIP Association Rules Overview (Apriori)")
        # Display the strongest Market Basket rules
        st.dataframe(rules.head(), use_container_width=True)

# --- 5. Visualizing K-Means Clusters ---
st.markdown("---")
st.subheader("📊 Customer Segmentation Analysis")

# Convert 'Cluster' to a string so Plotly treats it as a distinct category, not a continuous number
rfm['Cluster Name'] = "Cluster " + rfm['Cluster'].astype(str)

# Create an interactive 3D Scatter Plot
fig_cluster = px.scatter_3d(
    rfm,
    x='Recency',
    y='Frequency',
    z='Monetary',
    color='Cluster Name',
    title="3D RFM Cluster Distribution",
    opacity=0.6,
    color_discrete_sequence=px.colors.qualitative.Plotly # Professional color palette
)

# Update layout for a cleaner look
fig_cluster.update_layout(margin=dict(l=0, r=0, b=0, t=40))

# Render the chart in Streamlit
st.plotly_chart(fig_cluster, use_container_width=True)

# --- 6. Visualizing Market Basket Rules (Apriori) ---
st.markdown("---")
st.subheader("🔗 VIP Cross-Selling Opportunities")

# --- NEW: Sidebar Controls ---
st.sidebar.header("⚙️ Dashboard Controls")
st.sidebar.markdown("Filter the association rules by their Lift score.")
# Create a slider that defaults to a lift of 1.5
min_lift = st.sidebar.slider("Minimum Lift Threshold", 
                             min_value=1.0, 
                             max_value=float(rules['lift'].max()), 
                             value=1.5, 
                             step=0.1)

# Filter the dataset based on the user's slider input
filtered_rules = rules[rules['lift'] >= min_lift]

# Helper function to clean up the 'frozenset' text from the CSV export
def clean_rule_text(rule_string):
    return str(rule_string).replace("frozenset({", "").replace("})", "").replace("'", "")

# Apply the cleanup to the FILTERED dataset
filtered_rules.loc[:, 'antecedents_clean'] = filtered_rules['antecedents'].apply(clean_rule_text)
filtered_rules.loc[:, 'consequents_clean'] = filtered_rules['consequents'].apply(clean_rule_text)
filtered_rules.loc[:, 'Rule'] = filtered_rules['antecedents_clean'] + " ➔ " + filtered_rules['consequents_clean']

# Create the interactive Scatter Plot using the FILTERED dataset
fig_rules = px.scatter(
    filtered_rules,
    x="support",
    y="confidence",
    size="lift",
    color="lift",
    hover_name="Rule",
    title=f"Association Rules (Showing Lift $\ge$ {min_lift})",
    labels={
        "support": "Support (Transaction Frequency)", 
        "confidence": "Confidence (Cross-Sell Probability)"
    },
    color_continuous_scale=px.colors.sequential.Sunsetdark,
    size_max=20
)

# Render the chart
st.plotly_chart(fig_rules, use_container_width=True)

# Add a text summary below the chart
st.info(f"Currently displaying **{len(filtered_rules)}** high-value cross-selling rules.")