import { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Maximize2, Share2 } from 'lucide-react';
import { tourRooms } from '../data/mockData';

function usePanBounds(canvasRef, imgRef, roomId) {
  const [bounds, setBounds] = useState({ max: 0, imgW: 0, imgH: 0 });

  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !img.naturalWidth) return;

    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;

    let renderW, renderH;
    if (ir > cr) {
      renderH = ch;
      renderW = ch * ir;
    } else {
      renderW = cw;
      renderH = cw / ir;
    }

    const panScale = 1.4;
    renderW *= panScale;
    renderH *= panScale;

    if (renderH < ch) {
      renderH = ch;
      renderW = ch * ir * panScale;
    }
    if (renderW < cw) {
      renderW = cw * panScale;
      renderH = renderW / ir;
    }

    const maxPan = Math.max(0, (renderW - cw) / 2);
    setBounds({ max: maxPan, imgW: renderW, imgH: renderH });
  }, [canvasRef, imgRef]);

  useEffect(() => {
    const t = setTimeout(measure, 50);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, [measure, roomId]);

  return { bounds, measure };
}

export default function TourViewer({ tourId = 't1', title = 'Glass Loft · Tribeca' }) {
  const rooms = tourRooms[tourId] || tourRooms.t1;
  const [roomId, setRoomId] = useState(rooms[0].id);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [fade, setFade] = useState(false);
  const startX = useRef(0);
  const startOffset = useRef(0);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);

  const { bounds, measure } = usePanBounds(canvasRef, imgRef, roomId);

  useEffect(() => {
    setOffset(0);
  }, [roomId]);

  const room = rooms.find((r) => r.id === roomId) || rooms[0];

  const goToRoom = (id) => {
    setFade(true);
    setTimeout(() => {
      setRoomId(id);
      setOffset(0);
      setShowHint(true);
      setFade(false);
    }, 180);
  };

  const onPointerDown = (e) => {
    if (e.target.closest('.hotspot')) return;
    setDragging(true);
    startX.current = e.clientX;
    startOffset.current = offset;
    setShowHint(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const next = startOffset.current + (e.clientX - startX.current);
    setOffset(Math.max(-bounds.max, Math.min(bounds.max, next)));
  };

  const onPointerUp = (e) => {
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div className="viewer-page">
      <header className="viewer-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/app" style={{ color: '#fff', opacity: 0.85 }}>
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h2>{title}</h2>
            <span style={{ fontSize: 12, opacity: 0.75 }}>{room.name} · 360°</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn btn-secondary btn-sm viewer-btn">
            <Share2 size={14} /> Share
          </button>
          <button type="button" className="btn btn-secondary btn-sm viewer-btn">
            <Maximize2 size={14} />
          </button>
        </div>
      </header>

      <div
        className="viewer-canvas"
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        role="presentation"
      >
        <div
          className={`panorama-scene${fade ? ' fading' : ''}`}
          style={{
            transform: `translate(calc(-50% + ${offset}px), -50%)`,
            transition: dragging ? 'none' : 'transform 0.35s ease, opacity 0.18s ease',
          }}
        >
          <img
            ref={imgRef}
            src={room.panorama}
            alt={room.name}
            draggable={false}
            onLoad={measure}
            style={{
              width: bounds.imgW || '100%',
              height: bounds.imgH || '100%',
            }}
          />

          {bounds.imgW > 0 && room.hotspots.map((h, i) => (
            <button
              key={i}
              type="button"
              className="hotspot"
              style={{
                left: `${(h.x / 100) * bounds.imgW}px`,
                top: `${(h.y / 100) * bounds.imgH}px`,
              }}
              onClick={() => goToRoom(h.target)}
            >
              <span className="hotspot-icon">→</span>
              <span className="hotspot-label">{h.label}</span>
            </button>
          ))}
        </div>

        {showHint && bounds.max > 0 && (
          <div className="viewer-hint">Drag to look around · Tap arrows to change rooms</div>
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
