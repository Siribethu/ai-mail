import { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Formal");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      alert("Please enter email purpose");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      let generatedEmail = "";

      if (tone === "Formal") {
        generatedEmail = `
Dear Sir/Madam,

I hope this email finds you well.

${prompt}

Kindly let me know if any further information is required.

Thank you for your time and consideration.

Sincerely,
Your Name
        `;
      } else if (tone === "Casual") {
        generatedEmail = `
Hi,

Hope you're doing well!

${prompt}

Let me know your thoughts.

Thanks!
Your Name
        `;
      } else {
        generatedEmail = `
Hello,

I am following up regarding the below request.

${prompt}

I would appreciate an update when possible.

Best regards,
Your Name
        `;
      }

      setEmail(generatedEmail);
      setLoading(false);
    }, 1200);
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1>AI Email Assistant</h1>

      {/* Prompt input */}
      <textarea
        rows="4"
        placeholder="Enter email purpose (e.g., Request for leave)"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: "100%", padding: "10px", marginTop: "10px" }}
      />

      {/* Tone selector */}
      <div style={{ marginTop: "15px" }}>
        <label>Select Tone: </label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          style={{ marginLeft: "10px", padding: "5px" }}
        >
          <option>Formal</option>
          <option>Casual</option>
          <option>Follow-up</option>
        </select>
      </div>

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        disabled={loading}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          cursor: "pointer",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? "Generating..." : "Generate Email"}
      </button>

      {/* Copy to clipboard button */}
      <button
        onClick={() => {
          if (email) navigator.clipboard.writeText(email);
        }}
        disabled={!email}
        style={{
          marginTop: "10px",
          padding: "8px 15px",
          cursor: email ? "pointer" : "not-allowed",
          opacity: email ? 1 : 0.5,
        }}
      >
        Copy Email
      </button>

      {/* Output */}
      {email && (
        <div style={{ marginTop: "30px" }}>
          <h3>Generated Email</h3>
          <pre
            style={{
              background: "#f4f4f4",
              padding: "15px",
              whiteSpace: "pre-wrap",
            }}
          >
            {email}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;
