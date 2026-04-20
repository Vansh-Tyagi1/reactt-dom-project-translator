import { useNavigate } from "react-router-dom";

const hooks = [
  {
    name: "useState",
    color: "#00ff9d",
    desc: "Manages local component state — string output, length, charset options, copy status, animation flag.",
    example: `const [length, setLength] = useState(16);`,
  },
  {
    name: "useCallback",
    color: "#00ccff",
    desc: "Memoizes functions so they're only recreated when dependencies change. Prevents unnecessary re-renders.",
    example: `const generateString = useCallback(() => { ... }, [length, options]);`,
  },
  {
    name: "useEffect",
    color: "#ff9d00",
    desc: "Runs side effects — auto-generates on settings change, clears copied state, loads history from storage.",
    example: `useEffect(() => { setGeneratedString(generateString()); }, [generateString]);`,
  },
  {
    name: "useNavigate",
    color: "#ff4488",
    desc: "react-router-dom hook for programmatic navigation between routes without full page reload.",
    example: `const navigate = useNavigate();\nnavigate('/generator');`,
  },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="page-enter" style={{
      minHeight: "calc(100vh - 56px)",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "40px 20px",
    }}>
      <style>{`
        .hook-card {
          border: 1px solid #1a1a30; padding: 24px; margin-bottom: 16px;
          transition: border-color 0.2s;
        }
        .hook-card:hover { border-color: #2a2a50; }
        .hook-code {
          background: #060610; padding: 12px 16px; margin-top: 12px;
          font-family: 'Courier New', monospace; font-size: 10px;
          color: #2a5a3a; letter-spacing: 1px; line-height: 1.8;
          border-left: 2px solid;
          white-space: pre;
          overflow-x: auto;
        }
      `}</style>

      <div style={{ width:"100%", maxWidth:620 }}>
        <div style={{ marginBottom:36 }}>
          <div style={{ color:"#1a3a2a", fontSize:9, letterSpacing:5, marginBottom:6 }}>SYS://ABOUT.DOC</div>
          <h2 style={{ color:"#e8f5e8", fontSize:18, fontWeight:700, letterSpacing:4, marginBottom:12 }}>
            HOW IT WORKS
          </h2>
          <p style={{ color:"#2a4a3a", fontSize:11, letterSpacing:2, lineHeight:2 }}>
            This app demonstrates React hooks and client-side routing with react-router-dom.
            Four routes: Home, Generator, History, and this page — all navigated without a page reload.
          </p>
        </div>

        <div style={{ color:"#1a3a2a", fontSize:9, letterSpacing:4, marginBottom:16 }}>
          HOOKS USED ─────────────────────────
        </div>

        {hooks.map(({ name, color, desc, example }) => (
          <div key={name} className="hook-card">
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
              <span style={{ color, fontSize:13, fontWeight:700, letterSpacing:2 }}>{name}</span>
              <span style={{ color:"#1a2a1a", fontSize:9, letterSpacing:1 }}>react hook</span>
            </div>
            <p style={{ color:"#2a4a3a", fontSize:11, letterSpacing:1, lineHeight:1.8 }}>{desc}</p>
            <div className="hook-code" style={{ borderLeftColor: color }}>{example}</div>
          </div>
        ))}

        <div style={{ marginTop:32, display:"flex", gap:12, flexWrap:"wrap" }}>
          <button
            onClick={() => navigate("/generator")}
            style={{
              background:"#00ff9d", color:"#0a0a0f", border:"none",
              padding:"12px 28px", fontFamily:"'Courier New', monospace",
              fontSize:11, letterSpacing:3, cursor:"pointer", fontWeight:700,
              clipPath:"polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
            }}
          >
            TRY GENERATOR →
          </button>
          <button
            onClick={() => navigate("/")}
            style={{
              background:"transparent", border:"1px solid #1a1a30", color:"#2a4a3a",
              padding:"12px 28px", fontFamily:"'Courier New', monospace",
              fontSize:11, letterSpacing:3, cursor:"pointer",
            }}
          >
            ← HOME
          </button>
        </div>
      </div>
    </div>
  );
}