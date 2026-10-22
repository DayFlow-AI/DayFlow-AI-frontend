import { memo } from "react";
import { Layer, Stage } from "react-konva";
import style from "@/pages/main-page/ui/MainPage.module.css";
import { Html } from "react-konva-utils";
import AnimatedGreeting from "@/pages/main-page/ui/AnimatedGreeting.tsx";
import InfiniteGrid from "@/pages/main-page/ui/InfiniteGrid.tsx";
import useCanvaScale from "@/pages/main-page/lib/useCanvaScale.ts";

interface ICanvasProps {
  username: string;
  draggable: boolean;
}

const CanvaStage = memo(({ username, draggable }: ICanvasProps) => {
  const { onWheel, stagePosition, stageScale, onDragMove, onDragEnd } =
    useCanvaScale();
  return (
    <Stage
      {...stagePosition}
      scaleX={stageScale}
      scaleY={stageScale}
      onWheel={draggable ? onWheel : () => {}}
      className={style.mainSection}
      width={window.innerWidth}
      height={window.innerHeight}
      onDragMove={onDragMove}
      onDragEnd={onDragEnd}
      draggable={draggable}
    >
      <Layer>
        <InfiniteGrid />
        <Html
          divProps={{
            style: {
              width: "100%",
              textAlign: "center",
              pointerEvents: "none",
              zIndex: 1,
            },
          }}
        >
          <AnimatedGreeting username={username} />
        </Html>
      </Layer>
    </Stage>
  );
});
export default CanvaStage;
