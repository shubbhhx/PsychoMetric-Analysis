from flask import Flask
from flask_cors import CORS
import os

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Configuration
    app.config['JSON_SORT_KEYS'] = False
    
    # Register blueprints
    from app.routes import api
    app.register_blueprint(api.bp)
    
    return app
