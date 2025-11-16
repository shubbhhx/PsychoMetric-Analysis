## Psychometric Analysis Pipeline

This script reads `data.csv`, computes per-student scores for Confidence, Happiness, and Mental Pressure (with correct reverse-scoring), generates per-student plots, and performs class-wide ML analysis (PCA + KMeans), exporting insights to CSV.

### What it produces
- `outputs/student_scores.csv`: Average scale scores per student.
- `outputs/class_insights.csv`: Scores, percentiles, PCA coords, and cluster label.
- `outputs/plots/<Name>.png`: Single combined plot (three bars) titled with student name.
- `outputs/high_confidence.csv`: Students with Confidence ≥ 4.0.
- `outputs/low_confidence.csv`: Students with Confidence ≤ 2.5.
- `outputs/high_stress.csv`: Students with Mental Pressure ≥ 4.0.
- `outputs/low_happiness.csv`: Students with Happiness ≤ 2.5.
- Suggestions are embedded in `outputs/class_insights.csv` under the `Suggestion` column (rule-based, plus a short cluster hint).
- Supervised ML metrics:
  - `outputs/model_metrics.csv`: Accuracy and confusion matrix counts (tn, fp, fn, tp) per label.
  - `outputs/predictions_HighStressFlag.csv` (and similarly for LowConfidenceFlag, LowHappinessFlag): test-set predictions for inspection.

### Data expectations
- The CSV contains the columns:
  - `Name` plus question columns labeled with prefixes like `1. ...` to `90. ...`
  - Responses use a Likert scale text: `Strongly Disagree`, `Disagree`, `Neutral`, `Agree`, `Strongly Agree`.
  - Missing answers are allowed and ignored in per-scale averages.

### Scoring
- Confidence: Q1–Q25 direct, Q26–Q30 reverse-scored.
- Happiness: Q31–Q55 direct, Q56–Q60 reverse-scored.
- Mental Pressure: Q61–Q85 direct, Q86–Q90 reverse-scored.
- Scores are averaged to 1–5.

### Install and run (Windows PowerShell)
```powershell
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
python analyze_psychometric.py
```

Results will be in the `outputs` folder.


