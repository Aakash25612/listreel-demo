import { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Maximize2, Share2 } from 'lucide-react';
import { tourRooms } from '../data/mockData';

export default function TourViewer({ tourId = 't1', title = 'Glass Loft · Tribeca' }) {
  const rooms = tourRooms[tourId] || tourRooms.t1;
  const [roomId, setRoomId] = useState(rooms[0].id);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const startX = useRef(0);
  const startOffset = useRef(0);
  const canvasRef = useRef(null);

  const room = rooms.find((r) => r.id === roomId) || rooms[0];

  const goToRoom = (id) => {
    setRoomId(id);
    setOffset(0);
    setShowHint(true);
  };

  const onPointerDown = (e) => {
    setDragging(true);
    startX.current = e.clientX;
    startOffset.current = offset;
    setShowHint(false);
  };

  const onPointerMove = useCallback((e) => {
    if (!dragging) return;
    const canvas = canvasRef.current;
    const maxPan = canvas ? Math.max(0, canvas.offsetWidth * 0.35) : 200;
    const next = startOffset.current + (e.clientX - startX.current) * 0.6;
    setOffset(Math.max(-maxPan, Math.min(maxPan, next)));
  }, [dragging]);

  const onPointerUp = () => setDragging(false);

  useEffect(() => {
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [onPointerMove]);

  return (
    <div className="viewer-page">
      <header className="viewer-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/app" style={{ color: '#fff', opacity: 0.8 }}>
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h2>{title}</h2>
            <span style={{ fontSize: 12, opacity: 0.7 }}>{room.name} · 360°</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn btn-secondary btn-sm" style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: '#fff' }}>
            <Share2 size={14} /> Share
          </button>
          <button type="button" className="btn btn-secondary btn-sm" style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: '#fff' }}>
            <Maximize2 size={14} />
          </button>
        </div>
      </header>

      <div
        className="viewer-canvas"
        ref={canvasRef}
        onPointerDown={onPointerDown}
        role="presentation"
      >
        <div
          className="panorama-wrap"
          style={{
            transform: `translateX(calc(-25% + ${offset}px))`,
            transition: dragging ? 'none' : 'transform 0.4s ease',
          }}
        >
          <img src={room.panorama} alt={room.name} draggable={false} />
        </div>

        {room.hotspots.map((h, i) => (
          <button
            key={i}
            type="button"
            className="hotspot"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            onClick={(e) => { e.stopPropagation(); goToRoom(h.target); }}
          >
            <span style={{ fontSize: 14 }}>→</span>
            <span className="hotspot-label">{h.label}</span>
          </button>
        ))}

        {showHint && (
          <div className="viewer-hint">Drag to look around · Tap hotspots to move</div>
        )}
      </div>

      <nav className="viewer-rooms">
        {rooms.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`room-pill${r.id === roomId ? ' active' : ''}`}
            onClick={() => goToRoom(r.id)}
          >
            {r.name}
          </button>
        ))}
      </nav>
    </div>
  );
}
