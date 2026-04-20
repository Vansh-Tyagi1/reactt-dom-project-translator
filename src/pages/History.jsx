import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function History() {
  const navigate  = useNavigate();
  const [history, setHistory] = useState([]);
  const [copied,  setCopied]  = useState(null);

  // useEffect — load history from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("strgen_history") || "[]");
    setHistory(saved);
  }, []);

  // useEffect — clear copied indicator
  useEffect(() => {
    if (copied === null) return;
    const t = setTimeout(() => setCopied(null), 1500);
    return () => clearTimeout(t);
  }, [copied]);

  // useCallback — copy a string
  const handleCopy = useCallback((val, idx) => {
    navigator.clipboard.writeText(val).then(() => setCopied(idx));
  }, []);

  // useCallback — clear all history
  const handleClear = useCallback(() => {
    localStorage.removeItem("strgen_history");
    setHistory([]);
  }, []);

  const fmt = (ts) => new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="page-enter" style={{
      minHeight: "calc(100vh - 56px)",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "40px 20px",
    }}>
      <style>{`
        .hist-row {
          display: flex; align-items: center; gap: 12px;
          padding: 14px 0; border-bottom: 1px solid #111;
          transition: background 0.15s;
        }
        .hist-row:hover { background: #00ff9d04; }
        .hist-copy-btn {
          background: transparent; border: 1px solid #1a1a30; color: #2a4a3a;
          padding: 4px 12px; font-family: 'Courier New', monospace;
          font-size: 9px; letter-spacing: 2px; cursor: pointer; transition: all 0.15s;
          white-space: nowrap; flex-shrink: 0;
        }
        .hist-copy-btn:hover { border-color: #00ff9d44; color: #00ff9d66; }
        .clear-btn {
          background: transparent; border: 1px solid #ff444433; color: #ff4444;
          padding: 8px 20px; font-family: 'Courier New', monospace;
          font-size: 10px; letter-spacing: 3px; cursor: pointer; transition: all 0.2s;
        }
        .clear-btn:hover { background: #ff444411; border-color: #ff4444; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 660 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:32 }}>
          <div>
            <div style={{ color:"#1a3a2a", fontSize:9, letterSpacing:5, marginBottom:6 }}>SYS://HISTORY.LOG</div>
            <h2 style={{ color:"#e8f5e8", fontSize:18, fontWeight:700, letterSpacing:4 }}>GENERATED STRINGS</h2>
          </div>
          {history.length > 0 && (
            <button className="clear-btn" onClick={handleClear}>CLEAR ALL</button>
          )}
        </div>

        {history.length === 0 ? (
          <div style={{
            textAlign:"center", padding:"60px 20px",
            border:"1px dashed #1a1a30",
          }}>
            <div style={{ color:"#1a3a2a", fontSize:32, marginBottom:16 }}>⬡</div>
            <div style={{ color:"#2a4a3a", fontSize:11, letterSpacing:3 }}>NO HISTORY YET</div>
            <div style={{ color:"#1a2a1a", fontSize:10, letterSpacing:2, marginTop:8, marginBottom:24 }}>
              Generate some strings first
            </div>
            <button
              onClick={() => navigate("/generator")}
              style={{
                background:"#00ff9d", color:"#0a0a0f", border:"none",
                padding:"10px 28px", fontFamily:"'Courier New', monospace",
                fontSize:11, letterSpacing:3, cursor:"pointer", fontWeight:700,
                clipPath:"polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
              }}
            >
              GO GENERATE →
            </button>
          </div>
        ) : (
          <>
            <div style={{ color:"#1a3a2a", fontSize:9, letterSpacing:2, marginBottom:8 }}>
              {history.length} ENTRIES LOGGED
            </div>
            {history.map((item, i) => (
              <div key={i} className="hist-row">
                <span style={{ color:"#1a3a2a", fontSize:9, minWidth:40 }}>#{String(i + 1).padStart(2, "0")}</span>
                <code style={{
                  color:"#2a5a3a", fontSize:11, letterSpacing:1,
                  flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
                }}>
                  {item.value}
                </code>
                <span style={{ color:"#1a2a1a", fontSize:8, letterSpacing:1, whiteSpace:"nowrap" }}>
                  len:{item.length}
                </span>
                <span style={{ color:"#1a2a1a", fontSize:8, whiteSpace:"nowrap" }}>{fmt(item.ts)}</span>
                <button className="hist-copy-btn" onClick={() => handleCopy(item.value, i)}>
                  {copied === i ? "✓" : "COPY"}
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}