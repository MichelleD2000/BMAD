import React, { useState } from "react";
import axios from "axios";

function QueryForm() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    try {
    const res = await axios.post("/agent/query", { query });
    setResponse(res.data.response);
  } catch (err) {
    console.error("Query error:", err);
    // show backend details if available
    const details = err?.response?.data?.details || err.message || "Error querying agent.";
    setResponse(`Error querying agent: ${details}`);
  }
  };

  return (
    <div>
      <h2>Query the Agent</h2>
      <input
        type="text"
        placeholder="Ask something..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSubmit}>Send Query</button>
      <p><strong>Response:</strong> {response}</p>
    </div>
  );
}

export default QueryForm;
