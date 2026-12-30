import { useRef, useState, type PointerEvent } from "react";

export default function DraggableArtifact3D() {
  const [rot, setRot] = useState({ x: -22, y: 34 });
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    baseX: -22,
    baseY: 34,
  });

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: rot.x,
      baseY: rot.y,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setRot({
      x: Math.max(-75, Math.min(75, dragRef.current.baseX - dy * 0.55)),
      y: dragRef.current.baseY + dx * 0.65,
    });
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Capture may already be released.
    }
  };

  return (
    <div className="artifact-slot" aria-label="Interactive 3D data stack artifact">
      <div className="card-meta">
        <span>Tactile Artifact</span>
        <span>3D Cube</span>
      </div>

      <div
        className="artifact-viewport"
        role="img"
        aria-label="Draggable 3D cube showing SQL, Python, XGBoost, pandas, Flask, and BI"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="artifact-cube"
          style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}
        >
          <div className="cube-face cube-face--front"><span>Query</span><strong>SQL</strong></div>
          <div className="cube-face cube-face--back"><span>Code</span><strong>PY</strong></div>
          <div className="cube-face cube-face--right"><span>ML</span><strong>XGB</strong></div>
          <div className="cube-face cube-face--left"><span>Data</span><strong>DF</strong></div>
          <div className="cube-face cube-face--top"><span>Web</span><strong>FLK</strong></div>
          <div className="cube-face cube-face--bottom"><span>Viz</span><strong>BI</strong></div>
        </div>
      </div>

      <div className="artifact-caption">
        <em>Drag to rotate</em>
        <button
          type="button"
          className="editorial-link-btn"
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}
          onClick={() => setRot({ x: -22, y: 34 })}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
