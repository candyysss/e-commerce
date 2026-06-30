import React, { useRef, useEffect, useState } from 'react';

export const TearImage = ({ src, alt, className = '' }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [tornOpen, setTornOpen] = useState(false);
  const [canvasVisible, setCanvasVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let tornOpenLocal = false;

    // Use container dimensions
    let rect = container.getBoundingClientRect();
    let width = (canvas.width = rect.width);
    let height = (canvas.height = rect.height);

    // Physics parameters — small 8x8 grid is ultra-lightweight
    const targetCols = 8;
    const spacing = Math.max(25, Math.ceil(width / targetCols));
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;

    const gravity = 0.12;
    const friction = 0.98;
    const iterations = 3;
    const tearDist = spacing * 2.2;

    // Mouse/Touch state relative to container
    const mouse = { x: 0, y: 0, px: 0, py: 0, down: false };
    const cutRadius = 18;
    const influenceRadius = 45;

    // Data structures
    const count = cols * rows;
    const px = new Float32Array(count);
    const py = new Float32Array(count);
    const ox = new Float32Array(count);
    const oy = new Float32Array(count);
    const pinned = new Uint8Array(count);

    // Initialize particles and pin all boundaries
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const posX = c * spacing;
        const posY = r * spacing;
        px[i] = posX;
        py[i] = posY;
        ox[i] = posX;
        oy[i] = posY;
        // Pin outer edges
        pinned[i] = (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) ? 1 : 0;
      }
    }

    // Constraints check arrays
    const hTorn = [];
    const vTorn = [];
    for (let r = 0; r < rows; r++) {
      hTorn[r] = new Uint8Array(cols);
      vTorn[r] = new Uint8Array(cols);
    }

    let totalConstraints = 0;
    let tornCount = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (c < cols - 1) totalConstraints++;
        if (r < rows - 1) totalConstraints++;
      }
    }

    // Normalized light direction
    const lightZ = 0.95;

    // Relative coordinate mapper
    const updateMousePos = (e) => {
      const touch = e.touches ? e.touches[0] : e;
      const containerRect = container.getBoundingClientRect();
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = touch.clientX - containerRect.left;
      mouse.y = touch.clientY - containerRect.top;
    };

    const onDown = (e) => {
      mouse.down = true;
      updateMousePos(e);
      mouse.px = mouse.x;
      mouse.py = mouse.y;
    };

    const onMove = (e) => {
      if (!mouse.down) return;
      updateMousePos(e);
    };

    const onUp = () => {
      mouse.down = false;
    };

    // Event listeners attached directly to container for component scoping
    container.addEventListener('mousedown', onDown);
    container.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    container.addEventListener('touchstart', onDown, { passive: true });
    container.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        rect = entry.contentRect;
        width = canvas.width = rect.width;
        height = canvas.height = rect.height;
      }
    });
    resizeObserver.observe(container);

    // Solve one constraint
    const solveConstraint = (i1, i2) => {
      const dx = px[i2] - px[i1];
      const dy = py[i2] - py[i1];
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > tearDist) return true; // torn

      const diff = (spacing - dist) / dist * 0.5;
      const offX = dx * diff;
      const offY = dy * diff;

      if (!pinned[i1]) { px[i1] -= offX; py[i1] -= offY; }
      if (!pinned[i2]) { px[i2] += offX; py[i2] += offY; }
      return false;
    };

    // Main animation loop
    let time = 0;
    const update = () => {
      time++;
      ctx.clearRect(0, 0, width, height);

      // 1. Verlet physics integration
      for (let i = 0; i < count; i++) {
        if (pinned[i]) continue;

        const vx = (px[i] - ox[i]) * friction;
        const vy = (py[i] - oy[i]) * friction;

        ox[i] = px[i];
        oy[i] = py[i];

        px[i] += vx + Math.sin(time * 0.05 + py[i] * 0.03) * 0.04;
        py[i] += vy + gravity;

        // Interaction wiggling force
        if (mouse.down) {
          const dx = px[i] - mouse.x;
          const dy = py[i] - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < influenceRadius && dist > 0) {
            const force = (influenceRadius - dist) / influenceRadius;
            px[i] += (dx / dist) * force * 3;
            py[i] += (dy / dist) * force * 3;
          }
        }
      }

      // 2. Constraints solving
      for (let iter = 0; iter < iterations; iter++) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = r * cols + c;

            if (c < cols - 1 && !hTorn[r][c]) {
              if (solveConstraint(i, i + 1)) {
                hTorn[r][c] = 1;
                tornCount++;
              }
            }

            if (r < rows - 1 && !vTorn[r][c]) {
              if (solveConstraint(i, i + cols)) {
                vTorn[r][c] = 1;
                tornCount++;
              }
            }
          }
        }
      }

      // 3. Mouse cutting
      if (mouse.down) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = r * cols + c;

            if (c < cols - 1 && !hTorn[r][c]) {
              const mx = (px[i] + px[i + 1]) * 0.5;
              const my = (py[i] + py[i + 1]) * 0.5;
              const dx = mx - mouse.x;
              const dy = my - mouse.y;
              if (dx * dx + dy * dy < cutRadius * cutRadius) {
                hTorn[r][c] = 1;
                tornCount++;
                if (!pinned[i]) px[i] += dx * 1.5;
                if (!pinned[i + 1]) px[i + 1] -= dx * 1.5;
              }
            }

            if (r < rows - 1 && !vTorn[r][c]) {
              const mx = (px[i] + px[i + cols]) * 0.5;
              const my = (py[i] + py[i + cols]) * 0.5;
              const dx = mx - mouse.x;
              const dy = my - mouse.y;
              if (dx * dx + dy * dy < cutRadius * cutRadius) {
                vTorn[r][c] = 1;
                tornCount++;
                if (!pinned[i]) py[i] += dy * 1.5;
                if (!pinned[i + cols]) py[i + cols] -= dy * 1.5;
              }
            }
          }
        }
      }

      // 4. Check tear threshold (25% of constraints must be torn to reveal card)
      if (!tornOpenLocal && tornCount / totalConstraints > 0.25) {
        tornOpenLocal = true;
        setTornOpen(true);
      }

      // 5. Render triangles (Luxury beige color tone with light diffuse)
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const i00 = r * cols + c;
          const i10 = i00 + 1;
          const i01 = i00 + cols;
          const i11 = i01 + 1;

          const h1 = hTorn[r][c];
          const v1 = vTorn[r][c];
          const h2 = hTorn[r + 1][c];
          const v2 = vTorn[r][c + 1];

          // Triangle 1
          if (!h1 && !v1) {
            const ax = px[i10] - px[i00], ay = py[i10] - py[i00];
            const bx = px[i01] - px[i00], by = py[i01] - py[i00];
            const nz = ax * by - ay * bx;
            const nLen = Math.sqrt(ax * ax + ay * ay + nz * nz) || 1;
            const dot = Math.abs(nz / nLen * lightZ);
            const shade = 0.8 + 0.2 * dot;

            // Luxury gold/beige tint color palette
            const rv = (197 * shade) | 0;
            const gv = (168 * shade) | 0;
            const bv = (128 * shade) | 0;

            ctx.fillStyle = `rgb(${rv},${gv},${bv})`;
            ctx.beginPath();
            ctx.moveTo(px[i00], py[i00]);
            ctx.lineTo(px[i10], py[i10]);
            ctx.lineTo(px[i01], py[i01]);
            ctx.closePath();
            ctx.fill();
          }

          // Triangle 2
          if (!h2 && !v2) {
            const ax = px[i11] - px[i10], ay = py[i11] - py[i10];
            const bx = px[i01] - px[i10], by = py[i01] - py[i10];
            const nz = ax * by - ay * bx;
            const nLen = Math.sqrt(ax * ax + ay * ay + nz * nz) || 1;
            const dot = Math.abs(nz / nLen * lightZ);
            const shade = 0.8 + 0.2 * dot;

            const rv = (197 * shade) | 0;
            const gv = (168 * shade) | 0;
            const bv = (128 * shade) | 0;

            ctx.fillStyle = `rgb(${rv},${gv},${bv})`;
            ctx.beginPath();
            ctx.moveTo(px[i10], py[i10]);
            ctx.lineTo(px[i11], py[i11]);
            ctx.lineTo(px[i01], py[i01]);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', onDown);
      container.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      container.removeEventListener('touchstart', onDown);
      container.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (tornOpen) {
      let op = opacity;
      const fade = setInterval(() => {
        op -= 0.05;
        if (op <= 0) {
          clearInterval(fade);
          setCanvasVisible(false);
        } else {
          setOpacity(op);
        }
      }, 20);
      return () => clearInterval(fade);
    }
  }, [tornOpen]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Underlying Campaign Image */}
      <img src={src} alt={alt} className="w-full h-full object-cover select-none pointer-events-none" />

      {/* Luxury Tearing Overlay */}
      {canvasVisible && (
        <div
          className={`absolute inset-0 w-full h-full z-10 transition-opacity duration-700 ${
            tornOpen ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={{ opacity }}
        >
          <canvas ref={canvasRef} className="block w-full h-full cursor-grab active:cursor-grabbing bg-transparent" />
          
          {/* Subtle gold invitation text on hover */}
          {!tornOpen && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none bg-black/10">
              <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-luxury-white px-3 py-1.5 glass-panel border border-white/5 shadow-md">
                Drag to reveal
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
