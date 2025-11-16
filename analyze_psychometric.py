import os
import re
from typing import Dict, List, Tuple

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, accuracy_score


LIKERT_MAP: Dict[str, int] = {
    "Strongly Disagree": 1,
    "Disagree": 2,
    "Neutral": 3,
    "Agree": 4,
    "Strongly Agree": 5,
}


def sanitize_filename(name: str) -> str:
    sanitized = re.sub(r"[^\w\s\-\.]", "", name, flags=re.UNICODE)
    sanitized = re.sub(r"\s+", "_", sanitized.strip())
    return sanitized or "student"


def get_scale_columns(df: pd.DataFrame) -> Tuple[List[str], List[str], List[str]]:
    # Columns are labeled with the question text starting with an index like "1. I believe ..."
    # We will detect by prefix "n. " where n is in the ranges below.
    def has_q_prefix(col: str, start: int, end: int) -> bool:
        return any(col.startswith(f"{i}.") or col.startswith(f"{i}. ") for i in range(start, end + 1))

    confidence_cols = [c for c in df.columns if has_q_prefix(c, 1, 30)]
    happiness_cols = [c for c in df.columns if has_q_prefix(c, 31, 60)]
    pressure_cols = [c for c in df.columns if has_q_prefix(c, 61, 90)]
    return confidence_cols, happiness_cols, pressure_cols


def reverse_score(series: pd.Series) -> pd.Series:
    # Reverse on 1..5 scale => new = 6 - x
    return series.apply(lambda x: 6 - x if pd.notna(x) else np.nan)


def map_likert(df: pd.DataFrame, columns: List[str]) -> pd.DataFrame:
    mapped = df[columns].replace(LIKERT_MAP).infer_objects(copy=False)
    # Coerce any leftover non-mapped or empty strings to NaN, then numeric
    mapped = mapped.apply(pd.to_numeric, errors="coerce")
    return mapped


def compute_subscale_scores(row: pd.Series, cols_direct: List[str], cols_reverse: List[str]) -> float:
    vals_direct = row[cols_direct]
    vals_reverse = 6 - row[cols_reverse]  # reverse scoring
    all_vals = pd.concat([vals_direct, vals_reverse], axis=0)
    if all_vals.notna().sum() == 0:
        return np.nan
    return float(all_vals.mean())


def per_student_plots(df_scores: pd.DataFrame, out_dir: str) -> None:
    os.makedirs(out_dir, exist_ok=True)
    for _, r in df_scores.iterrows():
        name = str(r["Name"]).strip()
        safe = sanitize_filename(name)

        # Single combined plot with three bars
        metrics = ["Confidence", "Happiness", "MentalPressure"]
        scores = [r[m] for m in metrics]
        colors = ["#4F81BD", "#9BBB59", "#C0504D"]

        plt.figure(figsize=(6, 4), dpi=150)
        bars = plt.bar(metrics, scores, color=colors)
        plt.ylim(1, 5)
        plt.ylabel("Average score (1-5)")
        plt.title(name)
        for bar, v in zip(bars, scores):
            plt.text(bar.get_x() + bar.get_width() / 2.0, v + 0.05, f"{v:.2f}", ha="center", va="bottom", fontsize=9)
        fname = os.path.join(out_dir, f"{safe}.png")
        plt.tight_layout()
        plt.savefig(fname)
        plt.close()


