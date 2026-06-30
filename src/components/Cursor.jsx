import React, { useEffect, useRef } from 'react';

export const Cursor = () => {
  const dotRef = useRef(null);
  const circleRef = useRef(null);
  const wrapperRef = useRef(null);

  // All state via direct DOM — zero React re-renders
  const mouseCoords = useRef({ x: 0, y: 0 });
  const circleCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let visible = false;
    let isRunning = false;

    const onMouseMove = (e) => {
      mouseCoords.current.x = e.clientX;
      mouseCoords.current.y = e.clientY;

      if (!visible) {
        visible = true;
        wrapper.style.opacity = '1';
      }

      // Instant dot position
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }

      // Wake up circle loop if not running
      if (!isRunning) {
        isRunning = true;
        updateCirclePos();
      }
    };

    const onMouseLeave = () => {
      visible = false;
      wrapper.style.opacity = '0';
    };

    // Smooth trailing circle
    let animationFrameId;
    const updateCirclePos = () => {
      const lerpFactor = 0.15;
      const cx = circleCoords.current;
      const tx = mouseCoords.current.x;
      const ty = mouseCoords.current.y;

      const dx = tx - cx.x;
      const dy = ty - cx.y;

      // Sleep if we have arrived close enough to target
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        cx.x = tx;
        cx.y = ty;
        if (circleRef.current) {
          circleRef.current.style.left = `${cx.x}px`;
          circleRef.current.style.top = `${cx.y}px`;
        }
        isRunning = false;
        return;
      }

      cx.x += dx * lerpFactor;
      cx.y += dy * lerpFactor;

      if (circleRef.current) {
        circleRef.current.style.left = `${cx.x}px`;
        circleRef.current.style.top = `${cx.y}px`;
      }

      animationFrameId = requestAnimationFrame(updateCirclePos);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    isRunning = true;
    updateCirclePos();

    // Hover detection for interactive elements
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.clickable') ||
        target.classList.contains('clickable');

      if (isInteractive) {
        document.body.classList.add('custom-cursor-hovering');
      } else {
        document.body.classList.remove('custom-cursor-hovering');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
      document.body.classList.remove('custom-cursor-hovering');
    };
  }, []);

  return (
    <div ref={wrapperRef} className="pointer-events-none hidden md:block" style={{ opacity: 0 }}>
      {/* Dynamic trailing outer circle */}
      <div ref={circleRef} className="custom-cursor-circle" />
      {/* Solid center dot */}
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
};
