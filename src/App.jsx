import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Generator from "./pages/Generator";
import History from "./pages/History";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", fontFamily: "'Courier New', monospace" }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #0a0a0f; }
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes flicker {
          0%, 97%, 100% { opacity: 1; }
          98% { opacity: 0.4; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .page-enter { animation: fadeIn 0.35s ease forwards; }
      `}</style>

      {/* Scanline */}
      <div style={{
        position: "fixed", top: 0, left: 0, width: "100%", height: "6px",
        background: "linear-gradient(transparent, #00ff9d0a, transparent)",
        animation: "scanline 5s linear infinite",
        pointerEvents: "none", zIndex: 9999,
      }} />

      <Navbar />

      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/generator" element={<Generator />} />
        <Route path="/history"   element={<History />} />
        <Route path="/about"     element={<About />} />
        <Route path="*"          element={<NotFound />} />
      </Routes>
    </div>
  );
}