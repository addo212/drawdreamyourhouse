// Bar atas: aksi file, undo/redo, dan pengaturan tampilan.
export default function Toolbar({
  onNew,
  onSave,
  onLoad,
  onExportPng,
  onExportJson,
  onImportJson,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  snap,
  setSnap,
  showGrid,
  setShowGrid,
  scale,
  onResetView,
  saveStatus,
}) {
  return (
    <header className="toolbar">
      <div className="toolbar-group">
        <span className="app-title">🏠 Draw Dream Your House</span>
      </div>

      <div className="toolbar-group">
        <button onClick={onNew} title="Mulai denah baru">
          Baru
        </button>
        <button onClick={onSave} title="Simpan ke browser">
          Simpan
        </button>
        <button onClick={onLoad} title="Muat dari browser">
          Muat
        </button>
        <span className="divider" />
        <button onClick={onExportPng} title="Unduh sebagai gambar PNG">
          Ekspor PNG
        </button>
        <button onClick={onExportJson} title="Unduh file proyek (JSON)">
          Ekspor JSON
        </button>
        <label className="file-btn" title="Buka file proyek (JSON)">
          Impor JSON
          <input
            type="file"
            accept="application/json,.json"
            onChange={onImportJson}
            hidden
          />
        </label>
      </div>

      <div className="toolbar-group">
        <button onClick={onUndo} disabled={!canUndo} title="Batal (Ctrl+Z)">
          ↶ Undo
        </button>
        <button onClick={onRedo} disabled={!canRedo} title="Ulangi (Ctrl+Y)">
          ↷ Redo
        </button>
      </div>

      <div className="toolbar-group right">
        <label className="check">
          <input
            type="checkbox"
            checked={snap}
            onChange={(e) => setSnap(e.target.checked)}
          />
          Snap grid
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={showGrid}
            onChange={(e) => setShowGrid(e.target.checked)}
          />
          Grid
        </label>
        <span className="zoom-label">{Math.round(scale * 100)}%</span>
        <button onClick={onResetView} title="Reset tampilan">
          ⤢ Reset
        </button>
        {saveStatus && <span className="save-status">{saveStatus}</span>}
      </div>
    </header>
  );
}
