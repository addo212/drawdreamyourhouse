import { ROOM_COLORS } from "../constants";
import { toMeters, toPixels, distance } from "../utils/geometry";

const TOOL_HELP = {
  select: "Klik objek untuk memilih, lalu geser untuk memindahkan. Ruangan bisa diubah ukurannya lewat titik sudut.",
  wall: "Klik-tahan lalu seret untuk menggambar tembok. Lepaskan untuk selesai.",
  room: "Klik-tahan lalu seret untuk membuat ruangan berbentuk kotak.",
  door: "Klik di tembok untuk menaruh pintu. Atur lebar & putaran di panel ini.",
  window: "Klik di tembok untuk menaruh jendela. Atur lebar & putaran di panel ini.",
  text: "Klik di kanvas untuk menambah teks/label.",
  pan: "Klik-tahan lalu seret untuk menggeser kanvas. Roda mouse untuk zoom.",
};

function Field({ label, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}

export default function Sidebar({ selected, entity, tool, onChange, onDelete }) {
  if (!selected || !entity) {
    return (
      <aside className="sidebar">
        <h3>Properti</h3>
        <p className="hint">{TOOL_HELP[tool]}</p>
        <div className="legend">
          <h4>Tips</h4>
          <ul>
            <li>Roda mouse = zoom</li>
            <li>Alat ✋ = geser kanvas</li>
            <li>Tombol Delete = hapus objek terpilih</li>
            <li>Ctrl+Z / Ctrl+Y = undo / redo</li>
            <li>1 kotak grid besar = 1 meter</li>
          </ul>
        </div>
      </aside>
    );
  }

  const { type } = selected;
  const update = (patch) => onChange(type, { ...entity, ...patch });

  return (
    <aside className="sidebar">
      <h3>Properti</h3>

      {type === "rooms" && (
        <>
          <Field label="Nama ruangan">
            <input
              type="text"
              value={entity.name}
              onChange={(e) => update({ name: e.target.value })}
            />
          </Field>
          <Field label="Lebar (m)">
            <input
              type="number"
              step="0.1"
              min="0.5"
              value={toMeters(entity.width)}
              onChange={(e) =>
                update({ width: Math.max(20, toPixels(Number(e.target.value))) })
              }
            />
          </Field>
          <Field label="Tinggi (m)">
            <input
              type="number"
              step="0.1"
              min="0.5"
              value={toMeters(entity.height)}
              onChange={(e) =>
                update({ height: Math.max(20, toPixels(Number(e.target.value))) })
              }
            />
          </Field>
          <Field label="Luas">
            <input
              type="text"
              value={`${(toMeters(entity.width) * toMeters(entity.height)).toFixed(2)} m²`}
              readOnly
            />
          </Field>
          <span className="field-label">Warna</span>
          <div className="color-row">
            {ROOM_COLORS.map((c) => (
              <button
                key={c}
                className={`swatch ${entity.color === c ? "active" : ""}`}
                style={{ background: c }}
                onClick={() => update({ color: c })}
                title={c}
              />
            ))}
          </div>
        </>
      )}

      {type === "walls" && (
        <>
          <Field label="Panjang">
            <input
              type="text"
              value={`${toMeters(
                distance(...entity.points)
              ).toFixed(2)} m`}
              readOnly
            />
          </Field>
          <Field label="Ketebalan (px)">
            <input
              type="number"
              step="1"
              min="2"
              max="30"
              value={entity.thickness}
              onChange={(e) =>
                update({ thickness: Math.max(2, Number(e.target.value)) })
              }
            />
          </Field>
        </>
      )}

      {(type === "doors" || type === "windows") && (
        <>
          <Field label="Lebar (m)">
            <input
              type="number"
              step="0.1"
              min="0.3"
              value={toMeters(entity.width)}
              onChange={(e) =>
                update({ width: Math.max(8, toPixels(Number(e.target.value))) })
              }
            />
          </Field>
          <Field label={`Putaran (${Math.round(entity.rotation || 0)}°)`}>
            <input
              type="range"
              min="0"
              max="360"
              step="15"
              value={entity.rotation || 0}
              onChange={(e) => update({ rotation: Number(e.target.value) })}
            />
          </Field>
        </>
      )}

      {type === "texts" && (
        <>
          <Field label="Teks">
            <input
              type="text"
              value={entity.text}
              onChange={(e) => update({ text: e.target.value })}
            />
          </Field>
          <Field label="Ukuran font">
            <input
              type="number"
              step="1"
              min="8"
              max="72"
              value={entity.fontSize}
              onChange={(e) =>
                update({ fontSize: Math.max(8, Number(e.target.value)) })
              }
            />
          </Field>
        </>
      )}

      <button className="delete-btn" onClick={() => onDelete(type, entity.id)}>
        🗑 Hapus objek
      </button>
    </aside>
  );
}
