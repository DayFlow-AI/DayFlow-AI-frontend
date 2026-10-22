import { useRef, useState } from "react";
import type { KonvaEventObject } from "konva/lib/Node";

type WheelEventObject = KonvaEventObject<WheelEvent>;
type DragEventObject = KonvaEventObject<DragEvent>;

const SCALE_BORDER = { min: 0.1, max: 4 };
const ZOOM_SENSITIVITY = 0.0015;

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

const useCanvaScale = () => {
  const viewRef = useRef({ x: 0, y: 0, scale: 1 });
  const [view, setView] = useState(viewRef.current);

  const commit = (next: typeof viewRef.current) => {
    viewRef.current = next;
    setView(next);
  };

  const onWheel = (e: WheelEventObject) => {
    e.evt.preventDefault();
    const stage = e.target.getStage();
    const pointer = stage?.getPointerPosition();
    if (!stage || !pointer) return;

    const { x, y, scale: oldScale } = viewRef.current;
    const pointTo = {
      x: (pointer.x - x) / oldScale,
      y: (pointer.y - y) / oldScale,
    };

    const scale = clamp(
      oldScale * Math.exp(-e.evt.deltaY * ZOOM_SENSITIVITY),
      SCALE_BORDER.min,
      SCALE_BORDER.max,
    );

    commit({
      scale,
      x: pointer.x - pointTo.x * scale,
      y: pointer.y - pointTo.y * scale,
    });
  };

  const onDragMove = (e: DragEventObject) => {
    const stage = e.target.getStage();
    if (!stage || e.target !== stage) return;
    commit({ ...viewRef.current, x: stage.x(), y: stage.y() });
  };

  return {
    onWheel,
    onDragMove,
    onDragEnd: onDragMove,
    stagePosition: { x: view.x, y: view.y },
    stageScale: view.scale,
  };
};

export default useCanvaScale;
