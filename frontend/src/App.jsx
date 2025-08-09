import React from "react";
import AgentStarter from "../components/AgentStarter";
import QueryForm from "../components/QueryForm";
import WorkflowTrigger from "../components/WorkflowTrigger";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">
          <span className="emoji">🧠</span> BMAD Agent Dashboard
        </h1>
        <p className="app-subtitle">Manage your intelligent agents with ease</p>
      </header>

      <main className="app-content">
        {/* Section: Start Agent */}
        <section className="dashboard-section">
          <h2 className="section-title">Project Management</h2>
          <div className="section-content">
            <AgentStarter />
          </div>
        </section>

        <div className="divider" />

        {/* Section: Query Interface */}
        <section className="dashboard-section">
          <h2 className="section-title">Query Interface</h2>
          <div className="section-content">
            <QueryForm />
          </div>
        </section>

        <div className="divider" />

        {/* Section: Trigger Workflows */}
        <section className="dashboard-section">
          <h2 className="section-title">Workflow Automation</h2>
          <div className="section-content">
            <WorkflowTrigger />
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>BMAD Agent Dashboard © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;