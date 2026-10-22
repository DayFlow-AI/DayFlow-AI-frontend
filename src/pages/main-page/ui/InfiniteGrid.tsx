import { Shape } from "react-konva";
import type { Shape as KonvaShape } from "konva/lib/Shape";
import type { Context as Context } from "konva/lib/Context";

const GRID_SIZE = 48;
const MIN_LINE_GAP = 12;
const MIN_VISIBLE_GAP = 3;

const drawGrid = (context: Context, shape: KonvaShape) => {
  const stage = shape.getStage();
  if (!stage) return;

  const scale = stage.scaleX();
  const left = -stage.x() / scale;
  const top = -stage.y() / scale;
  const right = left + stage.width() / scale;
  const bottom = top + stage.height() / scale;

  let step = GRID_SIZE;
  while (step * scale < MIN_LINE_GAP) step *= 2;
  if (step * scale < MIN_VISIBLE_GAP) return;

  context.beginPath();
  for (let x = Math.ceil(left / step) * step; x <= right; x += step) {
    context.moveTo(x, top);
    context.lineTo(x, bottom);
  }
  for (let y = Math.ceil(top / step) * step; y <= bottom; y += step) {
    context.moveTo(left, y);
    context.lineTo(right, y);
  }
  context.strokeShape(shape);
};

const InfiniteGrid = () => (
  <Shape
    sceneFunc={drawGrid}
    stroke="#ffffff"
    strokeWidth={1}
    strokeScaleEnabled={false}
    opacity={0.03}
    listening={false}
  />
);

export default InfiniteGrid;
