from flask import Flask, render_template, request, jsonify, send_file
import json
import os
from datetime import datetime

app = Flask(__name__)

# Configuration
TEMPLATES_DIR = 'saved_templates'
if not os.path.exists(TEMPLATES_DIR):
    os.makedirs(TEMPLATES_DIR)

@app.route('/')
def index():
    """Serve the main editor interface"""
    return render_template('index.html')

@app.route('/api/save-template', methods=['POST'])
def save_template():
    """Save a template to the server"""
    try:
        data = request.json
        template_name = data.get('name', f'template_{datetime.now().strftime("%Y%m%d_%H%M%S")}')
        template_html = data.get('html', '')
        template_css = data.get('css', '')

        # Sanitize filename
        safe_name = "".join(c for c in template_name if c.isalnum() or c in (' ', '-', '_')).rstrip()

        template_data = {
            'name': template_name,
            'html': template_html,
            'css': template_css,
            'created': datetime.now().isoformat()
        }

        filepath = os.path.join(TEMPLATES_DIR, f'{safe_name}.json')
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(template_data, f, indent=2)

        return jsonify({'success': True, 'message': 'Template saved successfully', 'filename': safe_name})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/load-template/<filename>', methods=['GET'])
def load_template(filename):
    """Load a saved template"""
    try:
        filepath = os.path.join(TEMPLATES_DIR, f'{filename}.json')
        if not os.path.exists(filepath):
            return jsonify({'success': False, 'message': 'Template not found'}), 404

        with open(filepath, 'r', encoding='utf-8') as f:
            template_data = json.load(f)

        return jsonify({'success': True, 'data': template_data})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/list-templates', methods=['GET'])
def list_templates():
    """List all saved templates"""
    try:
        templates = []
        for filename in os.listdir(TEMPLATES_DIR):
            if filename.endswith('.json'):
                filepath = os.path.join(TEMPLATES_DIR, filename)
                with open(filepath, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    templates.append({
                        'filename': filename[:-5],  # Remove .json extension
                        'name': data.get('name', filename),
                        'created': data.get('created', '')
                    })

        # Sort by creation date (newest first)
        templates.sort(key=lambda x: x.get('created', ''), reverse=True)

        return jsonify({'success': True, 'templates': templates})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/delete-template/<filename>', methods=['DELETE'])
def delete_template(filename):
    """Delete a saved template"""
    try:
        filepath = os.path.join(TEMPLATES_DIR, f'{filename}.json')
        if os.path.exists(filepath):
            os.remove(filepath)
            return jsonify({'success': True, 'message': 'Template deleted successfully'})
        else:
            return jsonify({'success': False, 'message': 'Template not found'}), 404
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/export', methods=['POST'])
def export_html():
    """Export the current design as a standalone HTML file"""
    try:
        data = request.json
        html_content = data.get('html', '')
        css_content = data.get('css', '')

        # Create a complete standalone HTML file
        full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exported Template</title>
    <style>
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}
        body {{
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }}
        {css_content}
    </style>
</head>
<body>
{html_content}
</body>
</html>"""

        # Save to a temporary file and send it
        export_filename = f'exported_template_{datetime.now().strftime("%Y%m%d_%H%M%S")}.html'
        export_path = os.path.join(TEMPLATES_DIR, export_filename)

        with open(export_path, 'w', encoding='utf-8') as f:
            f.write(full_html)

        return send_file(export_path, as_attachment=True, download_name=export_filename)
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

if __name__ == '__main__':
    print("=" * 50)
    print("HTML Template Studio - Offline Editor")
    print("=" * 50)
    print("Starting server at http://localhost:5000")
    print("Press Ctrl+C to stop the server")
    print("=" * 50)
    app.run(debug=True, host='0.0.0.0', port=5000)
