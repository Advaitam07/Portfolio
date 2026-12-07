import { useEffect, useRef } from 'react';

function PointerGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return undefined;

    let frameId = 0;
    let pointerX = -600;
    let pointerY = -600;

    const handlePointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        glowRef.current?.style.setProperty('--pointer-glow-x', `${pointerX}px`);
        glowRef.current?.style.setProperty('--pointer-glow-y', `${pointerY}px`);
        frameId = 0;
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return <div ref={glowRef} className="pointer-glow" aria-hidden="true" />;
}

export default PointerGlow;
