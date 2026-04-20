import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-enter" style={{
      minHeight: "calc(100vh - 56px)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      textAlign: "center",
    }}>
      <style>{`
        .home-btn {
          background: #00ff9d;
          color: #0a0a0f;
          border: none;
          padding: 14px 40px;
          font-family: 'Courier New', monospace;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
          cursor: pointer;
          clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
          transition: all 0.15s;
          margin-top: 40px;
        }
        .home-btn:hover { background: #fff; transform: scale(1.04); }
        .grid-bg {
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background-image:
            linear-gradient(#00ff9d06 1px, transparent 1px),
            linear-gradient(90deg, #00ff9d06 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
          z-index: 0;
        }
        @keyframes glitch-h {
          0%,100% { clip-path: inset(0 0 96% 0); transform: translateX(0); }
          20%      { clip-path: inset(30% 0 60% 0); transform: translateX(-6px); }
          40%      { clip-path: inset(60% 0 20% 0); transform: translateX(6px); }
          60%      { clip-path: inset(80% 0 5% 0); transform: translateX(-3px); }
        }
        .glitch-wrap { position: relative; display: inline-block; }
        .glitch-wrap::before, .glitch-wrap::after {
          content: attr(data-text);
          position: absolute; top: 0; left: 0;
          width: 100%; height: 100%;
          font-size: inherit; font-weight: inherit; letter-spacing: inherit;
        }
        .glitch-wrap::before {
          color: #ff0050;
          animation: glitch-h 4s infinite;
          clip-path: inset(0 0 96% 0);
        }
        .glitch-wrap::after {
          color: #00ffff;
          animation: glitch-h 4s infinite reverse;
          clip-path: inset(80% 0 5% 0);
        }
      `}</style>

      <div className="grid-bg" />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ color: "#1a3a2a", fontSize: 10, letterSpacing: 6, marginBottom: 20 }}>
          SYS://WELCOME.INIT
        </div>

        <h1
          className="glitch-wrap"
          data-text="RANDOM STRING"
          style={{
            color: "#e8f5e8",
            fontSize: "clamp(28px, 6vw, 60px)",
            fontWeight: 700,
            letterSpacing: 8,
            lineHeight: 1.1,
          }}
        >
          RANDOM STRING
        </h1>
        <h1 style={{
          color: "#00ff9d",
          fontSize: "clamp(28px, 6vw, 60px)",
          fontWeight: 700,
          letterSpacing: 8,
          lineHeight: 1.1,
        }}>
          GENERATOR
        </h1>

        <p style={{
          color: "#2a4a3a",
          fontSize: 12,
          letterSpacing: 2,
          maxWidth: 420,
          lineHeight: 2,
          marginTop: 24,
        }}>
          Cryptographically random strings for passwords, tokens, keys & identifiers.
          Configurable charset. Entropy metrics. Zero dependencies.
        </p>

        <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 40 }}>
          {[
            { label: "CHARSET OPTIONS", val: "4" },
            { label: "MAX LENGTH",      val: "64" },
            { label: "ENTROPY DISPLAY", val: "✓" },
          ].map(({ label, val }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ color: "#00ff9d", fontSize: 22, fontWeight: 700 }}>{val}</div>
              <div style={{ color: "#1a3a2a", fontSize: 9, letterSpacing: 2, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        <button className="home-btn" onClick={() => navigate("/generator")}>
          Launch Generator →
        </button>
      </div>
    </div>
  );
}