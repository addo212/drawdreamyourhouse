// Konstanta global untuk aplikasi denah rumah.
// Semua satuan internal memakai "piksel". Konversi ke meter memakai PIXELS_PER_METER.

export const PIXELS_PER_METER = 40; // 1 meter = 40 piksel

export const GRID_MINOR = 20; // garis grid kecil = 0.5 m
export const GRID_MAJOR = 40; // garis grid besar = 1 m

export const SNAP_STEP = 20; // pembulatan ke kelipatan 20 px (0.5 m) saat snap aktif

// Ukuran "dunia" gambar (kanvas virtual). 4000x3000 px = 100m x 75m.
export const WORLD_WIDTH = 4000;
export const WORLD_HEIGHT = 3000;

export const WALL_THICKNESS = 8;

export const MIN_SCALE = 0.2;
export const MAX_SCALE = 4;

export const STORAGE_KEY = "ddyh:plan";

// Daftar alat yang tersedia di rail kiri.
export const TOOLS = [
  { id: "select", label: "Pilih / Geser", icon: "↖" },
  { id: "wall", label: "Tembok", icon: "▭" },
  { id: "room", label: "Ruangan", icon: "⬛" },
  { id: "door", label: "Pintu", icon: "🚪" },
  { id: "window", label: "Jendela", icon: "🪟" },
  { id: "text", label: "Teks", icon: "T" },
  { id: "pan", label: "Geser Kanvas", icon: "✋" },
];

// Warna preset untuk ruangan.
export const ROOM_COLORS = [
  "#e3f2fd",
  "#e8f5e9",
  "#fff3e0",
  "#f3e5f5",
  "#fce4ec",
  "#ede7f6",
  "#e0f7fa",
  "#fffde7",
];

export const emptyPlan = () => ({
  walls: [],
  rooms: [],
  doors: [],
  windows: [],
  texts: [],
});
