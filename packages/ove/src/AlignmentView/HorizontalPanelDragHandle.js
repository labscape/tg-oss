import React, { useRef } from "react";
export function HorizontalPanelDragHandle({ onDrag }) {
  const xStart = useRef(0);
  // keep the latest onDrag so the (stable) document listener never calls a
  // stale closure from the first render
  const onDragRef = useRef(onDrag);
  onDragRef.current = onDrag;

  const resize = useRef(e => {
    const dx = xStart.current - e.clientX;
    onDragRef.current({ dx });
    xStart.current = e.clientX;
  });
  const mouseup = useRef(() => {
    document.removeEventListener("mousemove", resize.current, false);
    document.removeEventListener("mouseup", mouseup.current, false);
  });

  return (
    <div
      className="veAlignmentNameDragHandle"
      onMouseDown={e => {
        xStart.current = e.clientX;
        document.addEventListener("mousemove", resize.current, false);
        document.addEventListener("mouseup", mouseup.current, false);
      }}
      style={{
        position: "absolute",
        top: 0,
        right: -1,
        zIndex: 1000,
        height: "100%",
        cursor: "ew-resize",
        width: 3,
        opacity: 0,
        background: "blue"
      }}
    ></div>
  );
}
