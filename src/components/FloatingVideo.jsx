import { useState, useRef } from "react";

export default function FloatingVideo({ videoUrl }) {
  const [pos, setPos] = useState({ x: 20, y: 20 });
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  const mouseDown = (e) => {
    dragging.current = true;
    offset.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y
    };
  };

  const mouseMove = (e) => {
    if (!dragging.current) return;

    setPos({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y
    });
  };

  const mouseUp = () => {
    dragging.current = false;
  };

  return (
    <div
      className="fixed z-50 bg-black rounded-lg shadow-xl overflow-hidden"
      style={{ top: pos.y, left: pos.x, width: 340 }}
      onMouseMove={mouseMove}
      onMouseUp={mouseUp}
    >
      {/* Drag Header */}
      <div
        className="bg-gray-900 text-white px-3 py-1 cursor-move text-sm"
        onMouseDown={mouseDown}
      >
        Floating Video
      </div>

      {/* YouTube Video */}
      <iframe
        width="100%"
        height="200"
        src={`${videoUrl}?autoplay=1&mute=1`}
        title="Floating Video"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
      />
    </div>
  );
}