import React from "react";
import axios from "axios";

function AgentStarter() {
  const handleStart = async () => {
    try {
      const res = await axios.post("/agent/start");
      alert(res.data.status);
    } catch (error) {
      alert("Failed to start agent.");
    }
  };

  return (
    <div>
      <h2>Start Planner Agent</h2>
      <button onClick={handleStart}>Start Agent</button>
    </div>
  );
}

export default AgentStarter;
