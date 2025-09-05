import React, { useState } from "react";
import ResumeAnalyzer from "./components/ResumeAnalyzer";
import ResumeHistory from "./components/ResumeHistory";

export default function App() {
  const [tab, setTab] = useState("analyze");

  return (
    <div>
      <nav style={{ marginBottom: 20 }}>
        <button onClick={() => setTab("analyze")}>Live Resume Analysis</button>
        <button onClick={() => setTab("history")}>Historical Viewer</button>
      </nav>

      {tab === "analyze" && <ResumeAnalyzer />}
      {tab === "history" && <ResumeHistory />}
    </div>
  );
}
