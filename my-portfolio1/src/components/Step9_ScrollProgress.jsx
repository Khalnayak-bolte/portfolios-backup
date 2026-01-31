
import React, { useEffect, useRef, useState } from 'react';

export default function ScrollProgress({ height = 4, color = 'rgba(0,255,255,0.9)', showPercent = false }) {
  const ref = useRef(null);
  const [percent, setPercent] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    function update() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || document.body.scrollTop || 0;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const scrolled = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setPercent(scrolled);
      if (ref.current) ref.current.style.width = `${scrolled}%`;
      rafRef.current = requestAnimationFrame(update);
    }

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: `${height}px`, zIndex: 60 }}>
      <div className="w-full h-full bg-white/6" style={{ opacity: 0.06 }} />
      <div ref={ref} className="h-full" style={{ width: '0%', background: `linear-gradient(90deg, ${color}, rgba(120,0,255,0.9))`, transition: 'width 120ms linear' }} />
      {showPercent && (
        <div className="absolute right-2 top-0 text-xs text-white/80" style={{ transform: 'translateY(-120%)' }}>{Math.round(percent)}%</div>
      )}
    </div>
  );
}
