import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers:   "0123456789",
  symbols:   "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

export default function Generator() {
  const navigate = useNavigate();

  const [length,          setLength]          = useState(16);
  const [options,         setOptions]         = useState({ uppercase: true, lowercase: true, numbers: true, symbols: false });
  const [generatedString, setGeneratedString] = useState("");
  const [copied,          setCopied]          = useState(false);
  const [isAnimating,     setIsAnimating]     = useState(false);

  // useCallback — memoized generator, recreates only when length/options change
  const generateString = useCallback(() => {
    let charset = Object.entries(options)
      .filter(([, on]) => on)
      .map(([k]) => CHARSETS[k])
      .join("");
    if (!charset) return "";
    return Array.from({ length }, () => charset[Math.floor(Math.random() * charset.length)]).join("");
  }, [length, options]);

  // useEffect #1 — auto-generate whenever settings change
  useEffect(() => {
    const str = generateString();
    if (str) setGeneratedString(str);
  }, [generateString]);

  // useEffect #2 — clear "copied" after 2 s
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const handleGenerate = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 400);
    const str = generateString();
    if (!str) return;
    setGeneratedString(str);
    // Save to history in localStorage
    const prev = JSON.parse(localStorage.getItem("strgen_history") || "[]");
    const next = [{ value: str, ts: Date.now(), length: str.length }, ...prev].slice(0, 20);
    localStorage.setItem("strgen_history", JSON.stringify(next));
  }, [generateString]);

  const handleCopy = useCallback(() => {
    if (!generatedString) return;
    navigator.clipboard.writeText(generatedString).then(() => setCopied(true));
  }, [generatedString]);

  const toggleOption = useCallback((key) => {
    setOptions((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      return Object.values(next).some(Boolean) ? next : prev;
    });
  }, []);

  const charCount = Object.entries(options).reduce((s, [k, v]) => s + (v ? CHARSETS[k].length : 0), 0);
  const entropy   = Math.round(length * Math.log2(charCount || 1));
  const strength  = entropy > 80 ? ["STRONG", "#00ff9d"] : entropy > 50 ? ["MODERATE", "#ffaa00"] : ["WEAK", "#ff4444"];

  return (
    <div className="page-enter" style={{
      minHeight: "calc(100vh - 56px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 20px",
    }}>
      <style>{`
        @keyframes glitch {
          0%   { transform: translateX(0); opacity: 1; }
          20%  { transform: translateX(-3px); opacity: 0.8; }
          40%  { transform: translateX(3px); opacity: 0.9; }
          80%  { transform: translateX(2px); opacity: 0.9; }
          100% { transform: translateX(0); opacity: 1; }
        }
        @keyframes pulse-border {
          0%,100% { box-shadow: 0 0 0 1px #00ff9d22, 0 0 20px #00ff9d0a; }
          50%      { box-shadow: 0 0 0 1px #00ff9d66, 0 0 30px #00ff9d22; }
        }
        .gen-btn {
          background: #00ff9d; color: #0a0a0f; border: none;
          padding: 14px 36px; font-family: 'Courier New', monospace;
          font-size: 12px; font-weight: 700; letter-spacing: 3px; cursor: pointer;
          clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
          transition: all 0.15s;
        }
        .gen-btn:hover { background: #fff; transform: scale(1.04); }
        .copy-btn {
          background: transparent; border: 1px solid #00ff9d55; color: #00ff9d;
          padding: 10px 22px; font-family: 'Courier New', monospace;
          font-size: 11px; letter-spacing: 2px; cursor: pointer; transition: all 0.15s;
        }
        .copy-btn:hover { background: #00ff9d15; border-color: #00ff9d; }
        .toggle-btn {
          border: 1px solid #333; background: transparent; color: #555;
          padding: 8px 16px; font-family: 'Courier New', monospace;
          font-size: 10px; letter-spacing: 2px; cursor: pointer;
          transition: all 0.2s; text-transform: uppercase;
        }
        .toggle-btn.active { border-color: #00ff9d66; color: #00ff9d; background: #00ff9d0a; }
        input[type=range] {
          -webkit-appearance: none; width: 100%; height: 2px;
          background: #1a1a2e; outline: none; cursor: pointer;
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none; width: 14px; height: 14px;
          background: #00ff9d;
          clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
          cursor: pointer;
        }
      `}</style>

      <div style={{
        width: "100%", maxWidth: 560,
        background: "#0d0d18", border: "1px solid #1a1a30",
        padding: 40, position: "relative",
        animation: "pulse-border 4s ease-in-out infinite",
      }}>
        {/* Corner marks */}
        {[
          { top:0,    left:0,  borderTopWidth:2,    borderLeftWidth:2  },
          { top:0,    right:0, borderTopWidth:2,    borderRightWidth:2 },
          { bottom:0, left:0,  borderBottomWidth:2, borderLeftWidth:2  },
          { bottom:0, right:0, borderBottomWidth:2, borderRightWidth:2 },
        ].map((s, i) => (
          <div key={i} style={{ position:"absolute", width:12, height:12, borderColor:"#00ff9d", borderStyle:"solid", borderWidth:0, ...s }} />
        ))}

        <div style={{ marginBottom: 28 }}>
          <div style={{ color:"#1a3a2a", fontSize:9, letterSpacing:5, marginBottom:6 }}>SYS://GENERATOR</div>
          <h2 style={{ color:"#e8f5e8", fontSize:18, fontWeight:700, letterSpacing:4 }}>STRING GENERATOR</h2>
        </div>

        {/* Output */}
        <div style={{
          background:"#060610", border:"1px solid #1a1a30",
          padding:20, marginBottom:8, position:"relative", minHeight:70,
          display:"flex", alignItems:"center",
        }}>
          <div style={{ position:"absolute", top:6, left:10, color:"#1a3a2a", fontSize:9, letterSpacing:2 }}>OUTPUT</div>
          <code style={{
            color:"#00ff9d",
            fontSize: Math.max(9, Math.min(14, 200 / length)),
            letterSpacing:2, wordBreak:"break-all", lineHeight:1.6,
            animation: isAnimating ? "glitch 0.4s ease" : "none",
            display:"block", width:"100%",
          }}>
            {generatedString || "—"}
          </code>
        </div>

        {/* Strength bar */}
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:24, alignItems:"center" }}>
          <div style={{ height:2, flex:1, background:"#1a1a2e", marginRight:16, position:"relative", overflow:"hidden" }}>
            <div style={{
              position:"absolute", top:0, left:0, height:"100%",
              width: `${Math.min(100, (entropy / 128) * 100)}%`,
              background: strength[1], transition:"width 0.4s ease",
            }} />
          </div>
          <span style={{ color: strength[1], fontSize:9, letterSpacing:3 }}>{strength[0]}</span>
          <span style={{ color:"#1a3a2a", fontSize:9, letterSpacing:2, marginLeft:12 }}>~{entropy}b</span>
        </div>

        {/* Length */}
        <div style={{ marginBottom:28 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
            <span style={{ color:"#2a4a3a", fontSize:10, letterSpacing:3 }}>LENGTH</span>
            <span style={{ color:"#00ff9d", fontSize:13, letterSpacing:2 }}>{length}</span>
          </div>
          <input type="range" min={4} max={64} value={length} onChange={e => setLength(Number(e.target.value))} />
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:4 }}>
            <span style={{ color:"#1a2a1a", fontSize:8 }}>4</span>
            <span style={{ color:"#1a2a1a", fontSize:8 }}>64</span>
          </div>
        </div>

        {/* Charset */}
        <div style={{ marginBottom:28 }}>
          <div style={{ color:"#2a4a3a", fontSize:10, letterSpacing:3, marginBottom:12 }}>CHARSET</div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {Object.keys(options).map(key => (
              <button key={key} className={`toggle-btn${options[key] ? " active" : ""}`} onClick={() => toggleOption(key)}>
                {key === "uppercase" ? "A–Z" : key === "lowercase" ? "a–z" : key === "numbers" ? "0–9" : "!@#"}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display:"flex", gap:12, marginBottom:24, alignItems:"center", flexWrap:"wrap" }}>
          <button className="gen-btn" onClick={handleGenerate}>Generate</button>
          <button className="copy-btn" onClick={handleCopy}>{copied ? "✓ COPIED" : "[ COPY ]"}</button>
          <button
            onClick={() => navigate("/history")}
            style={{
              background:"transparent", border:"1px solid #1a1a30", color:"#2a4a3a",
              padding:"10px 18px", fontFamily:"'Courier New', monospace",
              fontSize:10, letterSpacing:2, cursor:"pointer", transition:"all 0.2s",
            }}
            onMouseEnter={e => { e.target.style.borderColor="#00ff9d22"; e.target.style.color="#00ff9d44"; }}
            onMouseLeave={e => { e.target.style.borderColor="#1a1a30";   e.target.style.color="#2a4a3a"; }}
          >
            VIEW HISTORY →
          </button>
        </div>
      </div>
    </div>
  );
}