def run_ml_and_insights(df_numeric_all_items: pd.DataFrame, df_scores: pd.DataFrame) -> pd.DataFrame:
    # Prepare item-level matrix (handle NaN by imputing item medians)
    X = df_numeric_all_items.copy()
    X_impute = X.apply(lambda col: col.fillna(col.median()), axis=0)

    # Standardize
    scaler = StandardScaler()
    X_std = scaler.fit_transform(X_impute.values)

    # PCA for 2 components (for visualization/compactness)
    pca = PCA(n_components=2, random_state=42)
    X_pca = pca.fit_transform(X_std)

    # KMeans clustering (3 segments by default)
    kmeans = KMeans(n_clusters=3, random_state=42, n_init="auto")
    clusters = kmeans.fit_predict(X_std)

    # Compute percentiles for each scale
    def pct_rank(series: pd.Series) -> pd.Series:
        return series.rank(pct=True) * 100.0

    df_out = df_scores.copy()
    df_out["Confidence_percentile"] = pct_rank(df_out["Confidence"])
    df_out["Happiness_percentile"] = pct_rank(df_out["Happiness"])
    df_out["MentalPressure_percentile"] = pct_rank(df_out["MentalPressure"])
    df_out["Cluster"] = clusters
    df_out["PCA1"] = X_pca[:, 0]
    df_out["PCA2"] = X_pca[:, 1]

    # Simple flags
    df_out["HighStressFlag"] = (df_out["MentalPressure"] >= 4.0).astype(int)
    df_out["LowConfidenceFlag"] = (df_out["Confidence"] <= 2.5).astype(int)
    df_out["LowHappinessFlag"] = (df_out["Happiness"] <= 2.5).astype(int)
    df_out["HighConfidenceFlag"] = (df_out["Confidence"] >= 4.0).astype(int)

    # Cluster-level quick description
    cluster_means = df_out.groupby("Cluster")[["Confidence", "Happiness", "MentalPressure"]].mean()
    cluster_desc: Dict[int, str] = {}
    for cid, row in cluster_means.iterrows():
        parts: List[str] = []
        if row["Confidence"] >= 3.8:
            parts.append("higher confidence")
        elif row["Confidence"] <= 2.6:
            parts.append("lower confidence")
        if row["Happiness"] >= 3.8:
            parts.append("higher happiness")
        elif row["Happiness"] <= 2.6:
            parts.append("lower happiness")
        if row["MentalPressure"] >= 3.8:
            parts.append("higher stress")
        elif row["MentalPressure"] <= 2.6:
            parts.append("lower stress")
        cluster_desc[cid] = ", ".join(parts) if parts else "balanced profile"

    # Per-student suggestions (rule-based)
    suggestions: List[str] = []
    for _, r in df_out.iterrows():
        sug: List[str] = []
        if r["HighStressFlag"] == 1 and r["LowConfidenceFlag"] == 1:
            sug.append("Prioritize stress reduction and confidence-building (time planning, mock interviews, incremental goals).")
        elif r["HighStressFlag"] == 1:
            sug.append("Adopt stress management (sleep hygiene, task batching, Pomodoro, weekly planning).")
        if r["LowHappinessFlag"] == 1:
            sug.append("Enhance well-being (regular exercise, social time, gratitude journaling, speak with mentor).")
        if r["HighConfidenceFlag"] == 1 and r["HighStressFlag"] == 0 and r["LowHappinessFlag"] == 0:
            sug.append("Leverage strengths with leadership/peer mentoring; maintain habits that work.")
        if not sug:
            sug.append("Maintain balance; review workload and keep consistent routines.")
        # Append cluster hint
        sug.append(f"Cluster hint: {cluster_desc.get(r['Cluster'], 'balanced profile')}.")
        suggestions.append(" ".join(sug))
    df_out["Suggestion"] = suggestions

    return df_out


def build_and_eval_model(X: pd.DataFrame, y: pd.Series, label_name: str, names: pd.Series, out_dir: str) -> Dict[str, float]:
    mask = y.notna()
    Xy = X.loc[mask]
    yy = y.loc[mask].astype(int)
    nn = names.loc[mask]

    # If only one class exists, skip training and return NaN metrics
    if len(np.unique(yy.values)) < 2:
        preds_path = os.path.join(out_dir, f"predictions_{label_name}.csv")
        pd.DataFrame({"Name": [], f"True_{label_name}": [], f"Pred_{label_name}": []}).to_csv(preds_path, index=False)
        return {"label": label_name, "accuracy": np.nan, "tn": np.nan, "fp": np.nan, "fn": np.nan, "tp": np.nan}

    # Impute and scale
    X_impute = Xy.apply(lambda col: col.fillna(col.median()), axis=0)
    X_train, X_test, y_train, y_test, n_train, n_test = train_test_split(
        X_impute.values, yy.values, nn.values, test_size=0.3, random_state=42, stratify=yy.values if len(np.unique(yy.values)) > 1 else None
    )
    scaler = StandardScaler()
    X_train_std = scaler.fit_transform(X_train)
    X_test_std = scaler.transform(X_test)

    clf = LogisticRegression(max_iter=1000, class_weight="balanced")
    clf.fit(X_train_std, y_train)
    y_pred = clf.predict(X_test_std)
    acc = float(accuracy_score(y_test, y_pred))
    tn, fp, fn, tp = confusion_matrix(y_test, y_pred, labels=[0, 1]).ravel() if len(np.unique(y_test)) > 1 else (np.nan, np.nan, np.nan, np.nan)

    # Save predictions
    preds_df = pd.DataFrame({
        "Name": n_test,
        f"True_{label_name}": y_test,
        f"Pred_{label_name}": y_pred,
    })
    preds_path = os.path.join(out_dir, f"predictions_{label_name}.csv")
    preds_df.to_csv(preds_path, index=False)

    return {
        "label": label_name,
        "accuracy": acc,
        "tn": float(tn) if not np.isnan(tn) else np.nan,
        "fp": float(fp) if not np.isnan(fp) else np.nan,
        "fn": float(fn) if not np.isnan(fn) else np.nan,
        "tp": float(tp) if not np.isnan(tp) else np.nan,
    }


