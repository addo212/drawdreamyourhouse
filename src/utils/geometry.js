import { PIXELS_PER_METER, SNAP_STEP } from "../constants";

// Pembuat id sederhana yang unik selama sesi.
let counter = 0;
export const makeId = (prefix = "id") =>
  `${prefix}_${Date.now().toString(36)}_${(counter++).toString(36)}`;

// Bulatkan satu nilai ke kelipatan grid bila snap aktif.
export const snapValue = (value, enabled) =>
  enabled ? Math.round(value / SNAP_STEP) * SNAP_STEP : Math.round(value);

// Snap sebuah titik {x, y}.
export const snapPoint = (point, enabled) => ({
  x: snapValue(point.x, enabled),
  y: snapValue(point.y, enabled),
});

// Jarak antara dua titik dalam piksel.
export const distance = (x1, y1, x2, y2) =>
  Math.hypot(x2 - x1, y2 - y1);

// Konversi piksel -> meter, dibulatkan 2 desimal.
export const toMeters = (px) => Math.round((px / PIXELS_PER_METER) * 100) / 100;

// Konversi meter -> piksel.
export const toPixels = (m) => m * PIXELS_PER_METER;

// Format panjang dalam meter untuk ditampilkan, mis. "3.50 m".
export const formatMeters = (px) => `${toMeters(px).toFixed(2)} m`;

// Ambil posisi pointer dalam koordinat "dunia" (memperhitungkan zoom & pan stage).
export const getRelativePointer = (stage) => {
  const transform = stage.getAbsoluteTransform().copy().invert();
  const pointer = stage.getPointerPosition();
  if (!pointer) return null;
  return transform.point(pointer);
};
