import { useEffect, useRef } from "react";
import {
  Line,
  Rect,
  Group,
  Text,
  Arc,
  Transformer,
} from "react-konva";
import { WALL_THICKNESS } from "../constants";
import { formatMeters, snapValue, distance } from "../utils/geometry";

const SELECT_COLOR = "#1e88e5";

// ---------- Tembok ----------
export function WallShape({ data, isSelected, draggable, onSelect, onChange }) {
  const [x1, y1, x2, y2] = data.points;
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const length = distance(x1, y1, x2, y2);

  const handleDragEnd = (e) => {
    const node = e.target;
    const dx = node.x();
    const dy = node.y();
    node.position({ x: 0, y: 0 });
    onChange({
      ...data,
      points: [x1 + dx, y1 + dy, x2 + dx, y2 + dy],
    });
  };

  return (
    <Group>
      <Line
        points={data.points}
        stroke={isSelected ? SELECT_COLOR : "#37474f"}
        strokeWidth={data.thickness || WALL_THICKNESS}
        lineCap="round"
        draggable={draggable}
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={handleDragEnd}
        hitStrokeWidth={Math.max(16, data.thickness || WALL_THICKNESS)}
      />
      <Text
        x={midX - 30}
        y={midY - 18}
        width={60}
        align="center"
        text={formatMeters(length)}
        fontSize={12}
        fill="#546e7a"
        listening={false}
      />
    </Group>
  );
}

// ---------- Ruangan ----------
export function RoomShape({ data, isSelected, draggable, onSelect, onChange }) {
  const shapeRef = useRef(null);
  const trRef = useRef(null);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const handleTransformEnd = () => {
    const node = shapeRef.current;
    if (!node) return;
    const scaleX = node.scaleX();
    const scaleY = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);
    onChange({
      ...data,
      x: Math.round(node.x()),
      y: Math.round(node.y()),
      width: Math.max(20, Math.round(node.width() * scaleX)),
      height: Math.max(20, Math.round(node.height() * scaleY)),
    });
  };

  return (
    <>
      <Group
        x={data.x}
        y={data.y}
        draggable={draggable}
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) =>
          onChange({
            ...data,
            x: Math.round(e.target.x()),
            y: Math.round(e.target.y()),
          })
        }
      >
        <Rect
          ref={shapeRef}
          width={data.width}
          height={data.height}
          fill={data.color || "#e3f2fd"}
          opacity={0.9}
          stroke={isSelected ? SELECT_COLOR : "#90a4ae"}
          strokeWidth={isSelected ? 2 : 1.5}
          onTransformEnd={handleTransformEnd}
        />
        <Text
          x={0}
          y={data.height / 2 - 18}
          width={data.width}
          align="center"
          text={data.name || "Ruangan"}
          fontStyle="bold"
          fontSize={14}
          fill="#37474f"
          listening={false}
        />
        <Text
          x={0}
          y={data.height / 2 + 2}
          width={data.width}
          align="center"
          text={`${formatMeters(data.width)} × ${formatMeters(data.height)}`}
          fontSize={12}
          fill="#607d8b"
          listening={false}
        />
      </Group>
      {isSelected && draggable && (
        <Transformer
          ref={trRef}
          rotateEnabled={false}
          flipEnabled={false}
          boundBoxFunc={(oldBox, newBox) =>
            newBox.width < 20 || newBox.height < 20 ? oldBox : newBox
          }
        />
      )}
    </>
  );
}

// ---------- Pintu ----------
export function DoorShape({ data, isSelected, draggable, snap, onSelect, onChange }) {
  const w = data.width;
  const color = isSelected ? SELECT_COLOR : "#6d4c41";
  return (
    <Group
      x={data.x}
      y={data.y}
      rotation={data.rotation || 0}
      draggable={draggable}
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(e) =>
        onChange({
          ...data,
          x: snapValue(e.target.x(), snap),
          y: snapValue(e.target.y(), snap),
        })
      }
    >
      {/* ambang pintu */}
      <Line points={[0, 0, w, 0]} stroke={color} strokeWidth={3} />
      {/* daun pintu */}
      <Line points={[0, 0, 0, -w]} stroke={color} strokeWidth={2} />
      {/* arah bukaan */}
      <Arc
        innerRadius={w}
        outerRadius={w}
        angle={90}
        rotation={-90}
        stroke={color}
        strokeWidth={1}
        dash={[4, 4]}
      />
    </Group>
  );
}

// ---------- Jendela ----------
export function WindowShape({ data, isSelected, draggable, snap, onSelect, onChange }) {
  const w = data.width;
  const h = WALL_THICKNESS;
  const color = isSelected ? SELECT_COLOR : "#0277bd";
  return (
    <Group
      x={data.x}
      y={data.y}
      rotation={data.rotation || 0}
      draggable={draggable}
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(e) =>
        onChange({
          ...data,
          x: snapValue(e.target.x(), snap),
          y: snapValue(e.target.y(), snap),
        })
      }
    >
      <Rect
        x={0}
        y={-h / 2}
        width={w}
        height={h}
        fill="#ffffff"
        stroke={color}
        strokeWidth={2}
      />
      <Line points={[0, 0, w, 0]} stroke={color} strokeWidth={1} />
    </Group>
  );
}

// ---------- Teks ----------
export function TextShape({ data, isSelected, draggable, snap, onSelect, onChange }) {
  return (
    <Text
      x={data.x}
      y={data.y}
      text={data.text}
      fontSize={data.fontSize || 16}
      fill={isSelected ? SELECT_COLOR : "#263238"}
      draggable={draggable}
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(e) =>
        onChange({
          ...data,
          x: snapValue(e.target.x(), snap),
          y: snapValue(e.target.y(), snap),
        })
      }
    />
  );
}
