import React, { useState } from "react";
import axios from "axios";

function WorkflowTrigger() {
  const [workflow, setWorkflow] = useState("");
  const [status, setStatus] = useState("");
  const [kbInfo, setKbInfo] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");

  // Expanded Knowledge Base for project management
  const workflowKB = {
    generate_prd:
      "Generates a Product Requirement Document (PRD) that includes problem statement, objectives, functional and non-functional requirements, stakeholders, scope, risks, and success metrics.",
    generate_user_story:
      "Creates a user story with persona, feature description, acceptance criteria, and test scenarios — following Agile best practices.",
    weekly_reminder:
      "Sends a weekly reminder email to your team with upcoming tasks, deadlines, and blockers summary.",
    project_timeline:
      "Builds a Gantt-style project timeline with milestones, deliverables, and dependencies for better tracking.",
    risk_analysis:
      "Generates a risk assessment document highlighting project risks, severity, likelihood, and mitigation strategies.",
    stakeholder_map:
      "Creates a stakeholder map with influence/interest chart and engagement plan."
  };

  const workflows = [
    { value: "generate_prd", label: "Generate PRD" },
    { value: "generate_user_story", label: "Generate User Story" },
    { value: "weekly_reminder", label: "Weekly Reminder" },
    { value: "project_timeline", label: "Project Timeline" },
    { value: "risk_analysis", label: "Risk Analysis" },
    { value: "stakeholder_map", label: "Stakeholder Map" }
  ];

  const triggerWorkflow = async () => {
    if (!workflow) return;

    try {
      setStatus("Running workflow...");
      setPdfUrl("");

      const res = await axios.post(`/agent/workflow`, { workflow }, { responseType: "blob" });

      // If the backend returns a PDF file
      const pdfBlob = new Blob([res.data], { type: "application/pdf" });
      const pdfObjectUrl = URL.createObjectURL(pdfBlob);

      setPdfUrl(pdfObjectUrl);
      setStatus(`Workflow '${workflow}' completed successfully.`);
    } catch (error) {
      console.error(error);
      setStatus(`Failed to trigger workflow '${workflow}'.`);
    }
  };

  const handleSelect = (value) => {
    setWorkflow(value);
    setKbInfo(workflowKB[value] || "No description available.");
    setPdfUrl("");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px" }}>
      <h2>Workflow Automation</h2>

      {/* Dropdown Trigger */}
      <div style={{ marginBottom: "1rem" }}>
        <select
          value={workflow}
          onChange={(e) => handleSelect(e.target.value)}
          style={{ padding: "0.5rem", marginRight: "0.5rem" }}
        >
          <option value="">Select workflow...</option>
          {workflows.map((wf) => (
            <option key={wf.value} value={wf.value}>
              {wf.label}
            </option>
          ))}
        </select>
        <button
          onClick={triggerWorkflow}
          disabled={!workflow}
          style={{
            padding: "0.5rem 1rem",
            background: "#007bff",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          Trigger
        </button>
      </div>

      {/* Knowledge Base Info */}
      {kbInfo && (
        <div
          style={{
            padding: "0.75rem",
            border: "1px solid #ccc",
            borderRadius: "5px",
            marginBottom: "1rem",
            background: "#f9f9f9"
          }}
        >
          <strong>About this workflow:</strong>
          <p style={{ margin: 0 }}>{kbInfo}</p>
        </div>
      )}

      {/* Status Message */}
      {status && (
        <p style={{ color: status.includes("Failed") ? "red" : "green" }}>{status}</p>
      )}

      {/* PDF Download Link */}
      {pdfUrl && (
        <div style={{ marginTop: "1rem" }}>
          <a
            href={pdfUrl}
            download={`${workflow}.pdf`}
            style={{
              padding: "0.5rem 1rem",
              background: "#28a745",
              color: "#fff",
              textDecoration: "none",
              borderRadius: "4px"
            }}
          >
            Download PDF
          </a>
        </div>
      )}
    </div>
  );
}

export default WorkflowTrigger;
