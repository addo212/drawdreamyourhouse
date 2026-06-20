import { useEffect, useRef, useState, useCallback } from "react";
import "./App.css";
import Toolbar from "./components/Toolbar";
import ToolRail from "./components/ToolRail";
import Sidebar from "./components/Sidebar";
import FloorPlanCanvas from "./components/FloorPlanCanvas";
import { useHistory } from "./hooks/useHistory";
import { emptyPlan } from "./constants";
import {
  savePlan,
  loadPlan,
  exportJson,
  exportPng,
  importJsonFile,
} from "./utils/storage";

export default function App() {
  const [initial] = useState(() => loadPlan() || emptyPlan());
  const { plan, setPlan, undo, redo, reset, canUndo, canRedo } =
    useHistory(initial);

  const [tool, setTool] = useState("select");
  const [selected, setSelected] = useState(null);
  const [snap, setSnap] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 40, y: 40 });
  const [saveStatus, setSaveStatus] = useState("");
  const stageRef = useRef(null);

  const flash = useCallback((msg) => {
    setSaveStatus(msg);
    setTimeout(() => setSaveStatus(""), 2000);
  }, []);

  // Simpan otomatis ke browser saat denah berubah.
  useEffect(() => {
    const t = setTimeout(() => savePlan(plan), 600);
    return () => clearTimeout(t);
  }, [plan]);

  const handleChange = useCallback(
    (type, data) =>
      setPlan((prev) => ({
        ...prev,
        [type]: prev[type].map((it) => (it.id === data.id ? data : it)),
      })),
    [setPlan]
  );

  const handleDelete = useCallback(
    (type, id) => {
      setPlan((prev) => ({
        ...prev,
        [type]: prev[type].filter((it) => it.id !== id),
      }));
      setSelected(null);
    },
    [setPlan]
  );

  const handleNew = () => {
    if (window.confirm("Mulai denah baru? Denah saat ini akan dikosongkan.")) {
      reset(emptyPlan());
      setSelected(null);
    }
  };

  const handleSave = () => {
    flash(savePlan(plan) ? "✔ Tersimpan" : "Gagal menyimpan");
  };

  const handleLoad = () => {
    const loaded = loadPlan();
    if (loaded) {
      reset(loaded);
      setSelected(null);
      flash("✔ Dimuat");
    } else {
      flash("Belum ada simpanan");
    }
  };

  const handleExportPng = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const url = stage.toDataURL({ pixelRatio: 2 });
    exportPng(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    importJsonFile(file)
      .then((data) => {
        reset(data);
        setSelected(null);
        flash("✔ Diimpor");
      })
      .catch(() => flash("File tidak valid"));
    e.target.value = "";
  };

  const handleResetView = () => {
    setScale(1);
    setPosition({ x: 40, y: 40 });
  };

  // Pintasan keyboard.
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (typing) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
      } else if ((e.key === "Delete" || e.key === "Backspace") && selected) {
        e.preventDefault();
        handleDelete(selected.type, selected.id);
      } else if (e.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo, selected, handleDelete]);

  const selectedEntity =
    selected && plan[selected.type]
      ? plan[selected.type].find((it) => it.id === selected.id)
      : null;

  return (
    <div className="app">
      <Toolbar
        onNew={handleNew}
        onSave={handleSave}
        onLoad={handleLoad}
        onExportPng={handleExportPng}
        onExportJson={() => exportJson(plan)}
        onImportJson={handleImportJson}
        onUndo={undo}
        onRedo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
        snap={snap}
        setSnap={setSnap}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        scale={scale}
        onResetView={handleResetView}
        saveStatus={saveStatus}
      />
      <div className="workspace">
        <ToolRail tool={tool} setTool={setTool} />
        <FloorPlanCanvas
          plan={plan}
          setPlan={setPlan}
          tool={tool}
          selected={selected}
          setSelected={setSelected}
          snap={snap}
          showGrid={showGrid}
          stageRef={stageRef}
          scale={scale}
          setScale={setScale}
          position={position}
          setPosition={setPosition}
        />
        <Sidebar
          selected={selected}
          entity={selectedEntity}
          tool={tool}
          onChange={handleChange}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
