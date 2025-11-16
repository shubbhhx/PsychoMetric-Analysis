import pandas as pd
import os
from pathlib import Path

class DataLoader:
    def __init__(self, output_dir=None):
        # Use absolute path to outputs directory
        if output_dir is None:
            # Get path: backend/app/data_loader.py -> go up 3 levels -> project root -> outputs/
            base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
            output_dir = os.path.join(base_dir, 'outputs')
        self.output_dir = output_dir
        self.data = {}
        self.load_all_data()
    
    def load_all_data(self):
        """Load all CSV files from outputs directory"""
        print(f"Loading data from: {self.output_dir}")
        if not os.path.exists(self.output_dir):
            print(f"Warning: Output directory not found at {self.output_dir}")
            return
        
        print(f"Files in {self.output_dir}: {os.listdir(self.output_dir)}")
        
        try:
            self.data['class_insights'] = pd.read_csv(os.path.join(self.output_dir, 'class_insights.csv'))
            print(f"✓ Loaded class_insights: {len(self.data['class_insights'])} rows")
            self.data['student_scores'] = pd.read_csv(os.path.join(self.output_dir, 'student_scores.csv'))
            print(f"✓ Loaded student_scores: {len(self.data['student_scores'])} rows")
            self.data['model_metrics'] = pd.read_csv(os.path.join(self.output_dir, 'model_metrics.csv'))
            print(f"✓ Loaded model_metrics")
            self.data['high_confidence'] = pd.read_csv(os.path.join(self.output_dir, 'high_confidence.csv'))
            print(f"✓ Loaded high_confidence: {len(self.data['high_confidence'])} rows")
            self.data['low_confidence'] = pd.read_csv(os.path.join(self.output_dir, 'low_confidence.csv'))
            print(f"✓ Loaded low_confidence: {len(self.data['low_confidence'])} rows")
            self.data['high_stress'] = pd.read_csv(os.path.join(self.output_dir, 'high_stress.csv'))
            print(f"✓ Loaded high_stress: {len(self.data['high_stress'])} rows")
            self.data['low_happiness'] = pd.read_csv(os.path.join(self.output_dir, 'low_happiness.csv'))
            print(f"✓ Loaded low_happiness: {len(self.data['low_happiness'])} rows")
            print("✓ All data loaded successfully!")
        except Exception as e:
            print(f"Error loading data: {e}")
            import traceback
            traceback.print_exc()
    
    def get_class_overview(self):
        """Get class-wide statistics"""
        if 'class_insights' not in self.data:
            return {}
        
        df = self.data['class_insights']
        return {
            'total_students': len(df),
            'avg_confidence': float(df['Confidence'].mean()),
            'avg_happiness': float(df['Happiness'].mean()),
            'avg_mental_pressure': float(df['MentalPressure'].mean()),
            'high_stress_count': int(df['HighStressFlag'].sum()),
            'low_confidence_count': int(df['LowConfidenceFlag'].sum()),
            'low_happiness_count': int(df['LowHappinessFlag'].sum()),
        }
    
    def get_student_details(self, student_name):
        """Get detailed information for a specific student"""
        if 'class_insights' not in self.data:
            return None
        
        df = self.data['class_insights']
        student = df[df['Name'] == student_name]
        
        if student.empty:
            return None
        
        row = student.iloc[0]
        return {
            'name': row['Name'],
            'confidence': float(row['Confidence']),
            'confidence_percentile': float(row['Confidence_percentile']),
            'happiness': float(row['Happiness']),
            'happiness_percentile': float(row['Happiness_percentile']),
            'mental_pressure': float(row['MentalPressure']),
            'mental_pressure_percentile': float(row['MentalPressure_percentile']),
            'cluster': int(row['Cluster']),
            'pca1': float(row['PCA1']),
            'pca2': float(row['PCA2']),
            'suggestion': str(row['Suggestion']),
            'high_stress_flag': int(row['HighStressFlag']),
            'low_confidence_flag': int(row['LowConfidenceFlag']),
            'low_happiness_flag': int(row['LowHappinessFlag']),
            'high_confidence_flag': int(row['HighConfidenceFlag']),
        }
    
    def get_all_students(self):
        """Get list of all students"""
        if 'class_insights' not in self.data:
            return []
        
        df = self.data['class_insights']
        students = []
        for _, row in df.iterrows():
            students.append({
                'name': row['Name'],
                'confidence': float(row['Confidence']),
                'happiness': float(row['Happiness']),
                'mental_pressure': float(row['MentalPressure']),
                'cluster': int(row['Cluster']),
                'high_stress': int(row['HighStressFlag']),
                'low_confidence': int(row['LowConfidenceFlag']),
                'low_happiness': int(row['LowHappinessFlag']),
            })
        return students
    
    def get_cluster_analysis(self):
        """Get cluster-based analysis"""
        if 'class_insights' not in self.data:
            return []
        
        df = self.data['class_insights']
        clusters = []
        
        for cluster_id in sorted(df['Cluster'].unique()):
            cluster_data = df[df['Cluster'] == cluster_id]
            clusters.append({
                'cluster_id': int(cluster_id),
                'size': len(cluster_data),
                'avg_confidence': float(cluster_data['Confidence'].mean()),
                'avg_happiness': float(cluster_data['Happiness'].mean()),
                'avg_mental_pressure': float(cluster_data['MentalPressure'].mean()),
                'members': cluster_data['Name'].tolist(),
            })
        
        return clusters
    
    def get_model_metrics(self):
        """Get ML model performance metrics"""
        if 'model_metrics' not in self.data:
            return []
        
        df = self.data['model_metrics']
        metrics = []
        
        for _, row in df.iterrows():
            metrics.append({
                'label': row['label'],
                'accuracy': float(row['accuracy']) if pd.notna(row['accuracy']) else None,
                'tn': float(row['tn']) if pd.notna(row['tn']) else None,
                'fp': float(row['fp']) if pd.notna(row['fp']) else None,
                'fn': float(row['fn']) if pd.notna(row['fn']) else None,
                'tp': float(row['tp']) if pd.notna(row['tp']) else None,
            })
        
        return metrics

# Global instance
_loader = None

def get_loader():
    global _loader
    if _loader is None:
        _loader = DataLoader()
    return _loader
