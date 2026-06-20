import { useEffect, useRef, useState, useCallback } from "react";
import { Stage, Layer, Rect, Line } from "react-konva";
import Grid from "./Grid";
import {
  WallShape,
  RoomShape,
  DoorShape,
  WindowShape,
  TextShape,
} from "./shapes";
import {
  WORLD_WIDTH,
  WORLD_HEIGHT,
  WALL_THICKNESS,
  MIN_SCALE,
  MAX_SCALE,
  ROOM_COLORS,
} from "../constants";
import {
  getRelativePointer,
  snapPoint,
  makeId,
  distance,
} from "../utils/geometry";

const DOOR_WIDTH = 36; // 0.9 m
const WINDOW_WIDTH = 48; // 1.2 m

export default function FloorPlanCanvas({
  plan,
  setPlan,
  tool,
  selected,
  setSelected,
  snap,
  showGrid,
  stageRef,
  scale,
  setScale,
  position,
  setPosition,
}) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 800, height: 600 });
  const [draft, setDraft] = useState(null);

  // Sesuaikan ukuran stage dengan kontainer.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () =>
      setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const addEntity = useCallback(
    (key, entity) => {
      setPlan((prev) => ({ ...prev, [key]: [...prev[key], entity] }));
    },
    [setPlan]
  );

  const updateEntity = useCallback(
    (key, entity) => {
      setPlan((prev) => ({
        ...prev,
        [key]: prev[key].map((it) => (it.id === entity.id ? entity : it)),
      }));
    },
    [setPlan]
  );

  const handleMouseDown = (e) => {
    if (tool === "pan") return; // stage yang draggable menangani ini
    const stage = e.target.getStage();
    const raw = getRelativePointer(stage);
    if (!raw) return;
    const pos = snapPoint(raw, snap);

    if (tool === "select") {
      if (e.target === stage) setSelected(null);
      return;
    }

    if (tool === "wall") {
      setDraft({ type: "wall", start: pos, end: pos });
    } else if (tool === "room") {
      setDraft({ type: "room", start: pos, end: pos });
    } else if (tool === "door") {
      const entity = {
        id: makeId("door"),
        x: pos.x,
        y: pos.y,
        width: DOOR_WIDTH,
        rotation: 0,
      };
      addEntity("doors", entity);
      setSelected({ type: "doors", id: entity.id });
    } else if (tool === "window") {
      const entity = {
        id: makeId("win"),
        x: pos.x,
        y: pos.y,
        width: WINDOW_WIDTH,
        rotation: 0,
      };
      addEntity("windows", entity);
      setSelected({ type: "windows", id: entity.id });
    } else if (tool === "text") {
      const value = window.prompt("Tulis teks (mis. nama ruangan):", "Teks");
      if (value && value.trim()) {
        const entity = {
          id: makeId("text"),
          x: pos.x,
          y: pos.y,
          text: value.trim(),
          fontSize: 16,
        };
        addEntity("texts", entity);
        setSelected({ type: "texts", id: entity.id });
      }
    }
  };

  const handleMouseMove = (e) => {
    if (!draft) return;
    const stage = e.target.getStage();
    const raw = getRelativePointer(stage);
    if (!raw) return;
    setDraft((d) => ({ ...d, end: snapPoint(raw, snap) }));
  };

  const handleMouseUp = () => {
    if (!draft) return;
    const { type, start, end } = draft;
    if (type === "wall") {
      if (distance(start.x, start.y, end.x, end.y) >= 10) {
        const entity = {
          id: makeId("wall"),
          points: [start.x, start.y, end.x, end.y],
          thickness: WALL_THICKNESS,
        };
        addEntity("walls", entity);
        setSelected({ type: "walls", id: entity.id });
      }
    } else if (type === "room") {
      const x = Math.min(start.x, end.x);
      const y = Math.min(start.y, end.y);
      const width = Math.abs(end.x - start.x);
      const height = Math.abs(end.y - start.y);
      if (width >= 20 && height >= 20) {
        const entity = {
          id: makeId("room"),
          x,
          y,
          width,
          height,
          name: "Ruangan",
          color: ROOM_COLORS[plan.rooms.length % ROOM_COLORS.length],
        };
        addEntity("rooms", entity);
        setSelected({ type: "rooms", id: entity.id });
      }
    }
    setDraft(null);
  };

  // Zoom ke arah pointer dengan roda mouse.
  const handleWheel = (e) => {
    e.evt.preventDefault();
    const stage = stageRef.current;
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();
    if (!pointer) return;
    const mousePoint = {
      x: (pointer.x - position.x) / oldScale,
      y: (pointer.y - position.y) / oldScale,
    };
    const direction = e.evt.deltaY > 0 ? -1 : 1;
    const factor = 1.08;
    let newScale = direction > 0 ? oldScale * factor : oldScale / factor;
    newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
    setScale(newScale);
    setPosition({
      x: pointer.x - mousePoint.x * newScale,
      y: pointer.y - mousePoint.y * newScale,
    });
  };

  const isSelected = (type, id) =>
    selected && selected.type === type && selected.id === id;
  const selectable = tool === "select";

  return (
    <div className="canvas-area" ref={containerRef}>
      <Stage
        ref={stageRef}
        width={size.width}
        height={size.height}
        scaleX={scale}
        scaleY={scale}
        x={position.x}
        y={position.y}
        draggable={tool === "pan"}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchEnd={handleMouseUp}
        onWheel={handleWheel}
        onDragEnd={(e) => {
          if (e.target === stageRef.current)
            setPosition({ x: e.target.x(), y: e.target.y() });
        }}
        style={{ cursor: tool === "pan" ? "grab" : "default" }}
      >
        {/* Latar putih + grid */}
        <Layer listening={false}>
          <Rect
            x={0}
            y={0}
            width={WORLD_WIDTH}
            height={WORLD_HEIGHT}
            fill="#ffffff"
          />
          {showGrid && <Grid />}
        </Layer>

        {/* Isi denah */}
        <Layer>
          {plan.rooms.map((r) => (
            <RoomShape
              key={r.id}
              data={r}
              isSelected={isSelected("rooms", r.id)}
              draggable={selectable}
              onSelect={() => setSelected({ type: "rooms", id: r.id })}
              onChange={(d) => updateEntity("rooms", d)}
            />
          ))}
          {plan.walls.map((w) => (
            <WallShape
              key={w.id}
              data={w}
              isSelected={isSelected("walls", w.id)}
              draggable={selectable}
              onSelect={() => setSelected({ type: "walls", id: w.id })}
              onChange={(d) => updateEntity("walls", d)}
            />
          ))}
          {plan.doors.map((d) => (
            <DoorShape
              key={d.id}
              data={d}
              isSelected={isSelected("doors", d.id)}
              draggable={selectable}
              snap={snap}
              onSelect={() => setSelected({ type: "doors", id: d.id })}
              onChange={(nd) => updateEntity("doors", nd)}
            />
          ))}
          {plan.windows.map((w) => (
            <WindowShape
              key={w.id}
              data={w}
              isSelected={isSelected("windows", w.id)}
              draggable={selectable}
              snap={snap}
              onSelect={() => setSelected({ type: "windows", id: w.id })}
              onChange={(nd) => updateEntity("windows", nd)}
            />
          ))}
          {plan.texts.map((t) => (
            <TextShape
              key={t.id}
              data={t}
              isSelected={isSelected("texts", t.id)}
              draggable={selectable}
              snap={snap}
              onSelect={() => setSelected({ type: "texts", id: t.id })}
              onChange={(nd) => updateEntity("texts", nd)}
            />
          ))}

          {/* Pratinjau saat menggambar */}
          {draft && draft.type === "wall" && (
            <Line
              points={[
                draft.start.x,
                draft.start.y,
                draft.end.x,
                draft.end.y,
              ]}
              stroke="#1e88e5"
              strokeWidth={WALL_THICKNESS}
              dash={[8, 6]}
              lineCap="round"
              listening={false}
            />
          )}
          {draft && draft.type === "room" && (
            <Rect
              x={Math.min(draft.start.x, draft.end.x)}
              y={Math.min(draft.start.y, draft.end.y)}
              width={Math.abs(draft.end.x - draft.start.x)}
              height={Math.abs(draft.end.y - draft.start.y)}
              stroke="#1e88e5"
              strokeWidth={1.5}
              dash={[8, 6]}
              fill="rgba(30,136,229,0.08)"
              listening={false}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
}