def main():
    input_csv = os.path.join(os.getcwd(), "data.csv")
    if not os.path.exists(input_csv):
        raise FileNotFoundError(f"Could not find data.csv at: {input_csv}")

    df = pd.read_csv(input_csv)

    # Identify key columns
    # Heuristic for name column
    name_col = "Name" if "Name" in df.columns else next((c for c in df.columns if c.lower().strip() == "name"), None)
    if name_col is None:
        raise ValueError("Could not find 'Name' column in CSV.")

    confidence_cols, happiness_cols, pressure_cols = get_scale_columns(df)

    # Within each scale, identify reverse-scored subsets
    conf_direct = [c for c in confidence_cols if not any(c.startswith(f"{i}.") or c.startswith(f"{i}. ") for i in range(26, 31))]
    conf_reverse = [c for c in confidence_cols if any(c.startswith(f"{i}.") or c.startswith(f"{i}. ") for i in range(26, 31))]

    happy_direct = [c for c in happiness_cols if not any(c.startswith(f"{i}.") or c.startswith(f"{i}. ") for i in range(56, 61))]
    happy_reverse = [c for c in happiness_cols if any(c.startswith(f"{i}.") or c.startswith(f"{i}. ") for i in range(56, 61))]

    press_direct = [c for c in pressure_cols if not any(c.startswith(f"{i}.") or c.startswith(f"{i}. ") for i in range(86, 91))]
    press_reverse = [c for c in pressure_cols if any(c.startswith(f"{i}.") or c.startswith(f"{i}. ") for i in range(86, 91))]

    # Map Likert to numeric for all items (31-90 included and 1-30)
    all_item_cols = confidence_cols + happiness_cols + pressure_cols
    df_items_num = map_likert(df, all_item_cols)

    # Build per-student scale scores
    records = []
    for idx, row in df_items_num.iterrows():
        conf_score = compute_subscale_scores(row, conf_direct, conf_reverse)
        happy_score = compute_subscale_scores(row, happy_direct, happy_reverse)
        press_score = compute_subscale_scores(row, press_direct, press_reverse)

        rec = {
            "Name": df.loc[idx, name_col],
            "Confidence": conf_score,
            "Happiness": happy_score,
            "MentalPressure": press_score,
        }
        records.append(rec)

    df_scores = pd.DataFrame(records)

    # Output directories
    out_dir = os.path.join(os.getcwd(), "outputs")
    plots_dir = os.path.join(out_dir, "plots")
    os.makedirs(out_dir, exist_ok=True)

    # Save per-student plots
    per_student_plots(df_scores, plots_dir)

    # Save student scores
    student_scores_csv = os.path.join(out_dir, "student_scores.csv")
    df_scores.to_csv(student_scores_csv, index=False)

    # ML analysis on the whole class
    df_insights = run_ml_and_insights(df_items_num, df_scores)
    class_insights_csv = os.path.join(out_dir, "class_insights.csv")
    df_insights.to_csv(class_insights_csv, index=False)

    # Supervised ML evaluations for derived flags
    metrics: List[Dict[str, float]] = []
    names_series = df_scores["Name"]
    metrics.append(build_and_eval_model(df_items_num, df_insights["HighStressFlag"], "HighStressFlag", names_series, out_dir))
    metrics.append(build_and_eval_model(df_items_num, df_insights["LowConfidenceFlag"], "LowConfidenceFlag", names_series, out_dir))
    metrics.append(build_and_eval_model(df_items_num, df_insights["LowHappinessFlag"], "LowHappinessFlag", names_series, out_dir))
    metrics_df = pd.DataFrame(metrics)
    metrics_df.to_csv(os.path.join(out_dir, "model_metrics.csv"), index=False)

    # Export grouped lists for convenience
    high_conf = df_insights[df_insights["HighConfidenceFlag"] == 1][["Name", "Confidence", "Confidence_percentile"]].sort_values(["Confidence", "Confidence_percentile"], ascending=[False, False])
    low_conf = df_insights[df_insights["LowConfidenceFlag"] == 1][["Name", "Confidence", "Confidence_percentile"]].sort_values(["Confidence", "Confidence_percentile"])
    high_stress = df_insights[df_insights["HighStressFlag"] == 1][["Name", "MentalPressure", "MentalPressure_percentile"]].sort_values(["MentalPressure", "MentalPressure_percentile"], ascending=[False, False])
    low_happy = df_insights[df_insights["LowHappinessFlag"] == 1][["Name", "Happiness", "Happiness_percentile"]].sort_values(["Happiness", "Happiness_percentile"])

    high_conf.to_csv(os.path.join(out_dir, "high_confidence.csv"), index=False)
    low_conf.to_csv(os.path.join(out_dir, "low_confidence.csv"), index=False)
    high_stress.to_csv(os.path.join(out_dir, "high_stress.csv"), index=False)
    low_happy.to_csv(os.path.join(out_dir, "low_happiness.csv"), index=False)

    # Short console summary
    print(f"High confidence count: {len(high_conf)}")
    print(f"Low confidence count: {len(low_conf)}")
    print(f"High stress count: {len(high_stress)}")
    print(f"Low happiness count: {len(low_happy)}")

    print(f"Done. Per-student plots saved to: {plots_dir}")
    print(f"Student scores saved to: {student_scores_csv}")
    print(f"Class insights saved to: {class_insights_csv}")


if __name__ == "__main__":
    main()


