import React, { useState } from 'react';
import { Log } from './LogMiddleware';

function App() {
  const [status, setStatus] = useState("");
  const [statusClass, setStatusClass] = useState("");

  const createLog = async () => {
    setStatus("Creating log...");
    setStatusClass("");

    try {
      const result = await Log({
        stack: "frontend",
        level: "error",
        packageName: "handler",
        message: "received string, expected bool"
      });

      setStatus(`Log created successfully! Log ID: ${result.logID}`);
      setStatusClass("success");
    } catch (error) {
      setStatus(`Error: ${error.message}`);
      setStatusClass("error");
    }
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>Log Creation Example</h1>
      <button onClick={createLog}>Create Log</button>
      <p style={{ marginTop: "10px", fontSize: "1.2em", color: statusClass === "error" ? "red" : statusClass === "success" ? "green" : "black" }}>
        {status}
      </p>
    </div>
  );
}

export default App;
