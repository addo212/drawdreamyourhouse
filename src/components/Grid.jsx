import { useMemo } from "react";
import { Line } from "react-konva";
import { GRID_MINOR, GRID_MAJOR, WORLD_WIDTH, WORLD_HEIGHT } from "../constants";

// Menggambar garis grid latar belakang. Garis besar (1 m) lebih gelap.
export default function Grid() {
  const lines = useMemo(() => {
    const result = [];
    for (let x = 0; x <= WORLD_WIDTH; x += GRID_MINOR) {
      const major = x % GRID_MAJOR === 0;
      result.push(
        <Line
          key={`v${x}`}
          points={[x, 0, x, WORLD_HEIGHT]}
          stroke={major ? "#c8d2dc" : "#e9eef3"}
          strokeWidth={major ? 1 : 0.5}
          listening={false}
        />
      );
    }
    for (let y = 0; y <= WORLD_HEIGHT; y += GRID_MINOR) {
      const major = y % GRID_MAJOR === 0;
      result.push(
        <Line
          key={`h${y}`}
          points={[0, y, WORLD_WIDTH, y]}
          stroke={major ? "#c8d2dc" : "#e9eef3"}
          strokeWidth={major ? 1 : 0.5}
          listening={false}
        />
      );
    }
    return result;
  }, []);

  return <>{lines}</>;
}
