import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="page-enter" style={{
      minHeight: "calc(100vh - 56px)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "40px 20px",
    }}>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
      <div style={{ color:"#ff4444", fontSize:"clamp(60px,15vw,120px)", fontWeight:700, letterSpacing:8, lineHeight:1 }}>
        404
      </div>
      <div style={{ color:"#2a4a3a", fontSize:11, letterSpacing:4, marginTop:16, marginBottom:8 }}>
        ROUTE NOT FOUND
      </div>
      <div style={{ color:"#1a2a1a", fontSize:10, letterSpacing:2, marginBottom:32 }}>
        The path you requested does not exist
        <span style={{ animation:"blink 1s infinite" }}>_</span>
      </div>
      <button
        onClick={() => navigate("/")}
        style={{
          background:"#00ff9d", color:"#0a0a0f", border:"none",
          padding:"12px 32px", fontFamily:"'Courier New', monospace",
          fontSize:11, letterSpacing:3, cursor:"pointer", fontWeight:700,
          clipPath:"polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
        }}
      >
        ← RETURN HOME
      </button>
    </div>
  );
}