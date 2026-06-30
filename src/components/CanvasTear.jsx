import React, { useRef, useEffect, useState, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

export const CanvasTear = () => {
  const canvasRef = useRef(null);
  const { navigateTo } = useContext(ShopContext);

  const [tornOpen, setTornOpen] = useState(false);
  const [dragged, setDragged] = useState(false);
  const [canvasVisible, setCanvasVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let tornOpenLocal = false;

    // Dimensions
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Physics parameters — adapt spacing to screen resolution to keep particle count constant
    const targetCols = 30;
    const spacing = Math.max(45, Math.ceil(width / targetCols));
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;

    const gravity = 0.15;
    const friction = 0.985;
    const iterations = 3;
    const tearDist = spacing * 2.5;

    // Mouse state
    const mouse = { x: 0, y: 0, px: 0, py: 0, down: false };
    const cutRadius = 22;
    const influenceRadius = 55;

    // ---- Data structures ----
    // Flat arrays for particle positions (SoA layout for cache friendliness)
    const count = cols * rows;
    const px = new Float32Array(count);
    const py = new Float32Array(count);
    const ox = new Float32Array(count); // previous x
    const oy = new Float32Array(count); // previous y
    const pinned = new Uint8Array(count);

    // Initialize particles
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const posX = c * spacing;
        const posY = r * spacing;
        px[i] = posX;
        py[i] = posY;
        ox[i] = posX;
        oy[i] = posY;
        // Pin all edges
        pinned[i] = (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) ? 1 : 0;
      }
    }

    // Indexed constraint grids — direct O(1) lookup by grid position
    // hTorn[r][c] = whether horizontal constraint between (r,c)-(r,c+1) is torn
    // vTorn[r][c] = whether vertical constraint between (r,c)-(r+1,c) is torn
    const hTorn = [];
    const vTorn = [];
    for (let r = 0; r < rows; r++) {
      hTorn[r] = new Uint8Array(cols); // all 0 (not torn)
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

    // Light direction (normalized)
    const lx = 0.3, ly = -0.3, lz = 0.9;
    const lmag = Math.sqrt(lx * lx + ly * ly + lz * lz);
    const lightX = lx / lmag, lightY = ly / lmag, lightZ = lz / lmag;

    // ---- Event handlers ----
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches ? e.touches[0] : e;
      return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
    };

    const onDown = (e) => {
      mouse.down = true;
      const p = getPos(e);
      mouse.x = mouse.px = p.x;
      mouse.y = mouse.py = p.y;
      setDragged(true);
    };
    const onMove = (e) => {
      const p = getPos(e);
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = p.x;
      mouse.y = p.y;
    };
    const onUp = () => { mouse.down = false; };

    window.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // ---- Solve one constraint inline ----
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

    // ---- Main loop ----
    let time = 0;
    const update = () => {
      time++;
      ctx.clearRect(0, 0, width, height);

      // 1. Update particle positions (Verlet integration)
      for (let i = 0; i < count; i++) {
        if (pinned[i]) continue;

        const vx = (px[i] - ox[i]) * friction;
        const vy = (py[i] - oy[i]) * friction;

        ox[i] = px[i];
        oy[i] = py[i];

        px[i] += vx + Math.sin(time * 0.03 + py[i] * 0.015) * 0.06;
        py[i] += vy + gravity;

        // Mouse influence
        const dx = px[i] - mouse.x;
        const dy = py[i] - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < influenceRadius && dist > 0) {
          const force = (influenceRadius - dist) / influenceRadius;
          px[i] += (dx / dist) * force * 5;
          py[i] += (dy / dist) * force * 5;
        }
      }

      // 2. Constraint solving
      for (let iter = 0; iter < iterations; iter++) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = r * cols + c;

            // Horizontal
            if (c < cols - 1 && !hTorn[r][c]) {
              if (solveConstraint(i, i + 1)) {
                hTorn[r][c] = 1;
                tornCount++;
              }
            }

            // Vertical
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
                // Push particles away
                if (!pinned[i]) { px[i] += dx * 1.2; }
                if (!pinned[i + 1]) { px[i + 1] -= dx * 1.2; }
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
                if (!pinned[i]) { py[i] += dy * 1.2; }
                if (!pinned[i + cols]) { py[i + cols] -= dy * 1.2; }
              }
            }
          }
        }
      }

      // 4. Check tear threshold (30% of canvas must be torn to trigger transition)
      if (!tornOpenLocal && tornCount / totalConstraints > 0.30) {
        tornOpenLocal = true;
        setTornOpen(true);
      }

      // 5. Render — fill triangles with simple diffuse shading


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

          // Triangle 1: i00 → i10 → i01
          if (!h1 && !v1) {
            // Compute flat normal for shading
            const ax = px[i10] - px[i00], ay = py[i10] - py[i00];
            const bx = px[i01] - px[i00], by = py[i01] - py[i00];
            const nz = ax * by - ay * bx;
            const nLen = Math.sqrt(ax * ax + ay * ay + nz * nz) || 1;
            const dot = Math.abs(nz / nLen * lightZ);
            const shade = 0.75 + 0.25 * dot;

            const rv = (247 * shade) | 0;
            const gv = (245 * shade) | 0;
            const bv = (242 * shade) | 0;

            ctx.fillStyle = `rgb(${rv},${gv},${bv})`;
            ctx.beginPath();
            ctx.moveTo(px[i00], py[i00]);
            ctx.lineTo(px[i10], py[i10]);
            ctx.lineTo(px[i01], py[i01]);
            ctx.closePath();
            ctx.fill();
          }

          // Triangle 2: i10 → i11 → i01
          if (!h2 && !v2) {
            const ax = px[i11] - px[i10], ay = py[i11] - py[i10];
            const bx = px[i01] - px[i10], by = py[i01] - py[i10];
            const nz = ax * by - ay * bx;
            const nLen = Math.sqrt(ax * ax + ay * ay + nz * nz) || 1;
            const dot = Math.abs(nz / nLen * lightZ);
            const shade = 0.75 + 0.25 * dot;

            const rv = (247 * shade) | 0;
            const gv = (245 * shade) | 0;
            const bv = (242 * shade) | 0;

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

      // 6. Draw subtle gold threads at torn edges (only near tears, limited)
      ctx.strokeStyle = 'rgba(197,168,128,0.35)';
      ctx.lineWidth = 0.6;
      let threadCount = 0;
      const maxThreads = 60;

      for (let r = 0; r < rows && threadCount < maxThreads; r++) {
        for (let c = 0; c < cols && threadCount < maxThreads; c++) {
          const i = r * cols + c;

          if (c < cols - 1 && hTorn[r][c]) {
            const dx = px[i + 1] - px[i];
            const dy = py[i + 1] - py[i];
            if (dx * dx + dy * dy < 25000) {
              ctx.beginPath();
              ctx.moveTo(px[i], py[i]);
              ctx.lineTo(px[i] + dx * 0.1, py[i] + dy * 0.1 + Math.sin(time * 0.04 + r) * 1.5);
              ctx.stroke();
              threadCount++;
            }
          }

          if (r < rows - 1 && vTorn[r][c]) {
            const dx = px[i + cols] - px[i];
            const dy = py[i + cols] - py[i];
            if (dx * dx + dy * dy < 25000) {
              ctx.beginPath();
              ctx.moveTo(px[i], py[i]);
              ctx.lineTo(px[i] + dx * 0.1, py[i] + dy * 0.1 + Math.cos(time * 0.04 + c) * 1.5);
              ctx.stroke();
              threadCount++;
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchstart', onDown);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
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

  const handleSkip = () => {
    setTornOpen(true);
  };

  if (!canvasVisible) return null;

  return (
    <div
      className={`fixed inset-0 w-full h-full z-50 transition-opacity duration-1000 ${
        tornOpen ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      style={{ opacity }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full cursor-grab active:cursor-grabbing bg-transparent"
      />

      {/* Luxury instructions */}
      {!dragged && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center select-none mix-blend-difference animate-pulse">
          <p className="font-serif text-3xl md:text-5xl uppercase tracking-[0.25em] text-luxury-white">
            Atelier Néo
          </p>
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-luxury-beige mt-4">
            Drag to tear open the collection
          </p>
        </div>
      )}

      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute bottom-10 right-10 pointer-events-auto glass-panel border border-luxury-gold/30 hover:border-luxury-gold text-luxury-white px-6 py-3 text-xs uppercase tracking-[0.25em] rounded-sm transition-luxury font-sans cursor-pointer hover:bg-luxury-gold hover:text-luxury-black"
      >
        Skip Intro
      </button>
    </div>
  );
};
