from flask import Blueprint, jsonify
from app.data_loader import get_loader
import os

bp = Blueprint('api', __name__, url_prefix='/api')

@bp.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok', 'message': 'Backend is running'})

@bp.route('/overview', methods=['GET'])
def get_overview():
    """Get class overview statistics"""
    loader = get_loader()
    overview = loader.get_class_overview()
    return jsonify(overview)

@bp.route('/students', methods=['GET'])
def get_students():
    """Get list of all students"""
    loader = get_loader()
    students = loader.get_all_students()
    return jsonify({'students': students, 'count': len(students)})

@bp.route('/student/<name>', methods=['GET'])
def get_student(name):
    """Get details for a specific student"""
    loader = get_loader()
    student = loader.get_student_details(name)
    if student is None:
        return jsonify({'error': 'Student not found'}), 404
    return jsonify(student)

@bp.route('/clusters', methods=['GET'])
def get_clusters():
    """Get cluster analysis"""
    loader = get_loader()
    clusters = loader.get_cluster_analysis()
    return jsonify({'clusters': clusters, 'count': len(clusters)})

@bp.route('/metrics', methods=['GET'])
def get_metrics():
    """Get ML model performance metrics"""
    loader = get_loader()
    metrics = loader.get_model_metrics()
    return jsonify({'metrics': metrics})

@bp.route('/high-confidence', methods=['GET'])
def get_high_confidence():
    """Get students with high confidence"""
    loader = get_loader()
    if 'high_confidence' in loader.data:
        df = loader.data['high_confidence']
        students = []
        for _, row in df.iterrows():
            students.append({
                'name': row['Name'],
                'confidence': float(row['Confidence']),
                'percentile': float(row['Confidence_percentile']),
            })
        return jsonify({'students': students})
    return jsonify({'students': []})

@bp.route('/low-confidence', methods=['GET'])
def get_low_confidence():
    """Get students with low confidence"""
    loader = get_loader()
    if 'low_confidence' in loader.data:
        df = loader.data['low_confidence']
        students = []
        for _, row in df.iterrows():
            students.append({
                'name': row['Name'],
                'confidence': float(row['Confidence']),
                'percentile': float(row['Confidence_percentile']),
            })
        return jsonify({'students': students})
    return jsonify({'students': []})

@bp.route('/high-stress', methods=['GET'])
def get_high_stress():
    """Get students with high stress"""
    loader = get_loader()
    if 'high_stress' in loader.data:
        df = loader.data['high_stress']
        students = []
        for _, row in df.iterrows():
            students.append({
                'name': row['Name'],
                'mental_pressure': float(row['MentalPressure']),
                'percentile': float(row['MentalPressure_percentile']),
            })
        return jsonify({'students': students})
    return jsonify({'students': []})

@bp.route('/low-happiness', methods=['GET'])
def get_low_happiness():
    """Get students with low happiness"""
    loader = get_loader()
    if 'low_happiness' in loader.data:
        df = loader.data['low_happiness']
        students = []
        for _, row in df.iterrows():
            students.append({
                'name': row['Name'],
                'happiness': float(row['Happiness']),
                'percentile': float(row['Happiness_percentile']),
            })
        return jsonify({'students': students})
    return jsonify({'students': []})

@bp.route('/plot/<name>', methods=['GET'])
def get_plot(name):
    """Get student plot image"""
    import base64
    from flask import send_file
    from io import BytesIO
    
    plots_dir = os.path.join(os.path.dirname(__file__), '../../..', 'outputs', 'plots')
    
    # Sanitize filename
    safe_name = name.replace(' ', '_').replace('/', '_')
    plot_path = os.path.join(plots_dir, f"{safe_name}.png")
    
    if os.path.exists(plot_path):
        with open(plot_path, 'rb') as f:
            img_data = base64.b64encode(f.read()).decode()
        return jsonify({'plot': img_data, 'format': 'png'})
    
    return jsonify({'error': 'Plot not found'}), 404
