/* ==========================================================================
   js/scratchpad.js
   図解マスター：図形SVGの上から補助線・角度を書き込める手書きメモキャンバス
   ========================================================================== */

(function (global) {
  "use strict";

  let canvas = null;
  let ctx = null;
  let enabled = false;
  let penColor = "#dc2626";
  let drawing = false;
  let strokes = [];
  let currentStroke = null;

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext("2d");

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    global.addEventListener("resize", resize);
  }

  function resize() {
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }
  }

  function getPoint(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top
    };
  }

  function onPointerDown(ev) {
    if (!enabled || !ctx) return;
    ev.preventDefault();
    drawing = true;
    const pt = getPoint(ev);
    currentStroke = { color: penColor, points: [pt] };
    strokes.push(currentStroke);
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
    }
    redraw();
  }

  function onPointerMove(ev) {
    if (!drawing || !currentStroke) return;
    ev.preventDefault();
    currentStroke.points.push(getPoint(ev));
    redraw();
  }

  function onPointerUp() {
    drawing = false;
    currentStroke = null;
  }

  function redraw() {
    if (!ctx || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 3;

    strokes.forEach(function (st) {
      if (!st.points || st.points.length === 0) return;
      ctx.strokeStyle = st.color;
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i].x, st.points[i].y);
      }
      if (st.points.length === 1) {
        ctx.lineTo(st.points[0].x + 0.5, st.points[0].y + 0.5);
      }
      ctx.stroke();
    });
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    if (canvas) {
      canvas.classList.toggle("is-drawing", enabled);
    }
    if (enabled) resize();
  }

  function setColor(hex) {
    penColor = hex || "#dc2626";
  }

  function undo() {
    strokes.pop();
    redraw();
  }

  function clear() {
    strokes = [];
    redraw();
  }

  global.ZukeiScratchpad = {
    init: init,
    resize: resize,
    setEnabled: setEnabled,
    setColor: setColor,
    undo: undo,
    clear: clear
  };
})(window);
