import { TOOLS } from "../constants";

// Rail kiri: pilihan alat menggambar.
export default function ToolRail({ tool, setTool }) {
  return (
    <nav className="tool-rail">
      {TOOLS.map((t) => (
        <button
          key={t.id}
          className={`tool-btn ${tool === t.id ? "active" : ""}`}
          onClick={() => setTool(t.id)}
          title={t.label}
        >
          <span className="tool-icon">{t.icon}</span>
          <span className="tool-text">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
