/* ==========================================================================
   data/ch4_perim2.js
   図解マスター：第4章 周りの長さ②（曲線合体・正多角形の花びら：全7ステージ）
   - Stage 1（問21）：正方形と2つの90°弧「おにぎり型」（正三角形→60°×2＋底辺）
   - Stage 2（問22）：正方形の真ん中「クッション型」（正三角形2つ→30°×4＝120°）
   - Stage 3（問23）：正三角形の花びら「ルーローの三角形」（60°×3＝180°）
   - Stage 4（問24）：3つの円の重なり「正三角形と花びら」（60°×6＝円1個分）
   - Stage 5（問25）：正方形と「4枚の花びら（四つ葉）」（半円×4＝円2個分）
   - Stage 6（問26）：正多角形の頂点に並ぶ「外側の円の花びら」（半円n個＋外角360°）
   - Stage 7（問27）：ひもの巻き取り「うずまき曲線」（3.14まとめワザ）
   ========================================================================== */

(function (global) {
  "use strict";

  function fmt(n) {
    const rounded = Math.round(Number(n) * 1000) / 1000;
    return String(rounded);
  }

  function pickDifferent(list, avoidVal) {
    const filtered = list.filter(function (v) { return v !== avoidVal; });
    const src = filtered.length > 0 ? filtered : list;
    return src[Math.floor(Math.random() * src.length)];
  }

  function tickMark(x1, y1, x2, y2, color) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 6;
    const ny = (dx / len) * 6;
    return '<line x1="' + (mx - nx).toFixed(1) + '" y1="' + (my - ny).toFixed(1) +
      '" x2="' + (mx + nx).toFixed(1) + '" y2="' + (my + ny).toFixed(1) +
      '" stroke="' + (color || "#dc2626") + '" stroke-width="2.4" />';
  }

  /* ----------------------------------------------------------------------
     Stage 1：正方形と2つの90°弧「おにぎり型PBC」（正三角形→60°×2＋直線BC）
     ---------------------------------------------------------------------- */
  function renderOnigiriSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showBeam = Boolean(exp.beamOnigiri) || rev >= 2;
    const a = params.a;

    const x0 = 96, y0 = 38, L = 168;
    const h = (L * Math.sqrt(3)) / 2;
    const Ax = x0, Ay = y0;
    const Bx = x0, By = y0 + L;
    const Cx = x0 + L, Cy = y0 + L;
    const Dx = x0 + L, Dy = y0;
    const Px = x0 + L / 2;
    const Py = By - h;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 246" role="img" aria-label="正方形とおにぎり型の周りの長さ">';
    svg += '<rect x="1" y="1" width="358" height="244" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + L + '" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" />';
    svg += '<path d="M ' + Ax + " " + Ay + " A " + L + " " + L + " 0 0 1 " + Cx + " " + Cy + '" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';
    svg += '<path d="M ' + Dx + " " + Dy + " A " + L + " " + L + " 0 0 0 " + Bx + " " + By + '" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';

    const oniPath =
      "M " + Bx + " " + By +
      " A " + L + " " + L + " 0 0 1 " + Px.toFixed(1) + " " + Py.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + Cx + " " + Cy + " Z";
    svg += '<path d="' + oniPath + '" fill="#cbd5e1" fill-opacity="0.52" stroke="none" />';

    if (showBeam) {
      svg += '<polygon points="' + Px.toFixed(1) + "," + Py.toFixed(1) + " " + Bx + "," + By + " " + Cx + "," + Cy + '" fill="#fef08a" fill-opacity="0.62" stroke="#b45309" stroke-width="2.2" />';
      svg += tickMark(Px, Py, Bx, By, "#b45309");
      svg += tickMark(Px, Py, Cx, Cy, "#b45309");
      svg += tickMark(Bx, By, Cx, Cy, "#b45309");
      svg += '<text x="' + (Bx + 22) + '" y="' + (By - 10) + '" font-size="12" font-weight="bold" fill="#c2410c">60°</text>';
      svg += '<text x="' + (Cx - 38) + '" y="' + (Cy - 10) + '" font-size="12" font-weight="bold" fill="#c2410c">60°</text>';
      svg += '<text x="' + Px.toFixed(1) + '" y="' + (By - 50) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">正三角形！</text>';
    }

    const cCol = showBeam ? "#dc2626" : "#0f2942";
    const sCol = showBeam ? "#1976d2" : "#0f2942";
    svg += '<path d="M ' + Bx + " " + By + " A " + L + " " + L + " 0 0 1 " + Px.toFixed(1) + " " + Py.toFixed(1) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + Px.toFixed(1) + " " + Py.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + Cx + " " + Cy + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<line x1="' + Bx + '" y1="' + By + '" x2="' + Cx + '" y2="' + Cy + '" stroke="' + sCol + '" stroke-width="3.8" />';

    svg += '<circle cx="' + Px.toFixed(1) + '" cy="' + Py.toFixed(1) + '" r="4" fill="#dc2626" />';
    svg += '<text x="' + (Ax - 14) + '" y="' + (Ay + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (Bx - 14) + '" y="' + (By + 6) + '" font-size="13" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (Cx + 10) + '" y="' + (Cy + 6) + '" font-size="13" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (Dx + 10) + '" y="' + (Dy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + Px.toFixed(1) + '" y="' + (Py - 8).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">P</text>';
    svg += '<text x="' + Px.toFixed(1) + '" y="' + (By + 22) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="' + (showBeam ? "#1d4ed8" : "#475569") + '">1辺 ＝ ' + a + " cm</text>";
    svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="' + (showBeam ? "#dc2626" : "#475569") + '">' +
      (showBeam ? "赤（60°弧×2 ＝ 120°）＋ 青（直線 " + a + "cm）" : "角B・角Cを中心とする2つの90°おうぎ形") + "</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 2：正方形の真ん中「クッション型PQRS」（正三角形2つ→30°×4＝120°）
     ---------------------------------------------------------------------- */
  function renderCushionSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showBeam = Boolean(exp.beamCushion) || rev >= 2;
    const a = params.a;

    const x0 = 92, y0 = 40, L = 176;
    const h = (L * Math.sqrt(3)) / 2;
    const A = { x: x0, y: y0 };
    const B = { x: x0, y: y0 + L };
    const C = { x: x0 + L, y: y0 + L };
    const D = { x: x0 + L, y: y0 };

    const P = { x: x0 + L / 2, y: y0 + L - h };
    const Q = { x: x0 + h, y: y0 + L / 2 };
    const R = { x: x0 + L / 2, y: y0 + h };
    const S = { x: x0 + L - h, y: y0 + L / 2 };

    let svg = '<svg class="geo-svg" viewBox="0 0 360 248" role="img" aria-label="正方形の真ん中のクッション型">';
    svg += '<rect x="1" y="1" width="358" height="246" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + L + '" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" />';
    svg += '<path d="M ' + A.x + " " + A.y + " A " + L + " " + L + " 0 0 1 " + C.x + " " + C.y + '" fill="none" stroke="#cbd5e1" stroke-width="1.3" />';
    svg += '<path d="M ' + D.x + " " + D.y + " A " + L + " " + L + " 0 0 0 " + B.x + " " + B.y + '" fill="none" stroke="#cbd5e1" stroke-width="1.3" />';
    svg += '<path d="M ' + D.x + " " + D.y + " A " + L + " " + L + " 0 0 1 " + B.x + " " + B.y + '" fill="none" stroke="#cbd5e1" stroke-width="1.3" />';
    svg += '<path d="M ' + A.x + " " + A.y + " A " + L + " " + L + " 0 0 0 " + C.x + " " + C.y + '" fill="none" stroke="#cbd5e1" stroke-width="1.3" />';

    const cushPath =
      "M " + P.x.toFixed(1) + " " + P.y.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + Q.x.toFixed(1) + " " + Q.y.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + R.x.toFixed(1) + " " + R.y.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + S.x.toFixed(1) + " " + S.y.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + P.x.toFixed(1) + " " + P.y.toFixed(1) + " Z";
    svg += '<path d="' + cushPath + '" fill="#cbd5e1" fill-opacity="0.58" stroke="#0f2942" stroke-width="2.4" />';

    if (showBeam) {
      svg += '<path d="M ' + B.x + " " + B.y + " L " + P.x.toFixed(1) + " " + P.y.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + Q.x.toFixed(1) + " " + Q.y.toFixed(1) + ' Z" fill="#fdba74" fill-opacity="0.45" stroke="#ea580c" stroke-width="2" />';
      svg += '<line x1="' + C.x + '" y1="' + C.y + '" x2="' + P.x.toFixed(1) + '" y2="' + P.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + Q.x.toFixed(1) + '" y2="' + Q.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<path d="M ' + P.x.toFixed(1) + " " + P.y.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + Q.x.toFixed(1) + " " + Q.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="4" />';
      svg += '<text x="' + (B.x + 14) + '" y="' + (B.y - 48) + '" font-size="11" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="' + (B.x + 42) + '" y="' + (B.y - 34) + '" font-size="12" font-weight="bold" fill="#dc2626">30°</text>';
      svg += '<text x="' + (B.x + 54) + '" y="' + (B.y - 8) + '" font-size="11" font-weight="bold" fill="#1d4ed8">30°</text>';
    }

    if (rev >= 3) {
      svg += '<path d="' + cushPath + '" fill="none" stroke="#dc2626" stroke-width="3.4" />';
    }

    svg += '<text x="' + (A.x - 14) + '" y="' + (A.y + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (B.x - 14) + '" y="' + (B.y + 6) + '" font-size="13" font-weight="bold" fill="#dc2626">B</text>';
    svg += '<text x="' + (C.x + 10) + '" y="' + (C.y + 6) + '" font-size="13" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (D.x + 10) + '" y="' + (D.y + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + P.x.toFixed(1) + '" y="' + (P.y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">P</text>';
    svg += '<text x="' + (Q.x + 10).toFixed(1) + '" y="' + (Q.y + 4).toFixed(1) + '" font-size="12" font-weight="bold" fill="#0f2942">Q</text>';
    svg += '<text x="180" y="' + (B.y + 22) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#475569">1辺 ＝ ' + a + " cm</text>";
    svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="' + (showBeam ? "#dc2626" : "#475569") + '">' +
      (showBeam ? "1本の弧 ＝ 中心角 30°（90°−30°−30°）！ 4本で 120°" : "4つの90°おうぎ形で囲まれた真ん中のかげ") + "</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 3：正三角形の花びら「ルーローの三角形」（60°×3＝180°）
     ---------------------------------------------------------------------- */
  function renderReuleauxSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const merged = Boolean(exp.mergeReuleaux) || rev >= 2;
    const a = params.a;

    const L = 120;
    const h = (L * Math.sqrt(3)) / 2;
    const cx = 104, yBot = 168;
    const A = { x: cx, y: yBot - h };
    const B = { x: cx - L / 2, y: yBot };
    const C = { x: cx + L / 2, y: yBot };

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="ルーローの三角形の周りの長さ">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    const rPath =
      "M " + A.x.toFixed(1) + " " + A.y.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + C.x.toFixed(1) + " " + C.y.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + B.x.toFixed(1) + " " + B.y.toFixed(1) +
      " A " + L + " " + L + " 0 0 1 " + A.x.toFixed(1) + " " + A.y.toFixed(1) + " Z";
    svg += '<path d="' + rPath + '" fill="#cbd5e1" fill-opacity="0.45" stroke="none" />';
    svg += '<polygon points="' + A.x.toFixed(1) + "," + A.y.toFixed(1) + " " + B.x.toFixed(1) + "," + B.y.toFixed(1) + " " + C.x.toFixed(1) + "," + C.y.toFixed(1) + '" fill="#ffffff" fill-opacity="0.6" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3" />';

    const col1 = merged ? "#dc2626" : "#0f2942";
    const col2 = merged ? "#ea580c" : "#0f2942";
    const col3 = merged ? "#1976d2" : "#0f2942";
    svg += '<path d="M ' + A.x.toFixed(1) + " " + A.y.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + C.x.toFixed(1) + " " + C.y.toFixed(1) + '" fill="none" stroke="' + col1 + '" stroke-width="3.6" />';
    svg += '<path d="M ' + C.x.toFixed(1) + " " + C.y.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + B.x.toFixed(1) + " " + B.y.toFixed(1) + '" fill="none" stroke="' + col2 + '" stroke-width="3.6" />';
    svg += '<path d="M ' + B.x.toFixed(1) + " " + B.y.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + A.x.toFixed(1) + " " + A.y.toFixed(1) + '" fill="none" stroke="' + col3 + '" stroke-width="3.6" />';

    svg += '<text x="' + A.x.toFixed(1) + '" y="' + (A.y + 24).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">60°</text>';
    svg += '<text x="' + (B.x + 20).toFixed(1) + '" y="' + (B.y - 6) + '" font-size="11" font-weight="bold" fill="#475569">60°</text>';
    svg += '<text x="' + (C.x - 32).toFixed(1) + '" y="' + (C.y - 6) + '" font-size="11" font-weight="bold" fill="#475569">60°</text>';
    svg += '<text x="' + cx + '" y="' + (yBot + 36) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">正三角形 1辺 ＝ ' + a + " cm</text>";

    svg += '<rect x="196" y="28" width="150" height="164" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (merged) {
      const mcx = 271, mcy = 132, mR = 52;
      const deg = Math.PI / 180;
      const p1 = { x: mcx - mR, y: mcy };
      const p2 = { x: mcx + mR * Math.cos(-120 * deg), y: mcy + mR * Math.sin(-120 * deg) };
      const p3 = { x: mcx + mR * Math.cos(-60 * deg), y: mcy + mR * Math.sin(-60 * deg) };
      const p4 = { x: mcx + mR, y: mcy };
      svg += '<path d="M ' + p1.x + " " + p1.y + " A " + mR + " " + mR + " 0 0 1 " + p2.x.toFixed(1) + " " + p2.y.toFixed(1) + '" fill="none" stroke="#1976d2" stroke-width="3.6" />';
      svg += '<path d="M ' + p2.x.toFixed(1) + " " + p2.y.toFixed(1) + " A " + mR + " " + mR + " 0 0 1 " + p3.x.toFixed(1) + " " + p3.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3.6" />';
      svg += '<path d="M ' + p3.x.toFixed(1) + " " + p3.y.toFixed(1) + " A " + mR + " " + mR + " 0 0 1 " + p4.x + " " + p4.y + '" fill="none" stroke="#ea580c" stroke-width="3.6" />';
      svg += '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p4.x + '" y2="' + p4.y + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<line x1="' + mcx + '" y1="' + mcy + '" x2="' + p2.x.toFixed(1) + '" y2="' + p2.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2" />';
      svg += '<line x1="' + mcx + '" y1="' + mcy + '" x2="' + p3.x.toFixed(1) + '" y2="' + p3.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2" />';
      svg += '<text x="' + mcx + '" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">60° × 3 ＝ 180°！</text>';
      svg += '<text x="' + mcx + '" y="152" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">半径 ' + a + " cm の半円！</text>";
      svg += '<text x="' + mcx + '" y="172" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">（直径 ' + (2 * a) + "cm ÷ 2）</text>";
    } else {
      svg += '<text x="271" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">60°のカーブが</text>';
      svg += '<text x="271" y="102" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">3本つながっているよ</text>';
      svg += '<text x="271" y="138" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">合体させてみよう！</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 4：3つの円の重なり「正三角形と花びら」（60°×6＝360°＝円1個分）
     ---------------------------------------------------------------------- */
  function renderCircles3Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showBeam = Boolean(exp.beamCircles3) || rev >= 2;
    const r = params.r;

    const cx = 112, cy = 116, R = 48;
    const radC = R / Math.sqrt(3);
    const O1 = { x: cx, y: cy - radC };
    const O2 = { x: cx - R / 2, y: cy + radC / 2 };
    const O3 = { x: cx + R / 2, y: cy + radC / 2 };
    const P12 = { x: O1.x + O2.x - O3.x, y: O1.y + O2.y - O3.y };
    const P13 = { x: O1.x + O3.x - O2.x, y: O1.y + O3.y - O2.y };
    const P23 = { x: O2.x + O3.x - O1.x, y: O2.y + O3.y - O1.y };
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    const flowerPath =
      "M " + P12.x.toFixed(1) + " " + P12.y.toFixed(1) +
      " A " + R + " " + R + " 0 0 1 " + O1.x.toFixed(1) + " " + O1.y.toFixed(1) +
      " A " + R + " " + R + " 0 0 1 " + P13.x.toFixed(1) + " " + P13.y.toFixed(1) +
      " A " + R + " " + R + " 0 0 1 " + O3.x.toFixed(1) + " " + O3.y.toFixed(1) +
      " A " + R + " " + R + " 0 0 1 " + P23.x.toFixed(1) + " " + P23.y.toFixed(1) +
      " A " + R + " " + R + " 0 0 1 " + O2.x.toFixed(1) + " " + O2.y.toFixed(1) +
      " A " + R + " " + R + " 0 0 1 " + P12.x.toFixed(1) + " " + P12.y.toFixed(1) + " Z";

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="3つの円の重なり花びら">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    [O1, O2, O3].forEach(function (o) {
      svg += '<circle cx="' + o.x.toFixed(1) + '" cy="' + o.y.toFixed(1) + '" r="' + R + '" fill="none" stroke="#94a3b8" stroke-width="1.4" />';
    });

    svg += '<path d="' + flowerPath + '" fill="#fef08a" fill-opacity="0.62" stroke="' + (showBeam ? "#dc2626" : "#0f2942") + '" stroke-width="' + (showBeam ? "3.2" : "2.4") + '" />';

    if (showBeam) {
      svg += '<polygon points="' + [O1, O2, O3].map(pt).join(" ") + '" fill="none" stroke="#1976d2" stroke-width="1.8" stroke-dasharray="4 2" />';
      svg += '<polygon points="' + [O1, O2, P12].map(pt).join(" ") + '" fill="#93c5fd" fill-opacity="0.4" stroke="#1976d2" stroke-width="2" />';
      svg += '<text x="' + ((O1.x + O2.x + P12.x) / 3).toFixed(1) + '" y="' + ((O1.y + O2.y + P12.y) / 3 + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">60°</text>';
    }

    [O1, O2, O3].forEach(function (o) {
      svg += '<circle cx="' + o.x.toFixed(1) + '" cy="' + o.y.toFixed(1) + '" r="3.8" fill="#0f2942" />';
    });

    svg += '<text x="112" y="210" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">半径 ' + r + " cm の円が3つ</text>";

    svg += '<rect x="206" y="26" width="142" height="170" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (showBeam) {
      svg += '<text x="277" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">正三角形が出現！</text>';
      svg += '<text x="277" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">1本の弧 ＝ 60°</text>';
      svg += '<circle cx="277" cy="118" r="30" fill="#fef2f2" stroke="#dc2626" stroke-width="3.2" />';
      for (let i = 0; i < 6; i++) {
        const a = (-90 + i * 60) * Math.PI / 180;
        svg += '<line x1="277" y1="118" x2="' + (277 + 30 * Math.cos(a)).toFixed(1) + '" y2="' + (118 + 30 * Math.sin(a)).toFixed(1) + '" stroke="#f87171" stroke-width="1.2" stroke-dasharray="3 2" />';
      }
      svg += '<text x="277" y="166" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">60°×6本 ＝ 360°</text>';
      svg += '<text x="277" y="184" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">（円ちょうど1個分！）</text>';
    } else {
      svg += '<text x="277" y="80" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">花びらの外周は</text>';
      svg += '<text x="277" y="102" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">同じ弧が 6 本！</text>';
      svg += '<text x="277" y="138" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">中心ビームを引いて</text>';
      svg += '<text x="277" y="158" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">角度を見つけよう！</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 5：正方形と「4枚の花びら（四つ葉）」（半円×4＝円2個分）
     ---------------------------------------------------------------------- */
  function renderClover4Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const split = Boolean(exp.splitClover4) || rev >= 2;
    const a = params.a;

    const x0 = 34, y0 = 44, L = 140, r = L / 2;
    const cx = x0 + r, cy = y0 + r;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="正方形と4枚の花びら">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + L + '" fill="#ffffff" stroke="#0f2942" stroke-width="1.8" />';

    const petals = [
      "M " + x0 + " " + y0 + " A " + r + " " + r + " 0 0 1 " + cx + " " + cy + " A " + r + " " + r + " 0 0 1 " + x0 + " " + y0 + " Z",
      "M " + (x0 + L) + " " + y0 + " A " + r + " " + r + " 0 0 1 " + cx + " " + cy + " A " + r + " " + r + " 0 0 1 " + (x0 + L) + " " + y0 + " Z",
      "M " + (x0 + L) + " " + (y0 + L) + " A " + r + " " + r + " 0 0 1 " + cx + " " + cy + " A " + r + " " + r + " 0 0 1 " + (x0 + L) + " " + (y0 + L) + " Z",
      "M " + x0 + " " + (y0 + L) + " A " + r + " " + r + " 0 0 1 " + cx + " " + cy + " A " + r + " " + r + " 0 0 1 " + x0 + " " + (y0 + L) + " Z"
    ];
    petals.forEach(function (dStr) {
      svg += '<path d="' + dStr + '" fill="#fed7aa" fill-opacity="0.72" stroke="none" />';
    });

    const cTop = split ? "#dc2626" : "#0f2942";
    const cBot = split ? "#dc2626" : "#0f2942";
    const cLeft = split ? "#1976d2" : "#0f2942";
    const cRight = split ? "#1976d2" : "#0f2942";

    svg += '<path d="M ' + x0 + " " + y0 + " A " + r + " " + r + " 0 0 0 " + (x0 + L) + " " + y0 + '" fill="none" stroke="' + cTop + '" stroke-width="3.2" />';
    svg += '<path d="M ' + x0 + " " + (y0 + L) + " A " + r + " " + r + " 0 0 1 " + (x0 + L) + " " + (y0 + L) + '" fill="none" stroke="' + cBot + '" stroke-width="3.2" />';
    svg += '<path d="M ' + x0 + " " + y0 + " A " + r + " " + r + " 0 0 1 " + x0 + " " + (y0 + L) + '" fill="none" stroke="' + cLeft + '" stroke-width="3.2" />';
    svg += '<path d="M ' + (x0 + L) + " " + y0 + " A " + r + " " + r + " 0 0 0 " + (x0 + L) + " " + (y0 + L) + '" fill="none" stroke="' + cRight + '" stroke-width="3.2" />';

    svg += '<text x="' + cx + '" y="' + (y0 + L + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">1辺（＝直径）' + a + " cm</text>";

    svg += '<rect x="196" y="28" width="150" height="164" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (split) {
      svg += '<text x="271" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">4つの半円を合体！</text>';
      svg += '<circle cx="240" cy="100" r="24" fill="#fef2f2" stroke="#dc2626" stroke-width="3" />';
      svg += '<circle cx="302" cy="100" r="24" fill="#eff6ff" stroke="#1976d2" stroke-width="3" />';
      svg += '<text x="240" y="104" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">赤2本</text>';
      svg += '<text x="302" y="104" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">青2本</text>';
      svg += '<text x="271" y="148" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">直径 ' + a + "cm の円 2個分！</text>";
      svg += '<text x="271" y="170" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">（' + a + " × 2 × 3.14）</text>";
    } else {
      svg += '<text x="271" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">4枚の花びらの</text>';
      svg += '<text x="271" y="98" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">周りの線をたどると…</text>';
      svg += '<text x="271" y="136" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">半円に色分けして</text>';
      svg += '<text x="271" y="156" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">確かめてみよう！</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 6：正多角形の頂点に並ぶ「外側の円の花びら」（半円n個＋外角360°）
     ---------------------------------------------------------------------- */
  function renderPolyOuterSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showSplit = Boolean(exp.splitOuter) || rev >= 2;
    const n = params.n;
    const a = params.a;
    const rVal = a / 2;

    const cx = 108, cy = 116;
    const sinP = Math.sin(Math.PI / n);
    const Rpoly = 78 / (1 + sinP);
    const rCirc = Rpoly * sinP;
    const deg = Math.PI / 180;

    const V = [];
    for (let i = 0; i < n; i++) {
      const ang = (-90 + (360 / n) * i) * deg;
      V.push({ x: cx + Rpoly * Math.cos(ang), y: cy + Rpoly * Math.sin(ang) });
    }
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 228" role="img" aria-label="正多角形の外側の円の花びら">';
    svg += '<rect x="1" y="1" width="358" height="226" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    for (let i = 0; i < n; i++) {
      svg += '<circle cx="' + V[i].x.toFixed(1) + '" cy="' + V[i].y.toFixed(1) + '" r="' + rCirc.toFixed(1) + '" fill="#fef08a" fill-opacity="0.72" stroke="#cbd5e1" stroke-width="1.2" />';
    }
    svg += '<polygon points="' + V.map(pt).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="1.8" />';

    for (let i = 0; i < n; i++) {
      const p = V[i];
      const prev = V[(i + n - 1) % n];
      const next = V[(i + 1) % n];
      const mPrev = { x: (p.x + prev.x) / 2, y: (p.y + prev.y) / 2 };
      const mNext = { x: (p.x + next.x) / 2, y: (p.y + next.y) / 2 };
      if (showSplit) {
        const mExt = { x: 2 * p.x - mPrev.x, y: 2 * p.y - mPrev.y };
        svg += '<path d="M ' + mPrev.x.toFixed(1) + " " + mPrev.y.toFixed(1) + " A " + rCirc.toFixed(1) + " " + rCirc.toFixed(1) + " 0 0 1 " + mExt.x.toFixed(1) + " " + mExt.y.toFixed(1) + '" fill="none" stroke="#1976d2" stroke-width="3.2" />';
        svg += '<path d="M ' + mExt.x.toFixed(1) + " " + mExt.y.toFixed(1) + " A " + rCirc.toFixed(1) + " " + rCirc.toFixed(1) + " 0 0 1 " + mNext.x.toFixed(1) + " " + mNext.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3.6" />';
        svg += '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + mExt.x.toFixed(1) + '" y2="' + mExt.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2" />';
      } else {
        svg += '<path d="M ' + mPrev.x.toFixed(1) + " " + mPrev.y.toFixed(1) + " A " + rCirc.toFixed(1) + " " + rCirc.toFixed(1) + " 0 1 1 " + mNext.x.toFixed(1) + " " + mNext.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3" />';
      }
    }

    svg += '<text x="108" y="212" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">正' + n + "角形（1辺 " + a + "cm・半径 " + fmt(rVal) + "cm）</text>";

    svg += '<rect x="200" y="24" width="148" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (showSplit) {
      const halfToCircles = n / 2;
      const totalCircles = (n + 2) / 2;
      svg += '<text x="274" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">1つの頂点の外側 ＝</text>';
      svg += '<text x="274" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青（半円180°）</text>';
      svg += '<text x="274" y="90" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">＋ 赤（外角）！</text>';
      svg += '<line x1="212" y1="104" x2="336" y2="104" stroke="#e2e8f0" stroke-width="1.5" />';
      svg += '<text x="274" y="126" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">青：半円 ' + n + "個 ＝ " + fmt(halfToCircles) + "個分</text>";
      svg += '<text x="274" y="148" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">赤：外角和360° ＝ 1個分</text>';
      svg += '<text x="274" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f2942">合計 ＝ 円 ' + fmt(totalCircles) + " 個分！</text>";
    } else {
      svg += '<text x="274" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">外側の赤いカーブ</text>';
      svg += '<text x="274" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">ぜんぶで何個分の円？</text>';
      svg += '<text x="274" y="132" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">1つずつ角度を出さず</text>';
      svg += '<text x="274" y="152" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">半円と外角に分けよう！</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 7：ひもの巻き取り「うずまき曲線」（正方形90°×4 ／ 正三角形120°×3）
     ---------------------------------------------------------------------- */
  function renderSpiralSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const colored = Boolean(exp.colorSpiral) || rev >= 2;
    const sides = params.sides;
    const a = params.a;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 232" role="img" aria-label="うずまき曲線の長さ">';
    svg += '<rect x="1" y="1" width="358" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    const cols = colored ? ["#dc2626", "#ea580c", "#1976d2", "#15803d"] : ["#0f2942", "#0f2942", "#0f2942", "#0f2942"];

    if (sides === 4) {
      const u = 24, cx = 96, cy = 124;
      const C1 = [cx, cy], C2 = [cx + u, cy], C3 = [cx + u, cy + u], C4 = [cx, cy + u];
      const P0 = [cx, cy - 4 * u];
      const P1 = [cx + 4 * u, cy];
      const P2 = [cx + u, cy + 3 * u];
      const P3 = [cx - u, cy + u];

      svg += '<rect x="' + cx + '" y="' + cy + '" width="' + u + '" height="' + u + '" fill="#e2e8f0" stroke="#0f2942" stroke-width="2" />';
      svg += '<line x1="' + C1[0] + '" y1="' + C1[1] + '" x2="' + P0[0] + '" y2="' + P0[1] + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<line x1="' + C2[0] + '" y1="' + C2[1] + '" x2="' + P1[0] + '" y2="' + P1[1] + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<line x1="' + C3[0] + '" y1="' + C3[1] + '" x2="' + P2[0] + '" y2="' + P2[1] + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<line x1="' + C4[0] + '" y1="' + C4[1] + '" x2="' + P3[0] + '" y2="' + P3[1] + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';

      svg += '<path d="M ' + P0[0] + " " + P0[1] + " A " + (4 * u) + " " + (4 * u) + " 0 0 1 " + P1[0] + " " + P1[1] + '" fill="none" stroke="' + cols[0] + '" stroke-width="3.6" />';
      svg += '<path d="M ' + P1[0] + " " + P1[1] + " A " + (3 * u) + " " + (3 * u) + " 0 0 1 " + P2[0] + " " + P2[1] + '" fill="none" stroke="' + cols[1] + '" stroke-width="3.6" />';
      svg += '<path d="M ' + P2[0] + " " + P2[1] + " A " + (2 * u) + " " + (2 * u) + " 0 0 1 " + P3[0] + " " + P3[1] + '" fill="none" stroke="' + cols[2] + '" stroke-width="3.6" />';
      svg += '<path d="M ' + P3[0] + " " + P3[1] + " A " + u + " " + u + " 0 0 1 " + C1[0] + " " + C1[1] + '" fill="none" stroke="' + cols[3] + '" stroke-width="3.6" />';

      svg += '<circle cx="' + P0[0] + '" cy="' + P0[1] + '" r="4.5" fill="#dc2626" />';
      svg += '<text x="' + (P0[0] - 14) + '" y="' + (P0[1] + 4) + '" font-size="13" font-weight="bold" fill="#dc2626">P</text>';
      svg += '<text x="132" y="216" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">正方形1辺 ' + a + "cm・ひも " + (4 * a) + "cm</text>";

      svg += '<rect x="208" y="24" width="140" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
      if (colored) {
        svg += '<text x="278" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">すべて 90°（÷4）！</text>';
        svg += '<text x="278" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">① 半径 ' + (4 * a) + " cm</text>";
        svg += '<text x="278" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#ea580c">② 半径 ' + (3 * a) + " cm</text>";
        svg += '<text x="278" y="118" text-anchor="middle" font-size="12" font-weight="bold" fill="#1976d2">③ 半径 ' + (2 * a) + " cm</text>";
        svg += '<text x="278" y="140" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">④ 半径 ' + a + " cm</text>";
        svg += '<line x1="220" y1="152" x2="336" y2="152" stroke="#e2e8f0" stroke-width="1.5" />';
        svg += '<text x="278" y="174" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">半径の合計 ＝ ' + (10 * a) + " cm</text>";
      } else {
        svg += '<text x="278" y="80" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">角にひっかかって</text>';
        svg += '<text x="278" y="102" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">1辺ずつ短くなる！</text>';
        svg += '<text x="278" y="138" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">4本の弧を色分けして</text>';
        svg += '<text x="278" y="158" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">半径を並べよう！</text>';
      }
    } else {
      const u = 28, cx = 106, cy = 114, deg = Math.PI / 180;
      const C1 = [cx, cy];
      const C2 = [cx + u / 2, cy + (u * Math.sqrt(3)) / 2];
      const C3 = [cx - u / 2, cy + (u * Math.sqrt(3)) / 2];
      const P0 = [C1[0] + 3 * u * Math.cos(-60 * deg), C1[1] + 3 * u * Math.sin(-60 * deg)];
      const P1 = [C1[0] + 3 * u * Math.cos(60 * deg), C1[1] + 3 * u * Math.sin(60 * deg)];
      const P2 = [C2[0] - 2 * u, C2[1]];

      svg += '<polygon points="' + C1[0] + "," + C1[1] + " " + C2[0].toFixed(1) + "," + C2[1].toFixed(1) + " " + C3[0].toFixed(1) + "," + C3[1].toFixed(1) + '" fill="#e2e8f0" stroke="#0f2942" stroke-width="2" />';
      svg += '<line x1="' + C1[0] + '" y1="' + C1[1] + '" x2="' + P0[0].toFixed(1) + '" y2="' + P0[1].toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<line x1="' + C2[0].toFixed(1) + '" y1="' + C2[1].toFixed(1) + '" x2="' + P1[0].toFixed(1) + '" y2="' + P1[1].toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
      svg += '<line x1="' + C3[0].toFixed(1) + '" y1="' + C3[1].toFixed(1) + '" x2="' + P2[0].toFixed(1) + '" y2="' + P2[1].toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';

      svg += '<path d="M ' + P0[0].toFixed(1) + " " + P0[1].toFixed(1) + " A " + (3 * u) + " " + (3 * u) + " 0 0 1 " + P1[0].toFixed(1) + " " + P1[1].toFixed(1) + '" fill="none" stroke="' + cols[0] + '" stroke-width="3.6" />';
      svg += '<path d="M ' + P1[0].toFixed(1) + " " + P1[1].toFixed(1) + " A " + (2 * u) + " " + (2 * u) + " 0 0 1 " + P2[0].toFixed(1) + " " + P2[1].toFixed(1) + '" fill="none" stroke="' + cols[1] + '" stroke-width="3.6" />';
      svg += '<path d="M ' + P2[0].toFixed(1) + " " + P2[1].toFixed(1) + " A " + u + " " + u + " 0 0 1 " + C1[0] + " " + C1[1] + '" fill="none" stroke="' + cols[2] + '" stroke-width="3.6" />';

      svg += '<circle cx="' + P0[0].toFixed(1) + '" cy="' + P0[1].toFixed(1) + '" r="4.5" fill="#dc2626" />';
      svg += '<text x="' + (P0[0] + 12).toFixed(1) + '" y="' + (P0[1] + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#dc2626">P</text>';
      svg += '<text x="116" y="216" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">正三角形1辺 ' + a + "cm・ひも " + (3 * a) + "cm</text>";

      svg += '<rect x="208" y="24" width="140" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
      if (colored) {
        svg += '<text x="278" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">すべて 120°（÷3）！</text>';
        svg += '<text x="278" y="80" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">① 半径 ' + (3 * a) + " cm</text>";
        svg += '<text x="278" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="#ea580c">② 半径 ' + (2 * a) + " cm</text>";
        svg += '<text x="278" y="132" text-anchor="middle" font-size="12" font-weight="bold" fill="#1976d2">③ 半径 ' + a + " cm</text>";
        svg += '<line x1="220" y1="150" x2="336" y2="150" stroke="#e2e8f0" stroke-width="1.5" />';
        svg += '<text x="278" y="174" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">半径の合計 ＝ ' + (6 * a) + " cm</text>";
      } else {
        svg += '<text x="278" y="80" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">外角 120° ずつ</text>';
        svg += '<text x="278" y="102" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">3本の弧がつながる！</text>';
        svg += '<text x="278" y="138" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">色分けして半径を</text>';
        svg += '<text x="278" y="158" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">確認しよう！</text>';
      }
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     第4章 全7ステージ定義
     ---------------------------------------------------------------------- */
  const CH4_STAGES = [
    {
      id: "stage_ch4_onigiri",
      chapter: "ch4",
      num: 1,
      title: "正方形と2つの90°弧「おにぎり型」（60°×2＋底辺）",
      weaponTag: "Lab 4 ＋ Lab 9",
      briefing: {
        feature: "正方形の2つの角B・Cを中心とする90°のおうぎ形が交わって、下におにぎり型ができています。交点Pへ「中心ビーム」を引くと正三角形が隠れているのが見えてきます。",
        labIds: ["lab_center_beam", "lab_perimeter_sort"],
        roadmap: [
          "交点Pへ中心B・Cから「中心ビーム」を引き、△PBCが正三角形（60°）であることを発見する",
          "2本の赤いカーブ（60°＋60°＝120°）を合体して、1回だけ ×3.14 で計算する",
          "最後に下の青い直線BC（正方形の1辺）を足し忘れずに合計する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 6 : pickDifferent([6, 9, 12, 15, 18], prevParam);
        const prePi = (2 * a) / 3;
        const curve = Math.round(prePi * 3.14 * 100) / 100;
        const ans = Math.round((curve + a) * 100) / 100;

        return {
          stageId: "stage_ch4_onigiri",
          paramKey: a,
          params: { a: a },
          problemText: "1辺の長さが " + a + " cm の正方形ABCDの内側に、B・Cを中心とする2つの90°おうぎ形をかきました。2つの弧の交点をPとするとき、かげをつけたおにぎり型PBCの周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "おにぎり型PBCの周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_center_beam",
              revealDuring: 1,
              experiment: {
                key: "beamOnigiri",
                buttonLabel: "B・Cから交点Pへ「中心ビーム」を引く！",
                doneLabel: "PB＝PC＝BC の正三角形（60°）が出現！（確認済）",
                note: "PBもPCも半径（" + a + "cm）で、底辺BCも " + a + "cm！3辺すべて同じだから正三角形（60°）になるよ！"
              },
              kicker: "ステップ 1 / 4 ｜ 中心ビームで2本の弧の角度を見つける",
              prompt: "「B・Cから交点Pへ中心ビームを引く！」を押してみよう。弧PBと弧PCはどちらも中心角60°！2本を合体すると中心角は全部で何度？",
              subGuide: "「60° ＋ 60°」で円1周（360°）の何分の1になるか考えよう。",
              choices: [
                { label: "90°（円1周の 4分の1）", ok: false },
                { label: "120°（円1周の 3分の1）", ok: true },
                { label: "180°（円1周の 半分）", ok: false }
              ],
              wrongHint: "60°＋60°＝120°。360 ÷ 120 ＝ 3 なので、ちょうど円1周の「3分の1」だよ。",
              logText: "① 中心ビームで正三角形発見！2本の赤い弧 ＝ 60°＋60° ＝ 120°（円の3分の1）"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 赤いカーブの「×3.14の前」を出す",
              prompt: "半径 " + a + " cm（直径 " + (2 * a) + " cm）の円の「3分の1」！まず ×3.14 の前の数（" + (2 * a) + " ÷ 3）はいくつ？",
              subGuide: "手元の紙で「直径 " + (2 * a) + " ÷ 3」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: "直径は半径の2倍で " + (2 * a) + " cm。それを 3 で割ろう。",
              logText: "② 赤いカーブ2本 ＝ 直径 " + (2 * a) + " ÷ 3 × 3.14 ＝ " + prePi + " × 3.14"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 赤いカーブ2本の長さを筆算する",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、赤いカーブ2本の合計を求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: curve,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 赤いカーブ合計 ＝ " + prePi + " × 3.14 ＝ " + fmt(curve) + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：下の青い直線BCを足し忘れずに！",
              prompt: "赤いカーブ（" + fmt(curve) + " cm）に、下の青い直線BC（" + a + " cm）をたすと、おにぎり型の周りの長さは何 cm？",
              subGuide: "「" + fmt(curve) + " ＋ " + a + "」を計算しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: fmt(curve) + " ＋ " + a + " を計算しよう。",
              logText: "④ 周りの長さ ＝ " + fmt(curve) + " ＋ " + a + " ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「中心ビーム」と Lab 9「直線と曲線の仕分け」！B・Cから交点Pへ線を引いてみよう。",
            "ヒント2（正三角形）：PB＝PC＝BC＝" + a + "cm の正三角形ができるから、赤い弧2本は 60°＋60°＝120°（円の3分の1）！",
            "ヒント3（あらすじ）：赤い弧 ＝ " + (2 * a) + " ÷ 3 × 3.14 ＝ " + fmt(curve) + " cm。最後に下の直線BC（" + a + " cm）を足し忘れずに！"
          ],
          summarySteps: [
            "B・Cから交点Pへ中心ビームを引くと、PB＝PC＝BC＝" + a + " cm の正三角形（60°）ができる。",
            "2本の赤い弧を合体すると 60°＋60°＝120°（円1周の3分の1）。",
            "赤い弧の合計 ＝ 直径 " + (2 * a) + " ÷ 3 × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(curve) + " cm。",
            "下の直線BC（" + a + " cm）を足して、" + fmt(curve) + " ＋ " + a + " ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderOnigiriSvg
    },

    {
      id: "stage_ch4_cushion",
      chapter: "ch4",
      num: 2,
      title: "正方形の真ん中「クッション型」（30°×4＝120°）",
      weaponTag: "Lab 4 ＋ Lab 9",
      briefing: {
        feature: "正方形の4つの角を中心とする90°のおうぎ形がすべて重なった真ん中のクッション型（PQRS）です。1本の弧の中心角を「正三角形2つ（60°）」から引き算して30°と見抜くのが中学受験の王道です。",
        labIds: ["lab_center_beam", "lab_perimeter_sort"],
        roadmap: [
          "角BからP・Qへ「中心ビーム」を引き、正三角形（60°）を2つ見つける",
          "正方形の角B（90°）から両側の30°を引いて、弧PQの中心角が「30°」であることを発見する",
          "30°の弧が4本 ＝ 合計120°（円1周の3分の1）！最後に1回だけ ×3.14 で計算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 9 : pickDifferent([6, 9, 12, 15, 18], prevParam);
        const prePi = (2 * a) / 3;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch4_cushion",
          paramKey: a,
          params: { a: a },
          problemText: "1辺の長さが " + a + " cm の正方形ABCDの内側に、4つの頂点を中心とする90°おうぎ形をかきました。4つすべてが重なった真ん中のかげ（PQRS）の周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "真ん中のかげ（PQRS）の周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 1,
              experiment: {
                key: "beamCushion",
                buttonLabel: "角BからP・Qへ中心ビームを引く！",
                doneLabel: "90°が「30°・30°・30°」に3等分された！（確認済）",
                note: "△PBCが正三角形だから ∠PBC＝60° → 左上のすき間 ∠ABP＝30°！同じように右下のすき間 ∠QBC＝30°！だから真ん中の ∠PBQ も 30° になるよ！"
              },
              kicker: "ステップ 1 / 4 ｜ 弧PQ 1本分の中心角を発見！",
              prompt: "「角BからP・Qへ中心ビームを引く！」を押して確認しよう。正方形の角B（90°）から左右の30°を引くと、オレンジのおうぎ形の中心角（∠PBQ）は何度？",
              subGuide: "「90 − 30 − 30」を計算しよう。",
              answer: 30,
              unit: "°",
              wrongHint: "両側のすき間がどちらも 90−60＝30° だから、真ん中は 90−30−30＝30° だよ。",
              logText: "① 正三角形2つより、弧PQ 1本分の中心角 ＝ 90 − 30 − 30 ＝ 30°"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 4本の弧を合体しよう！",
              prompt: "クッション型は、いま見つけた 30° の弧がちょうど4本で囲まれているよ！4本ぜんぶ合わせた中心角は何度？",
              subGuide: "「30 × 4」を計算しよう。",
              answer: 120,
              unit: "°",
              wrongHint: "30° が 4本あるので、30 × 4 ＝ 120° だよ。",
              logText: "② 4本の弧の合計 ＝ 30° × 4 ＝ 120°（円1周の3分の1！）"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ ×3.14 の前の数を出そう",
              prompt: "半径 " + a + " cm（直径 " + (2 * a) + " cm）の円1周の「3分の1」！まず ×3.14 の前（" + (2 * a) + " ÷ 3）はいくつ？",
              subGuide: "手元の紙で「" + (2 * a) + " ÷ 3」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: "直径は " + a + " × 2 ＝ " + (2 * a) + " cm。それを 3 で割ろう。",
              logText: "③ 3.14の前 ＝ 直径 " + (2 * a) + " ÷ 3 ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、クッション型の周りの長さを求めよう！",
              subGuide: "今回は直線部分がないので、これがそのまま答えだよ。",
              answer: ans,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "④ 周りの長さ ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「中心ビーム」！角BからP・Qへ線を引くと、△PBCと△QABの2つの正三角形（60°）が見えるよ。",
            "ヒント2（30°発見）：角B（90°）の両側のすき間がどちらも 90−60＝30° だから、真ん中の弧PQも中心角 30°！",
            "ヒント3（あらすじ）：30°の弧×4本＝120°（円1周の3分の1）！ 直径 " + (2 * a) + " ÷ 3 × 3.14 ＝ " + prePi + " × 3.14 を計算しよう。"
          ],
          summarySteps: [
            "角BからP・Qへ中心ビームを引くと、△PBC・△QABが正三角形（60°）になる。",
            "よって角B（90°）の両側が30°ずつになり、真ん中の弧PQの中心角 ＝ 90 − 30 − 30 ＝ 30°。",
            "4本の弧を合体すると 30° × 4 ＝ 120°（円1周の3分の1）。",
            "周りの長さ ＝ 直径 " + (2 * a) + " ÷ 3 × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderCushionSvg
    },

    {
      id: "stage_ch4_reuleaux",
      chapter: "ch4",
      num: 3,
      title: "正三角形の花びら「ルーローの三角形」（60°×3）",
      weaponTag: "Lab 9 ＋ Lab 7",
      briefing: {
        feature: "正三角形の3つの頂点を中心にして、1辺の長さを半径とする3本のカーブをつないだ丸い三角形（ルーローの三角形）です。3本の弧を合体すると一瞬で半円になります。",
        labIds: ["lab_perimeter_sort", "lab_polygon_angle"],
        roadmap: [
          "正三角形の1つの角（60°）の弧が3本あることを確認する",
          "3本の弧を合体させると「60°×3＝180°（ぴったり半円！）」に変身することを確かめる",
          "「直径 ÷ 2 × 3.14 ＝ 1辺 × 3.14」で1回だけ筆算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 8 : pickDifferent([6, 8, 10, 12, 15], prevParam);
        const ans = Math.round(a * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch4_reuleaux",
          paramKey: a,
          params: { a: a },
          problemText: "1辺の長さが " + a + " cm の正三角形ABCの各頂点を中心として、半径 " + a + " cm の弧を3本かいて丸い三角形（ルーローの三角形）を作りました。この図形の周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "この丸い三角形の周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "mergeReuleaux",
                buttonLabel: "3本の60°カーブを合体させてみる！",
                doneLabel: "60°×3 ＝ 180°（ぴったり半円！）（確認済）",
                note: "赤・オレンジ・青の3本はどれも半径 " + a + " cm・中心角60°！つなげるとちょうど「半円（180°）」になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 3本の弧を合体しよう",
              prompt: "「3本の60°カーブを合体させてみる！」を押して確認しよう。60°の弧を3本合わせると、円1周（360°）のどれくらいになる？",
              subGuide: "60° × 3 ＝ 180° を考えよう。",
              choices: [
                { label: "3分の1（120°）", ok: false },
                { label: "半分・半円（180°）", ok: true },
                { label: "円ちょうど1個分（360°）", ok: false }
              ],
              wrongHint: "60 × 3 ＝ 180° は、円1周（360°）のちょうど半分（半円）だよ。",
              logText: "① 60°の弧×3本 ＝ 180°（半径 " + a + " cm の半円1個分！）"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ ×3.14 の前の数を確認",
              prompt: "半径 " + a + " cm（直径 " + (2 * a) + " cm）の半円の弧！直径 " + (2 * a) + " cm を2で割ると、×3.14 の前の数はいくつ？",
              subGuide: "直径 ÷ 2 は、もとの半径（1辺の長さ）に戻るよ！",
              answer: a,
              unit: "",
              wrongHint: (2 * a) + " ÷ 2 ＝ " + a + " だよ。",
              logText: "② 直径 " + (2 * a) + " ÷ 2 × 3.14 ＝ " + a + " × 3.14"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：1回だけ ×3.14 を計算しよう！",
              prompt: "手元の紙で「" + a + " × 3.14」を筆算して、周りの長さを求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: a + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 周りの長さ ＝ " + a + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 9「曲線の合体」！正三角形の1つの角は 60° だから、60°の弧が3本つながっているよ。",
            "ヒント2（合体）：60° × 3 ＝ 180°！つまり半径 " + a + " cm（直径 " + (2 * a) + " cm）の「半円1個分」の弧と同じ長さだよ。",
            "ヒント3（あらすじ）：半円の弧 ＝ 直径 " + (2 * a) + " ÷ 2 × 3.14 ＝ " + a + " × 3.14 を計算しよう！"
          ],
          summarySteps: [
            "3本のカーブはすべて半径 " + a + " cm・中心角 60° の弧。",
            "3本を合体すると 60° × 3 ＝ 180°（半径 " + a + " cm の半円1個分）。",
            "周りの長さ ＝ " + (2 * a) + " ÷ 2 × 3.14 ＝ " + a + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderReuleauxSvg
    },

    {
      id: "stage_ch4_circles3",
      chapter: "ch4",
      num: 4,
      title: "3つの円の重なり「正三角形と花びら」（60°×6）",
      weaponTag: "Lab 4 ＋ Lab 9",
      briefing: {
        feature: "同じ半径の3つの円が、互いの中心と円周が重なるように並んでいます。中心どうしと交点を「中心ビーム」で結ぶと、正三角形（60°）がいくつも現れます。",
        labIds: ["lab_center_beam", "lab_perimeter_sort"],
        roadmap: [
          "3つの円の中心と交点を「中心ビーム」で結び、すべて半径で等しい正三角形（60°）を発見する",
          "花びらの外周をなぞって「60°の弧が何本あるか（6本）」を数える",
          "60° × 6本 ＝ 360°（ちょうど円1個分！）にまとめて「直径 × 3.14」で一発計算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 3 : pickDifferent([3, 4, 5, 6, 8], prevParam);
        const d = 2 * r;
        const ans = Math.round(d * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch4_circles3",
          paramKey: r,
          params: { r: r },
          problemText: "半径 " + r + " cm の3つの円を、図のようにそれぞれの中心が他の2つの円の円周上に重なるように並べました。色のついた花びら部分の周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "色のついた部分の周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_center_beam",
              revealDuring: 1,
              experiment: {
                key: "beamCircles3",
                buttonLabel: "中心どうしと交点を「中心ビーム」で結ぶ！",
                doneLabel: "正三角形が出現 → 60°の弧が6本 ＝ 360°！（確認済）",
                note: "どの辺もすべて同じ半径 " + r + " cm だから正三角形（60°）になるよ！外周は同じ60°の弧が6本つづいているね！"
              },
              kicker: "ステップ 1 / 3 ｜ 中心ビームで6本の弧の合計角度を発見！",
              prompt: "「中心どうしと交点を中心ビームで結ぶ！」を押してみよう。1本 60° の赤い弧がちょうど6本あるよ！ぜんぶ合体すると何個分の円になる？",
              subGuide: "「60° × 6本」を計算してみよう。",
              choices: [
                { label: "半円（180°）", ok: false },
                { label: "ちょうど円 1個分（360°）", ok: true },
                { label: "円 2個分（720°）", ok: false }
              ],
              wrongHint: "60° × 6 ＝ 360° だから、ちょうど「円 1個分」になるよ！",
              logText: "① 中心ビームで正三角形発見！60°の弧 × 6本 ＝ 360°（円ちょうど1個分！）"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 円の「直径」を間違えずに確認！",
              prompt: "半径が " + r + " cm の円ちょうど1個分の円周を出すよ！円周の公式「直径 × 3.14」に使う「直径」は何 cm？",
              subGuide: "半径（" + r + " cm）を2倍して直径にしよう。",
              answer: d,
              unit: "cm",
              wrongHint: "直径 ＝ 半径 × 2 だから、" + r + " × 2 ＝ " + d + " cm だよ。",
              logText: "② 半径 " + r + " cm → 直径 ＝ " + r + " × 2 ＝ " + d + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：直径 × 3.14 を筆算しよう！",
              prompt: "手元の紙で「" + d + " × 3.14」を筆算して、花びらの周りの長さを求めよう！",
              subGuide: "見た目よりずっとシンプルな1回の筆算で解けるよ。",
              answer: ans,
              unit: "cm",
              wrongHint: d + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 周りの長さ ＝ " + d + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「円の中心ビーム」！中心どうしと交点を結ぶと、すべて半径 " + r + " cm の正三角形（60°）ができるよ。",
            "ヒント2（合体）：花びらの外周は、中心角 60° の弧がちょうど 6 本！ 60° × 6 ＝ 360° だから、半径 " + r + " cm の「円ちょうど1個分」と同じ！",
            "ヒント3（あらすじ）：直径は " + r + " × 2 ＝ " + d + " cm。円1個分の円周 ＝ " + d + " × 3.14 を計算しよう！"
          ],
          summarySteps: [
            "円の中心どうしと交点を結ぶと、すべての辺が半径 " + r + " cm の正三角形（60°）ができる。",
            "花びらの外周は中心角 60° の弧が 6 本分 → 60° × 6 ＝ 360°（円ちょうど1個分！）。",
            "直径は " + r + " × 2 ＝ " + d + " cm。よって周りの長さ ＝ " + d + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderCircles3Svg
    },

    {
      id: "stage_ch4_clover4",
      chapter: "ch4",
      num: 5,
      title: "正方形と「4枚の花びら（四つ葉）」（半円×4）",
      weaponTag: "Lab 9（曲線合体）",
      briefing: {
        feature: "正方形の4つの辺をそれぞれ直径とする半円を内側にかくと、4枚の花びら（四つ葉）ができます。花びら1枚ずつバラバラに追わず、「元の4つの半円」のまま見直すのが一番速い解き方です。",
        labIds: ["lab_perimeter_sort"],
        roadmap: [
          "4枚の花びらを囲んでいる線をたどると、実は「4つの半円の弧すべて」とピッタリ一致することに気づく",
          "半円4本を合体すると、ちょうど「円2個分（直径＝正方形の1辺）」になることを確かめる",
          "「直径 × 2 × 3.14」で1回だけ筆算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 6 : pickDifferent([4, 6, 8, 10, 12], prevParam);
        const prePi = a * 2;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch4_clover4",
          paramKey: a,
          params: { a: a },
          problemText: "1辺の長さが " + a + " cm の正方形の内側に、4つの辺をそれぞれ直径とする半円を4つかきました。重なってできた4枚の花びら（かげ）の周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "4枚の花びらの周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "splitClover4",
                buttonLabel: "4つの半円に色分けしてほどいてみる！",
                doneLabel: "半円4本 ＝ 直径 " + a + "cm の円ちょうど2個分！（確認済）",
                note: "赤の半円2本（上と下）で円1個分、青の半円2本（左と右）で円もう1個分！合わせてちょうど「円2個分」になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 4つの半円を合体しよう！",
              prompt: "「4つの半円に色分けしてほどいてみる！」を押して確認しよう。半円4本を合わせると、直径 " + a + " cm の円ちょうど何個分になる？",
              subGuide: "半円2個で円1個分だよ。",
              choices: [
                { label: "円 1個分", ok: false },
                { label: "円 2個分", ok: true },
                { label: "円 4個分", ok: false }
              ],
              wrongHint: "半円2本で円1個分だから、4本合わせると 4 ÷ 2 ＝ 円2個分だよ！",
              logText: "① 花びらの周り ＝ 直径 " + a + " cm の半円4本 ＝ 円ちょうど 2個分！"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ ×3.14 の前を先にまとめる",
              prompt: "直径 " + a + " cm の円が2個分！まず ×3.14 の前の数（" + a + " × 2）はいくつ？",
              subGuide: "「直径 " + a + " cm × 2個分」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: a + " × 2 ＝ " + prePi + " だよ。",
              logText: "② 3.14の前をまとめる ＝ " + a + " × 2 ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、4枚の花びらの周りの長さを求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 周りの長さ ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 9「曲線合体」！花びら1枚ずつ追わずに、正方形の4辺を直径とする「4つの半円の弧」がそのまま周りの長さになっていることを見抜こう。",
            "ヒント2（合体）：直径 " + a + " cm の半円が 4 本 → 半円2本で円1個分だから、全部で「直径 " + a + " cm の円2個分」！",
            "ヒント3（あらすじ）：" + a + " × 2 × 3.14 ＝ " + prePi + " × 3.14 を紙で筆算しよう！"
          ],
          summarySteps: [
            "4枚の花びらを囲む線は、正方形の4辺を直径とする4つの半円の弧すべてとピッタリ一致する。",
            "半円4本 ＝ 直径 " + a + " cm の円ちょうど2個分。",
            "周りの長さ ＝ " + a + " × 2 × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderClover4Svg
    },

    {
      id: "stage_ch4_poly_outer",
      chapter: "ch4",
      num: 6,
      title: "正多角形の頂点に並ぶ「外側の円の花びら」",
      weaponTag: "Lab 7 ＋ Lab 9",
      briefing: {
        feature: "正七角形のように1つの角が割り切れない多角形でも解ける、中学受験算数の名問です。各頂点の外側のカーブを「半円（180°）＋ 外角」に分けると、外角の和（360°）でピタッと円1個分にまとまります。",
        labIds: ["lab_polygon_angle", "lab_perimeter_sort"],
        roadmap: [
          "各頂点の外側のカーブを「青（半円180°）」と「赤（外角）」の2つに分けて見る",
          "青の半円が頂点の数だけ、さらに赤の外角を全部集めると必ず360°（円ちょうど1個分！）になることを確認する",
          "合計の円の数 × 直径 × 3.14 を1回だけ筆算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "7_4", n: 7, a: 4 },
          { key: "5_4", n: 5, a: 4 },
          { key: "6_4", n: 6, a: 4 },
          { key: "8_4", n: 8, a: 4 },
          { key: "6_6", n: 6, a: 6 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const n = chosen.n, a = chosen.a;
        const r = a / 2;
        const circles = (n + 2) / 2;
        const prePi = Math.round(a * circles);
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch4_poly_outer",
          paramKey: chosen.key,
          params: { n: n, a: a },
          problemText: "1辺が " + a + " cm の正" + n + "角形の各頂点を中心として、半径 " + fmt(r) + " cm の円を " + n + " 個かきました。正" + n + "角形の外側にある赤い曲線の長さの合計を求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "外側にある赤い曲線の長さの合計は何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_polygon_angle",
              revealDuring: 1,
              experiment: {
                key: "splitOuter",
                buttonLabel: "外側を「青（半円）＋ 赤（外角）」に分けてみる！",
                doneLabel: "青（半円" + n + "個）＋ 赤（外角和360°＝円1個）！（確認済）",
                note: "1つの頂点の外側は「青い半円（180°）＋ 赤い外角」！赤い外角はどんな多角形でも全部集めると必ず 360°（円1個分）になるよ！"
              },
              kicker: "ステップ 1 / 4 ｜ 外角まとめワザ（Lab 7）を使おう！",
              prompt: "「外側を青（半円）＋赤（外角）に分けてみる！」を押してみよう。正" + n + "角形の赤い外角 " + n + " 個をぜんぶ集めると、円ちょうど何個分になる？",
              subGuide: "どんな多角形でも「外角の和」はいつでも同じ角度だよ！",
              choices: [
                { label: "半円（180°）", ok: false },
                { label: "ちょうど円 1個分（360°）", ok: true },
                { label: "円 2個分（720°）", ok: false }
              ],
              wrongHint: "多角形の外角の和はいつでも 360°！だから赤い部分はちょうど「円 1個分」になるよ。",
              logText: "① 赤い外角ぜんぶ ＝ 外角の和 360° ＝ 円ちょうど 1個分！"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 青と赤を合わせて「円 何個分」？",
              prompt: "青い半円が " + n + " 個（＝円 " + fmt(n / 2) + " 個分）と、赤い外角の円 1個分を合わせると、全部で円何個分？（小数になってもOK）",
              subGuide: "「" + fmt(n / 2) + " ＋ 1」を計算しよう。",
              answer: circles,
              unit: "個分",
              wrongHint: "青い半円 " + n + " 個は " + n + " ÷ 2 ＝ " + fmt(n / 2) + " 個分。そこに赤の 1個分を足そう！",
              logText: "② ぜんぶの合計 ＝ 青(" + fmt(n / 2) + "個) ＋ 赤(1個) ＝ 円 " + fmt(circles) + " 個分！"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ ×3.14 の前を先にまとめる",
              prompt: "半径 " + fmt(r) + " cm の円の「直径」は " + a + " cm。それが " + fmt(circles) + " 個分だから、×3.14 の前（" + a + " × " + fmt(circles) + "）はいくつ？",
              subGuide: "手元の紙で「" + a + " × " + fmt(circles) + "」を計算しよう（きれいな整数になるよ！）。",
              answer: prePi,
              unit: "",
              wrongHint: a + " × " + fmt(circles) + " を計算しよう。",
              logText: "③ 3.14の前 ＝ 直径 " + a + " × " + fmt(circles) + " ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、外側の曲線の合計を求めよう！",
              subGuide: "割り切れない角度でも1回の筆算でピッタリ求まるよ。",
              answer: ans,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "④ 外側の曲線合計 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 7「外角の和＝360°」と Lab 9「3.14まとめワザ」！1つの頂点の外側は「半円（180°）＋ 外角」だよ。",
            "ヒント2（まとめ）：青い半円 " + n + " 個（" + fmt(n / 2) + "個分）＋ 赤い外角和360°（1個分） ＝ 合計「円 " + fmt(circles) + " 個分」！",
            "ヒント3（あらすじ）：直径は " + a + " cm。 " + a + " × " + fmt(circles) + " × 3.14 ＝ " + prePi + " × 3.14 を筆算しよう！"
          ],
          summarySteps: [
            "各頂点の外側のカーブを「半円（180°）＋ 外角」に分ける。",
            "半円 " + n + " 個 ＝ 円 " + fmt(n / 2) + " 個分。外角は全部集めると 360° ＝ 円 1個分。",
            "合計 ＝ 円 " + fmt(circles) + " 個分。直径 " + a + " cm なので、" + a + " × " + fmt(circles) + " × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderPolyOuterSvg
    },

    {
      id: "stage_ch4_spiral",
      chapter: "ch4",
      num: 7,
      title: "ひもの巻き取り「うずまき曲線」（3.14まとめ）",
      weaponTag: "Lab 9 ＋ Lab 10",
      briefing: {
        feature: "正多角形の周りにひもをピンと張ったまま巻きつけていく（またはほどいていく）定番のうずまき問題です。角にひっかかるたびに半径が1辺ずつ短くなり、すべて同じ中心角のおうぎ形の弧がつながります。",
        labIds: ["lab_perimeter_sort", "lab_rolling"],
        roadmap: [
          "うずまきを角ごとに色分けし、「すべて同じ中心角（90°や120°）」と「1辺ずつ短くなる半径」を書き出す",
          "1本ずつ3.14をかけず、先に「すべての半径を合計」して分配法則で1つにまとめる",
          "最後に1回だけ ×3.14 を筆算してうずまきの長さを出す！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "sq_2",  sides: 4, a: 2 },
          { key: "sq_4",  sides: 4, a: 4 },
          { key: "sq_6",  sides: 4, a: 6 },
          { key: "tri_3", sides: 3, a: 3 },
          { key: "tri_6", sides: 3, a: 6 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const sides = chosen.sides, a = chosen.a;
        const L = sides * a;
        const angle = 360 / sides;
        const shapeName = sides === 4 ? "正方形" : "正三角形";
        const rList = [];
        for (let i = sides; i >= 1; i--) rList.push(i * a);
        const sumR = rList.reduce(function (acc, v) { return acc + v; }, 0);
        const prePi = (2 * sumR) / sides;
        const ans = Math.round(prePi * 3.14 * 100) / 100;
        const rJoin = rList.join(" ＋ ");

        return {
          stageId: "stage_ch4_spiral",
          paramKey: chosen.key,
          params: { sides: sides, a: a },
          problemText: "1辺が " + a + " cm の" + shapeName + "の1つの頂点に、長さ " + L + " cm のひもをつけてピンと張り、図のように" + shapeName + "の周りにぐるっと最後まで巻きつけます。ひもの先端Pが動いたあとの曲線の長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "ひもの先端Pが動いた曲線の長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_rolling",
              revealDuring: 1,
              experiment: {
                key: "colorSpiral",
                buttonLabel: "うずまきの弧を角ごとに色分けする！",
                doneLabel: "中心角 " + angle + "°（÷" + sides + "）の弧が " + sides + " 本！（確認済）",
                note: shapeName + "の外角は " + angle + "°！角にひっかかるたびに半径が " + a + " cm ずつ短くなり、「" + rList.join("cm → ") + "cm」の " + sides + " 本がつながるよ！"
              },
              kicker: "ステップ 1 / 4 ｜ 1本あたりの中心角（外角）を確認",
              prompt: "「うずまきの弧を角ごとに色分けする！」を押してみよう。" + shapeName + "の角を曲がるとき、1本の弧の中心角は何度（円1周の何分の1）？",
              subGuide: shapeName + "の1つの外角（360° ÷ " + sides + "）を考えよう。",
              choices: [
                { label: "60°（6分の1）", ok: false },
                { label: "90°（4分の1）", ok: sides === 4 },
                { label: "120°（3分の1）", ok: sides === 3 }
              ],
              wrongHint: shapeName + "の外角は 360° ÷ " + sides + " ＝ " + angle + "°（" + sides + "分の1）だよ。",
              logText: "① " + shapeName + "の外角より、すべて中心角 " + angle + "°（円1周の" + sides + "分の1）の弧が " + sides + " 本！"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ すべての「半径」を先に合計しよう！",
              prompt: "右の図にある " + sides + " 本の半径（" + rJoin + "）を先にぜんぶ足し算すると、半径の合計は何 cm？",
              subGuide: "先に半径をまとめておくと、3.14の計算が1回だけで済むよ！",
              answer: sumR,
              unit: "cm",
              wrongHint: rJoin + " を足し算してみよう。",
              logText: "② 半径の合計 ＝ " + rJoin + " ＝ " + sumR + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ ×3.14 の前（直径合計 ÷ " + sides + "）を出す",
              prompt: "弧の長さ ＝「直径(半径×2) ÷ " + sides + " × 3.14」！半径の合計 " + sumR + " cm を2倍して " + sides + " で割ると、×3.14 の前の数はいくつ？",
              subGuide: "手元の紙で「" + sumR + " × 2 ÷ " + sides + "」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: sumR + " × 2 ＝ " + (2 * sumR) + "。それを " + sides + " で割ってみよう。",
              logText: "③ 3.14の前 ＝ " + sumR + " × 2 ÷ " + sides + " ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、うずまき曲線の長さを求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "④ うずまきの長さ ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 10「コンパスの針」と Lab 9「3.14まとめワザ」！角にひっかかるたびに半径が " + a + " cm ずつ短くなるよ。",
            "ヒント2（半径の整理）：すべて中心角 " + angle + "°（÷" + sides + "）で、半径は「" + rJoin + " ＝ 合計 " + sumR + " cm」！",
            "ヒント3（あらすじ）：まとめて「" + sumR + " × 2 ÷ " + sides + " × 3.14 ＝ " + prePi + " × 3.14」を1回だけ筆算しよう！"
          ],
          summarySteps: [
            "角にひっかかるたびに半径が " + a + " cm ずつ短くなり、中心角 " + angle + "°（÷" + sides + "）の弧が " + sides + " 本つながる。",
            "半径の合計 ＝ " + rJoin + " ＝ " + sumR + " cm。",
            "×3.14 でまとめると、" + sumR + " × 2 ÷ " + sides + " × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderSpiralSvg
    }
  ];

  if (global.ZukeiAreaData && Array.isArray(global.ZukeiAreaData.STAGES)) {
    CH4_STAGES.forEach(function (st) {
      global.ZukeiAreaData.STAGES.push(st);
    });
  }
})(window);
