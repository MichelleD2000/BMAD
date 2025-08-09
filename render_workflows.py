# BMAD-DEMO_Pm/render_workflows.py

import json
import yaml
from jinja2 import Template
from pathlib import Path

def load_yaml(path):
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)

def load_json(path):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def load_template(path):
    with open(path, "r", encoding="utf-8") as f:
        return Template(f.read())

def render_workflow(workflow_path):
    print(f"🔄 Running workflow: {workflow_path}")
    config = load_yaml(workflow_path)

    input_file_path = Path(workflow_path).parent / config["input_file"]
    template_file_path = Path(workflow_path).parent / config["template_file"]
    output_file_path = Path(__file__).parent.parent / "docs" / config["output_file"]

    input_data = load_json(input_file_path)
    template = load_template(template_file_path)
    output = template.render(data=input_data)

    output_file_path.parent.mkdir(parents=True, exist_ok=True)
    with open(output_file_path, "w", encoding="utf-8") as f:
        f.write(output)

    print(f"✅ Output written to: {output_file_path}")

if __name__ == "__main__":
    workflow_dir = Path(__file__).parent / "workflows"
    for workflow_file in workflow_dir.glob("*.yaml"):
        render_workflow(workflow_file)
