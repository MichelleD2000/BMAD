import os
from dotenv import load_dotenv
import subprocess
from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
from automation.planner_agent import get_agent_response, render_workflow

load_dotenv()

app = Flask(__name__)
CORS(app)

@app.route("/", methods=["GET"])
def index():
    return jsonify({
        "message": "✅ BMAD Agent API is running.",
        "available_endpoints": [
            "POST /agent/start",
            "POST /agent/query",
            "POST /agent/workflow"
        ]
    })

@app.route("/agent/start", methods=["POST"])
def start_agent():
    try:
        # Ensure logs folder exists
        os.makedirs("logs", exist_ok=True)
        log_file = open("logs/agent.log", "a")

        # Run agent in background
        subprocess.Popen(
            [sys.executable, "automation/planner_agent.py"],
            stdout=log_file,
            stderr=log_file
        )

        return jsonify({"status": "Agent started successfully"}), 200

    except Exception as e:
        return jsonify({
            "error": "Exception occurred while starting agent",
            "details": str(e)
        }), 500

@app.route("/agent/query", methods=["POST"])
def agent_query():
    query = request.json.get("query")
    if not query:
        return jsonify({"error": "Missing 'query' in request body"}), 400
    try:
        response = get_agent_response(query)
        return jsonify({"response": response}), 200
    except Exception as e:
        return jsonify({"error": "Agent error", "details": str(e)}), 500

@app.route("/agent/workflow", methods=["POST"])
def trigger_workflow():
    workflow_name = request.json.get("workflow")
    workflow_map = {
        "generate_prd": "automation/workflows/generate_prd.yaml",
        "generate_user_story": "automation/workflows/generate_user_story.yaml",
        "weekly_reminder": "automation/workflows/weekly_reminder.yaml"
    }

    path = workflow_map.get(workflow_name)
    if not path:
        return jsonify({"error": f"Unknown workflow: {workflow_name}"}), 400

    try:
        render_workflow(path)
        return jsonify({"status": f"Workflow '{workflow_name}' executed."}), 200
    except Exception as e:
        return jsonify({"error": "Workflow execution failed", "details": str(e)}), 500

def cli_mode():
    subprocess.run(["python", "automation/planner_agent.py"])

if __name__ == "__main__":
    mode = os.getenv("RUN_MODE", "cli").lower()
    if mode == "cli":
        cli_mode()
    else:
        app.run(host="0.0.0.0", port=5000)
