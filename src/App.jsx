// useEffect is a React Hook that lets us run some code after the component renders.
// A common use is saving data to local storage so it doesn’t get lost when the page refreshes.
//
// For example, if a user types something in a form, useEffect can save that data
// automatically to local storage every time it changes.

import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");

  // load saved name from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("name");
    if (saved) setName(saved);
  }, []);

  // save name whenever it changes
  useEffect(() => {
    localStorage.setItem("name", name);
  }, [name]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f0f8ff",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "320px",
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#333" }}>
          Hello {name || "Stranger"}!
        </h1>

        <input
          type="text"
          placeholder="Type your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginBottom: "15px",
            fontSize: "16px",
          }}
        />

        <p style={{ color: "#555" }}>
          {name
            ? `Nice to meet you, ${name}! 👋`
            : "Please type your name above."}
        </p>
      </div>
    </div>
  );
}

export default App;
