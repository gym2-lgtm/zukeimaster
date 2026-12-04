/* ==========================================================================
   data/area_stages.js
   図解マスター：第1章 面積の分割・等積変形（既存4ステージ・新章構成対応）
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

  function renderHex18Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showHeight = Boolean(exp.showHeight) || rev >= 3;

    const cx = 180, cy = 136, R = 104, deg = Math.PI / 180;
    const angles = [-90, -150, -210, -270, -330, -30];
    const V = angles.map(function (a) {
      return { x: cx + R * Math.cos(a * deg), y: cy + R * Math.sin(a * deg) };
    });
    const labels = ["A", "B", "C", "D", "E", "F"];
    const rIn = R / Math.sqrt(3);
    const inAngles = [-120, -180, -240, -300, 0, -60];
    const P = inAngles.map(function (a) {
      return { x: cx + rIn * Math.cos(a * deg), y: cy + rIn * Math.sin(a * deg) };
    });

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 272" role="img" aria-label="正六角形の星形分割図">';
    svg += '<rect x="1" y="1" width="358" height="270" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<polygon points="' + V.map(pt).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';
    svg += '<polygon points="' + P.map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="' + (rev === 2 ? "0.28" : "0.52") + '" stroke="#334155" stroke-width="1.2" />';

    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      const isFocus = rev >= 2 && i === 0;
      const fillCol = isFocus ? "#fb923c" : "#94a3b8";
      const fillOp = isFocus ? "0.78" : (rev === 2 ? "0.25" : "0.52");
      svg += '<polygon points="' + pt(V[i]) + " " + pt(V[next]) + " " + pt(P[i]) + '" fill="' + fillCol + '" fill-opacity="' + fillOp + '" stroke="#334155" stroke-width="1" />';
    }

    svg += '<polygon points="' + [V[0], V[2], V[4]].map(pt).join(" ") + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';
    svg += '<polygon points="' + [V[1], V[3], V[5]].map(pt).join(" ") + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';

    if (rev >= 1) {
      for (let i = 0; i < 6; i++) {
        svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + P[i].x.toFixed(1) + '" y2="' + P[i].y.toFixed(1) + '" stroke="#1976d2" stroke-width="2" stroke-dasharray="4 3" />';
      }
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1976d2" />';
    }

    if (rev >= 2) {
      svg += '<polygon points="' + pt(V[0]) + " " + pt(P[0]) + " " + pt(P[5]) + '" fill="#fde047" fill-opacity="0.78" stroke="#b45309" stroke-width="2" />';
      svg += '<polygon points="' + pt(V[0]) + " " + pt(V[1]) + " " + pt(P[0]) + '" fill="none" stroke="#c2410c" stroke-width="2.2" />';
    }

    if (rev >= 2 && showHeight) {
      const yLine = P[0].y;
      svg += '<line x1="' + V[1].x.toFixed(1) + '" y1="' + yLine.toFixed(1) + '" x2="' + P[5].x.toFixed(1) + '" y2="' + yLine.toFixed(1) + '" stroke="#dc2626" stroke-width="3.2" />';
      const mid1 = (V[1].x + P[0].x) / 2;
      const mid2 = (P[0].x + P[5].x) / 2;
      svg += '<line x1="' + mid1.toFixed(1) + '" y1="' + (yLine - 6).toFixed(1) + '" x2="' + mid1.toFixed(1) + '" y2="' + (yLine + 6).toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" />';
      svg += '<line x1="' + mid2.toFixed(1) + '" y1="' + (yLine - 6).toFixed(1) + '" x2="' + mid2.toFixed(1) + '" y2="' + (yLine + 6).toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" />';
      svg += '<line x1="' + cx + '" y1="' + V[0].y.toFixed(1) + '" x2="' + cx + '" y2="' + yLine.toFixed(1) + '" stroke="#1976d2" stroke-width="2.6" stroke-dasharray="4 2" />';
      svg += '<rect x="' + (cx - 8) + '" y="' + (yLine - 8).toFixed(1) + '" width="8" height="8" fill="none" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="' + (cx + 28) + '" y="62" font-size="11" font-weight="bold" fill="#1d4ed8">共通の高さ</text>';
      svg += '<text x="' + mid1.toFixed(1) + '" y="' + (yLine + 16).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">底辺同じ</text>';
      svg += '<text x="' + mid2.toFixed(1) + '" y="' + (yLine + 16).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">底辺同じ</text>';
    }

    if (rev >= 4) {
      const unitArea = params.totalArea / 18;
      svg += '<rect x="112" y="122" width="136" height="28" rx="6" fill="#ffffff" fill-opacity="0.95" stroke="#1976d2" stroke-width="1.8" />';
      svg += '<text x="180" y="140" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">1個 ＝ ' + fmt(unitArea) + " cm²</text>";
    }

    for (let i = 0; i < 6; i++) {
      const lx = cx + (R + 15) * Math.cos(angles[i] * deg);
      const ly = cy + (R + 15) * Math.sin(angles[i] * deg) + 5;
      svg += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">' + labels[i] + "</text>";
    }

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">正六角形全体 ＝ ' + params.totalArea + " cm²</text>";
    svg += "</svg>";
    return svg;
  }

  function renderOct8Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showHeight = Boolean(exp.showHeight) || rev >= 3;

    const cx = 180, cy = 136, R = 102, deg = Math.PI / 180;
    const angles = [-90, -135, -180, -225, -270, -315, 0, -45];
    const labels = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const V = angles.map(function (a) {
      return { x: cx + R * Math.cos(a * deg), y: cy + R * Math.sin(a * deg) };
    });

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 272" role="img" aria-label="正八角形の面積図">';
    svg += '<rect x="1" y="1" width="358" height="270" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<polygon points="' + V.map(pt).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';
    svg += '<polygon points="' + [V[0], V[1], V[2], V[3]].map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="0.58" stroke="#0f2942" stroke-width="2" />';

    if (rev >= 1) {
      for (let i = 0; i < 8; i++) {
        svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + V[i].x.toFixed(1) + '" y2="' + V[i].y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />';
      }
      svg += '<line x1="' + V[0].x.toFixed(1) + '" y1="' + V[0].y.toFixed(1) + '" x2="' + V[4].x.toFixed(1) + '" y2="' + V[4].y.toFixed(1) + '" stroke="#1976d2" stroke-width="3" />';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#1976d2" />';
      svg += '<text x="' + (cx + 12) + '" y="' + (cy + 5) + '" font-size="13" font-weight="bold" fill="#1976d2">O</text>';
    }

    if (rev >= 2) {
      svg += '<polygon points="' + pt({ x: cx, y: cy }) + " " + pt(V[0]) + " " + pt(V[3]) + '" fill="#fde047" fill-opacity="0.72" stroke="#b45309" stroke-width="2" />';
      svg += '<polygon points="' + pt({ x: cx, y: cy }) + " " + pt(V[3]) + " " + pt(V[4]) + '" fill="#fb923c" fill-opacity="0.72" stroke="#c2410c" stroke-width="2" />';
      svg += '<line x1="' + cx + '" y1="' + V[0].y.toFixed(1) + '" x2="' + cx + '" y2="' + V[4].y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<line x1="173" y1="84" x2="187" y2="84" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<line x1="173" y1="188" x2="187" y2="188" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<text x="150" y="132" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">黄</text>';
      svg += '<text x="152" y="190" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">1切れ</text>';
    }

    if (rev >= 2 && showHeight) {
      const dy = V[3].y;
      svg += '<line x1="' + V[3].x.toFixed(1) + '" y1="' + dy.toFixed(1) + '" x2="' + cx + '" y2="' + dy.toFixed(1) + '" stroke="#1976d2" stroke-width="2.6" stroke-dasharray="4 2" />';
      svg += '<rect x="' + (cx - 9) + '" y="' + (dy - 9).toFixed(1) + '" width="9" height="9" fill="none" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="' + ((V[3].x + cx) / 2).toFixed(1) + '" y="' + (dy + 15).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">共通の高さ</text>';
      svg += '<text x="200" y="88" font-size="11" font-weight="bold" fill="#dc2626">OA ＝ OE</text>';
      svg += '<text x="200" y="104" font-size="11" font-weight="bold" fill="#dc2626">→ 黄も1切れ！</text>';
    }

    if (rev >= 4) {
      const slice = params.totalArea / 8;
      svg += '<rect x="196" y="114" width="148" height="58" rx="8" fill="#eff6ff" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="270" y="134" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">1切れ ＝ ' + fmt(slice) + " cm²</text>";
      svg += '<text x="270" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">左4切れ − 白2切れ</text>';
    }

    for (let i = 0; i < 8; i++) {
      const lx = cx + (R + 15) * Math.cos(angles[i] * deg);
      const ly = cy + (R + 15) * Math.sin(angles[i] * deg) + 5;
      svg += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">' + labels[i] + "</text>";
    }

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">正八角形全体 ＝ ' + params.totalArea + " cm²</text>";
    svg += "</svg>";
    return svg;
  }

  function renderSqArcSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const moved = state ? Boolean(state.moved) : false;
    const exp = (state && state.expFlags) || {};

    if (rev === 4 && exp.combine4) {
      const a = params.side;
      let svg4 = '<svg class="geo-svg" viewBox="0 0 360 220" role="img" aria-label="直角二等辺三角形の4枚合体図">';
      svg4 += '<rect x="1" y="1" width="358" height="218" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
      const L1 = 120, e1 = L1 / Math.SQRT2, ox = 20, oy = 38;
      svg4 += '<rect x="' + ox + '" y="' + oy + '" width="' + L1 + '" height="' + L1 + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />';
      svg4 += '<polygon points="' + ox + "," + oy + " " + (ox + L1) + "," + oy + " " + (ox + L1) + "," + (oy + L1) + '" fill="#fed7aa" fill-opacity="0.7" stroke="#ea580c" stroke-width="1.5" />';
      svg4 += '<polygon points="' + ox + "," + oy + " " + (ox + e1).toFixed(1) + "," + oy + " " + (ox + e1).toFixed(1) + "," + (oy + e1).toFixed(1) + '" fill="#93c5fd" stroke="#1976d2" stroke-width="2.2" />';
      svg4 += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + e1).toFixed(1) + '" y2="' + (oy + e1).toFixed(1) + '" stroke="#dc2626" stroke-width="3" />';
      svg4 += '<text x="' + (ox + 34) + '" y="' + (oy + 52) + '" font-size="11" font-weight="bold" fill="#dc2626">AE=' + a + "cm</text>";
      svg4 += '<text x="' + (ox + L1 / 2) + '" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">白い △AF\'E（1枚）</text>';

      svg4 += '<path d="M 152 98 L 184 98" stroke="#ea580c" stroke-width="3" />';
      svg4 += '<polygon points="188,98 179,92 179,104" fill="#ea580c" />';
      svg4 += '<text x="170" y="86" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">4枚合体！</text>';

      const cx2 = 270, cy2 = 98, d = 60;
      const x1 = cx2 - d, x2 = cx2 + d, y1 = cy2 - d, y2 = cy2 + d;
      svg4 += '<polygon points="' + cx2 + "," + cy2 + " " + x1 + "," + y2 + " " + x2 + "," + y2 + '" fill="#93c5fd" fill-opacity="0.85" stroke="#1976d2" stroke-width="2" />';
      svg4 += '<polygon points="' + cx2 + "," + cy2 + " " + x2 + "," + y2 + " " + x2 + "," + y1 + '" fill="#bfdbfe" fill-opacity="0.85" stroke="#1976d2" stroke-width="2" />';
      svg4 += '<polygon points="' + cx2 + "," + cy2 + " " + x2 + "," + y1 + " " + x1 + "," + y1 + '" fill="#fed7aa" fill-opacity="0.8" stroke="#ea580c" stroke-width="2" />';
      svg4 += '<polygon points="' + cx2 + "," + cy2 + " " + x1 + "," + y1 + " " + x1 + "," + y2 + '" fill="#fde68a" fill-opacity="0.8" stroke="#d97706" stroke-width="2" />';
      svg4 += '<rect x="' + x1 + '" y="' + y1 + '" width="' + (d * 2) + '" height="' + (d * 2) + '" fill="none" stroke="#dc2626" stroke-width="2.6" />';
      svg4 += '<circle cx="' + cx2 + '" cy="' + cy2 + '" r="3.5" fill="#0f2942" />';
      svg4 += '<text x="' + cx2 + '" y="' + (y1 - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">1辺 ' + a + " cm の正方形！</text>";
      svg4 += '<text x="' + cx2 + '" y="' + (y2 + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">' + a + " cm</text>";
      svg4 += '<text x="' + cx2 + '" y="202" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">正方形（' + a + "×" + a + "）の 4分の1 が1枚分！</text>";
      svg4 += "</svg>";
      return svg4;
    }

    const L = 200, e = L / Math.SQRT2, eStr = e.toFixed(2);
    const foldTransform = moved ? "rotate(45) scale(1, -1) rotate(-45)" : "rotate(45) scale(1, 1) rotate(-45)";

    let svg = '<svg class="geo-svg" viewBox="-80 -35 360 270" role="img" aria-label="正方形とおうぎ形の等積変形">';
    svg += '<rect x="-79" y="-34" width="358" height="268" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<rect x="0" y="0" width="200" height="200" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

    if (rev === 2) {
      svg += '<polygon points="0,0 200,0 200,200" fill="#dbeafe" fill-opacity="0.45" stroke="#1976d2" stroke-width="2.2" />';
    }
    if (rev >= 3) {
      svg += '<polygon points="0,0 ' + eStr + ',0 ' + eStr + "," + eStr + '" fill="#eff6ff" stroke="#1976d2" stroke-width="2.2" />';
      svg += '<rect x="' + (e - 10).toFixed(1) + '" y="0" width="10" height="10" fill="none" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="' + eStr + '" y="-8" text-anchor="middle" font-size="12" font-weight="bold" fill="#1976d2">F\'</text>';
    }

    svg += '<path d="M 200 0 L 200 200 L ' + eStr + " " + eStr + ' A 200 200 0 0 0 200 0 Z" fill="#94a3b8" fill-opacity="0.62" stroke="#0f2942" stroke-width="1.5" />';
    if (moved) {
      svg += '<path d="M 0 ' + eStr + " L " + eStr + " " + eStr + ' A 200 200 0 0 1 0 200 Z" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" />';
    }
    svg += '<g id="anim-fold-piece" transform="' + foldTransform + '"><path d="M 0 ' + eStr + " L " + eStr + " " + eStr + ' A 200 200 0 0 1 0 200 Z" fill="' + (moved ? "#fb923c" : "#94a3b8") + '" fill-opacity="0.78" stroke="' + (moved ? "#c2410c" : "#0f2942") + '" stroke-width="1.8" /></g>';
    svg += '<path d="M 200 0 A 200 200 0 0 1 0 200" fill="none" stroke="' + (rev === 3 ? "#ea580c" : "#0f2942") + '" stroke-width="' + (rev === 3 ? "2.6" : "2") + '" />';
    svg += '<line x1="0" y1="0" x2="200" y2="200" stroke="' + (rev >= 1 ? "#dc2626" : "#0f2942") + '" stroke-width="' + (rev >= 1 ? "2.4" : "1.8") + '"' + (rev >= 1 ? ' stroke-dasharray="6 3"' : "") + " />";

    if (rev === 3) {
      svg += '<line x1="0" y1="0" x2="200" y2="0" stroke="#dc2626" stroke-width="3.2" />';
      svg += '<line x1="0" y1="0" x2="' + eStr + '" y2="' + eStr + '" stroke="#dc2626" stroke-width="3.2" />';
      svg += '<circle cx="0" cy="0" r="5" fill="#dc2626" />';
      svg += '<circle cx="100" cy="0" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
      svg += '<circle cx="' + (e / 2).toFixed(1) + '" cy="' + (e / 2).toFixed(1) + '" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
      svg += '<text x="100" y="-12" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">半径 ' + params.side + " cm</text>";
      svg += '<text x="48" y="96" font-size="12" font-weight="bold" fill="#dc2626">AE ＝ ？cm</text>';
    }
    if (rev >= 4) {
      svg += '<text x="48" y="96" font-size="12" font-weight="bold" fill="#1d4ed8">AE ＝ ' + params.side + "cm</text>";
    }

    svg += '<line x1="0" y1="' + eStr + '" x2="' + eStr + '" y2="' + eStr + '" stroke="#0f2942" stroke-width="1.6" />';
    svg += '<rect x="0" y="' + (e - 10).toFixed(1) + '" width="10" height="10" fill="none" stroke="#0f2942" stroke-width="1.4" />';
    svg += '<text x="-14" y="4" font-size="14" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="210" y="4" font-size="14" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="210" y="208" font-size="14" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="-14" y="208" font-size="14" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="-16" y="' + (e + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">F</text>';
    svg += '<text x="' + (e + 12).toFixed(1) + '" y="' + (e - 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">E</text>';
    svg += '<text x="100" y="224" text-anchor="middle" font-size="13" font-weight="bold" fill="#475569">1辺 ＝ ' + params.side + " cm</text>";
    svg += "</svg>";
    return svg;
  }

  function renderDeg30Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showMirror = Boolean(exp.mirror30) || rev >= 3;

    const ox = 236, oy = 232, R = 176, deg = Math.PI / 180;
    function polar(aDeg) { return { x: ox + R * Math.cos(aDeg * deg), y: oy + R * Math.sin(aDeg * deg) }; }
    const O = { x: ox, y: oy }, A = polar(-90), P = polar(-120), Q = polar(-150), B = polar(-180), P2 = polar(-60);
    const H = { x: ox, y: P.y };
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 264" role="img" aria-label="おうぎ形と四角形APQBの面積図">';
    svg += '<rect x="1" y="1" width="358" height="262" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<path d="M ' + ox + " " + oy + " L " + pt(A) + " A " + R + " " + R + " 0 0 0 " + pt(B) + ' Z" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';
    svg += '<polygon points="' + [A, P, Q, B].map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="' + (rev === 2 ? "0.28" : "0.52") + '" stroke="#0f2942" stroke-width="1.8" />';

    if (rev >= 1) {
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + P.x.toFixed(1) + '" y2="' + P.y.toFixed(1) + '" stroke="#1976d2" stroke-width="2.2" stroke-dasharray="5 3" />';
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + Q.x.toFixed(1) + '" y2="' + Q.y.toFixed(1) + '" stroke="#1976d2" stroke-width="2.2" stroke-dasharray="5 3" />';
      const aLbl = rev === 1 ? "？°" : "30°";
      svg += '<text x="' + (ox - 26) + '" y="' + (oy - 56) + '" font-size="12" font-weight="bold" fill="#1d4ed8">' + aLbl + "</text>";
      svg += '<text x="' + (ox - 56) + '" y="' + (oy - 38) + '" font-size="12" font-weight="bold" fill="#1d4ed8">' + aLbl + "</text>";
      svg += '<text x="' + (ox - 68) + '" y="' + (oy - 12) + '" font-size="12" font-weight="bold" fill="#1d4ed8">' + aLbl + "</text>";
    }

    if (rev >= 2 && rev <= 3) {
      svg += '<polygon points="' + [O, A, P].map(pt).join(" ") + '" fill="#93c5fd" fill-opacity="0.55" stroke="#1976d2" stroke-width="2.2" />';
      svg += '<line x1="' + P.x.toFixed(1) + '" y1="' + P.y.toFixed(1) + '" x2="' + H.x.toFixed(1) + '" y2="' + H.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<rect x="' + (H.x - 9).toFixed(1) + '" y="' + H.y.toFixed(1) + '" width="9" height="9" fill="none" stroke="#dc2626" stroke-width="1.6" />';
      svg += '<text x="' + (H.x - 10).toFixed(1) + '" y="' + (H.y - 6).toFixed(1) + '" font-size="11" font-weight="bold" fill="#dc2626">H</text>';
      if (showMirror) {
        svg += '<polygon points="' + [O, H, P2].map(pt).join(" ") + '" fill="#fed7aa" fill-opacity="0.6" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3" />';
        svg += '<polygon points="' + [O, P, P2].map(pt).join(" ") + '" fill="none" stroke="#dc2626" stroke-width="2.4" />';
        svg += '<text x="' + (ox + 12) + '" y="' + (oy - 56) + '" font-size="12" font-weight="bold" fill="#c2410c">30°</text>';
        svg += '<text x="' + (P2.x + 8).toFixed(1) + '" y="' + (P2.y + 4).toFixed(1) + '" font-size="12" font-weight="bold" fill="#c2410c">P\'</text>';
        svg += '<text x="' + (ox + 48) + '" y="' + (H.y - 12).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">正三角形の1辺＝' + params.radius + "cm</text>";
        svg += '<text x="' + ((P.x + H.x) / 2).toFixed(1) + '" y="' + (H.y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">' + (rev === 2 ? "半分＝？cm" : "高さ " + fmt(params.radius / 2) + "cm") + "</text>";
      } else {
        svg += '<text x="' + ((P.x + H.x) / 2).toFixed(1) + '" y="' + (H.y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">高さ ？cm</text>';
      }
    }

    if (rev >= 4) {
      svg += '<polygon points="' + [O, A, B].map(pt).join(" ") + '" fill="#fde047" fill-opacity="0.62" stroke="#b45309" stroke-width="2.2" />';
      svg += '<text x="' + (ox - 58) + '" y="' + (oy - 28) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">白 △OAB</text>';
    }

    svg += '<rect x="' + (ox - 12) + '" y="' + (oy - 12) + '" width="12" height="12" fill="none" stroke="#0f2942" stroke-width="1.6" />';
    svg += '<line x1="' + A.x.toFixed(1) + '" y1="' + A.y.toFixed(1) + '" x2="' + B.x.toFixed(1) + '" y2="' + B.y.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';
    svg += '<text x="' + (ox + 8) + '" y="' + (oy + 12) + '" font-size="14" font-weight="bold" fill="#0f172a">O</text>';
    svg += '<text x="' + (A.x - 4) + '" y="' + (A.y - 8) + '" font-size="14" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (P.x - 12) + '" y="' + (P.y - 6) + '" font-size="14" font-weight="bold" fill="#0f172a">P</text>';
    svg += '<text x="' + (Q.x - 14) + '" y="' + (Q.y - 4) + '" font-size="14" font-weight="bold" fill="#0f172a">Q</text>';
    svg += '<text x="' + (B.x - 16) + '" y="' + (B.y + 6) + '" font-size="14" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (ox - R / 2).toFixed(1) + '" y="' + (oy + 22) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#475569">半径 ' + params.radius + " cm</text>";
    svg += "</svg>";
    return svg;
  }


  /* ----------------------------------------------------------------------
     Stage 5（問7）：正十二角形の面積（ケーキカット ＋ 30°の秘密）
     ---------------------------------------------------------------------- */
  function renderDodec12Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showMirror = Boolean(exp.mirror30) || rev >= 3;
    const r = params.radius;

    /* Step 2・3：1切れ目（30°二等辺三角形）を横向きに大きく拡大して鏡写し実験 */
    if (rev === 2 || rev === 3) {
      const ox = 36, oy = 116, R = 156;
      const px = ox + R * Math.cos(Math.PI / 6);
      const py = oy - R / 2;
      const p2y = oy + R / 2;
      const ax = ox + R;

      let svg = '<svg class="geo-svg" viewBox="0 0 360 232" role="img" aria-label="正十二角形の1切れ拡大図">';
      svg += '<rect x="1" y="1" width="358" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
      svg += '<text x="14" y="20" font-size="11.5" font-weight="bold" fill="#1d4ed8">正十二角形の「1切れ（30°）」を拡大！</text>';
      svg += '<path d="M ' + ax + " " + oy + " A " + R + " " + R + " 0 0 0 " + px.toFixed(1) + " " + py + '" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';
      svg += '<polygon points="' + ox + "," + oy + " " + ax + "," + oy + " " + px.toFixed(1) + "," + py + '" fill="#dbeafe" fill-opacity="0.72" stroke="#1976d2" stroke-width="2.2" />';
      svg += '<line x1="' + px.toFixed(1) + '" y1="' + py + '" x2="' + px.toFixed(1) + '" y2="' + oy + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<rect x="' + (px - 10).toFixed(1) + '" y="' + (oy - 10) + '" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.5" />';
      svg += '<text x="' + (ox + 34) + '" y="' + (oy - 7) + '" font-size="13" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="86" y="64" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">半径 ' + r + "cm</text>";

      if (showMirror) {
        svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + oy + " " + px.toFixed(1) + "," + p2y + '" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3" />';
        svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + py + " " + px.toFixed(1) + "," + p2y + '" fill="none" stroke="#dc2626" stroke-width="2.6" />';
        svg += '<text x="' + (ox + 34) + '" y="' + (oy + 18) + '" font-size="12" font-weight="bold" fill="#c2410c">30°</text>';
        svg += '<text x="128" y="' + (oy - 7) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">' + r + "cm</text>";

        svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + py + '" x2="224" y2="' + py + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
        svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + p2y + '" x2="224" y2="' + p2y + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
        svg += '<path d="M 222 ' + py + " L 228 " + py + " L 228 " + p2y + " L 222 " + p2y + '" fill="none" stroke="#dc2626" stroke-width="2" />';
        svg += '<line x1="222" y1="' + oy + '" x2="228" y2="' + oy + '" stroke="#dc2626" stroke-width="2" />';

        svg += '<text x="236" y="' + (oy - 34) + '" font-size="13" font-weight="bold" fill="#1d4ed8">' + (rev === 2 ? "半分 ＝ ？cm" : "高さ ＝ " + fmt(r / 2) + "cm") + "</text>";
        svg += '<text x="236" y="' + (oy + 4) + '" font-size="12.5" font-weight="bold" fill="#dc2626">ぜんぶで ' + r + "cm</text>";
        svg += '<text x="236" y="' + (oy + 42) + '" font-size="12.5" font-weight="bold" fill="#c2410c">' + (rev === 2 ? "同じ長さ" : "半分 ＝ " + fmt(r / 2) + "cm") + "</text>";
        svg += '<text x="180" y="218" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">30°＋30°＝60° → 1辺 ' + r + "cm の正三角形！</text>";
      } else {
        svg += '<text x="114" y="' + (oy + 22) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">底辺 OA ＝ ' + r + "cm</text>";
        svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + py + '" x2="218" y2="' + py + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
        svg += '<text x="224" y="' + (oy - 34) + '" font-size="13" font-weight="bold" fill="#dc2626">高さ ＝ ？cm</text>';
      }
      svg += '<text x="' + (ox - 16) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">O</text>';
      svg += '<text x="' + (ax + 10) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
      svg += '<text x="' + px.toFixed(1) + '" y="' + (py - 8) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">P</text>';
      svg += "</svg>";
      return svg;
    }

    /* 全体図（rev = 0, 1, 4+） */
    const cx = 180, cy = 136, R = 98, deg = Math.PI / 180;
    const pts = [];
    for (let i = 0; i < 12; i++) {
      const a = (-90 + i * 30) * deg;
      pts.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
    }
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 264" role="img" aria-label="円に内接する正十二角形">';
    svg += '<rect x="1" y="1" width="358" height="262" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    /* 外接円 */
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 3" />';
    /* 正十二角形 */
    svg += '<polygon points="' + pts.map(pt).join(" ") + '" fill="#dbeafe" fill-opacity="0.32" stroke="#0f2942" stroke-width="2.2" />';

    if (rev >= 1) {
      /* 1切れ目（0番〜1番）を強調 */
      svg += '<polygon points="' + cx + "," + cy + " " + pt(pts[0]) + " " + pt(pts[1]) + '" fill="#93c5fd" fill-opacity="0.82" stroke="#1976d2" stroke-width="2" />';
      for (let i = 0; i < 12; i++) {
        svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pts[i].x.toFixed(1) + '" y2="' + pts[i].y.toFixed(1) + '" stroke="#1976d2" stroke-width="1.4" stroke-dasharray="4 3" />';
      }
    } else {
      /* 初期状態：半径を1本だけ赤線で示す */
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pts[3].x.toFixed(1) + '" y2="' + pts[3].y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" />';
      svg += '<text x="' + (cx + 48) + '" y="' + (cy - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">半径 ' + r + " cm</text>";
    }

    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#1976d2" />';
    svg += '<text x="' + (cx - 16) + '" y="' + (cy + 14) + '" font-size="13" font-weight="bold" fill="#0f172a">O</text>';

    if (rev === 1) {
      svg += '<text x="' + (cx + 15) + '" y="' + (cy - 44) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">？°</text>';
    }
    if (rev >= 4) {
      const sliceArea = (r * (r / 2)) / 2;
      svg += '<rect x="96" y="114" width="168" height="44" rx="8" fill="#ffffff" fill-opacity="0.95" stroke="#1976d2" stroke-width="1.8" />';
      svg += '<text x="180" y="133" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">1切れ ＝ ' + fmt(sliceArea) + " cm²</text>";
      svg += '<text x="180" y="150" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">全体 ＝ 1切れ × 12個分</text>';
    }

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">円の半径 ＝ ' + r + " cm（正十二角形）</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 6（問11）：2つのおうぎ形の「110°＋70°＝180°合体」
     ---------------------------------------------------------------------- */
  function renderMerge180Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const merged = Boolean(exp.merge180) || rev >= 3;
    const r = params.r;
    const a = params.a;
    const b = params.b;
    const deg = Math.PI / 180;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="2つのおうぎ形の合体図">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    if (!merged) {
      /* 左おうぎ形（中心角a）：cx1=104, cy=158, R=68 */
      const cx1 = 104, cy = 158, R = 68;
      const ax1 = cx1 + R;
      const ay1 = cy;
      const ax2 = cx1 + R * Math.cos(-a * deg);
      const ay2 = cy + R * Math.sin(-a * deg);
      svg += '<path d="M ' + cx1 + " " + cy + " L " + ax1 + " " + ay1 + " A " + R + " " + R + " 0 0 0 " + ax2.toFixed(1) + " " + ay2.toFixed(1) + ' Z" fill="#93c5fd" fill-opacity="0.72" stroke="#1976d2" stroke-width="2.2" />';
      const midA = (-a / 2) * deg;
      svg += '<text x="' + (cx1 + 32 * Math.cos(midA)).toFixed(1) + '" y="' + (cy + 32 * Math.sin(midA) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">' + a + "°</text>";
      svg += '<text x="' + (cx1 + R / 2) + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">半径 ' + r + "cm</text>";

      /* 右おうぎ形（中心角b）：cx2=254, cy=158, R=68 */
      const cx2 = 254;
      const bx1 = cx2 - R;
      const by1 = cy;
      const bEndDeg = -(180 - b);
      const bx2 = cx2 + R * Math.cos(bEndDeg * deg);
      const by2 = cy + R * Math.sin(bEndDeg * deg);
      svg += '<path d="M ' + cx2 + " " + cy + " L " + bx1 + " " + by1 + " A " + R + " " + R + " 0 0 1 " + bx2.toFixed(1) + " " + by2.toFixed(1) + ' Z" fill="#fdba74" fill-opacity="0.75" stroke="#ea580c" stroke-width="2.2" />';
      const midB = -(180 - b / 2) * deg;
      svg += '<text x="' + (cx2 + 34 * Math.cos(midB)).toFixed(1) + '" y="' + (cy + 34 * Math.sin(midB) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#9a3412">' + b + "°</text>";
      svg += '<text x="' + (cx2 - R / 2) + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">半径 ' + r + "cm</text>";

      /* 上部に合体の合図 */
      svg += '<text x="180" y="30" text-anchor="middle" font-size="12.5" font-weight="bold" fill="' + (rev >= 1 ? "#dc2626" : "#475569") + '">' +
        (rev >= 1 ? "どちらも半径 " + r + "cm！ 2つをピタッと合体させると？" : "同じ半径 " + r + "cm の2つのおうぎ形") + "</text>";
    } else {
      /* 合体後：中央(180, 168), 半径94 のぴったり半円（180°）！ */
      const cx = 180, cy = 168, R = 94;
      const sx = cx + R * Math.cos(-a * deg);
      const sy = cy + R * Math.sin(-a * deg);

      /* 青（右側 0°〜-a°） */
      svg += '<path d="M ' + cx + " " + cy + " L " + (cx + R) + " " + cy + " A " + R + " " + R + " 0 0 0 " + sx.toFixed(1) + " " + sy.toFixed(1) + ' Z" fill="#93c5fd" fill-opacity="0.75" stroke="#1976d2" stroke-width="2.2" />';
      /* オレンジ（左側 -a°〜-180°） */
      svg += '<path d="M ' + cx + " " + cy + " L " + sx.toFixed(1) + " " + sy.toFixed(1) + " A " + R + " " + R + " 0 0 0 " + (cx - R) + " " + cy + ' Z" fill="#fdba74" fill-opacity="0.78" stroke="#ea580c" stroke-width="2.2" />';
      /* さかい目の赤点線 */
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + sx.toFixed(1) + '" y2="' + sy.toFixed(1) + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3" />';
      /* 180°の半円マーク */
      svg += '<path d="M ' + (cx + 22) + " " + cy + " A 22 22 0 0 0 " + (cx - 22) + " " + cy + '" fill="none" stroke="#dc2626" stroke-width="2.4" />';

      const midA = (-a / 2) * deg;
      const midB = -(180 - b / 2) * deg;
      svg += '<text x="' + (cx + 52 * Math.cos(midA)).toFixed(1) + '" y="' + (cy + 52 * Math.sin(midA) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">' + a + "°</text>";
      svg += '<text x="' + (cx + 52 * Math.cos(midB)).toFixed(1) + '" y="' + (cy + 52 * Math.sin(midB) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#9a3412">' + b + "°</text>";

      svg += '<text x="180" y="30" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#dc2626">' + a + "° ＋ " + b + "° ＝ 180°（ぴったり半円！）</text>";
      svg += '<text x="' + (cx + R / 2) + '" y="' + (cy + 20) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f2942">半径 ' + r + " cm</text>";
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#dc2626" />';
    }

    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 7（問14）：半円の30°回転と「全体 − 白」
     ---------------------------------------------------------------------- */
  function renderSemiRotSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showOverlap = Boolean(exp.rotBack) || rev >= 2;

    const d = params.d;
    const ang = params.deg;
    const rad = (ang * Math.PI) / 180;

    const Ax = 74, Ay = 214, D = 176, r = D / 2;
    const Bx = Ax + D, By = Ay;
    const Bpx = Ax + D * Math.cos(-rad);
    const Bpy = Ay + D * Math.sin(-rad);

    let svg = '<svg class="geo-svg" viewBox="0 0 360 256" role="img" aria-label="半円の回転と面積図">';
    svg += '<rect x="1" y="1" width="358" height="254" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    if (!showOverlap) {
      /* 通常表示：全体（おうぎ形ABB'＋回転後の半円AB'）を一様グレーで塗り、元の半円ABを白で抜く！ */
      svg += '<path d="M ' + Ax + " " + Ay + " L " + Bx + " " + By + " A " + D + " " + D + " 0 0 0 " + Bpx.toFixed(1) + " " + Bpy.toFixed(1) + ' Z" fill="#cbd5e1" stroke="none" />';
      svg += '<path d="M ' + Ax + " " + Ay + " A " + r + " " + r + " 0 0 1 " + Bpx.toFixed(1) + " " + Bpy.toFixed(1) + ' Z" fill="#cbd5e1" stroke="none" />';
      /* 白い元の半円AB */
      svg += '<path d="M ' + Ax + " " + Ay + " A " + r + " " + r + " 0 0 1 " + Bx + " " + By + ' Z" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';
      /* 輪郭線（回転後の半円AB'・おうぎ形弧BB'・直径AB'） */
      svg += '<path d="M ' + Ax + " " + Ay + " A " + r + " " + r + " 0 0 1 " + Bpx.toFixed(1) + " " + Bpy.toFixed(1) + '" fill="none" stroke="#0f2942" stroke-width="2" />';
      svg += '<path d="M ' + Bx + " " + By + " A " + D + " " + D + " 0 0 0 " + Bpx.toFixed(1) + " " + Bpy.toFixed(1) + '" fill="none" stroke="#0f2942" stroke-width="2" />';
      svg += '<line x1="' + Ax + '" y1="' + Ay + '" x2="' + Bpx.toFixed(1) + '" y2="' + Bpy.toFixed(1) + '" stroke="#0f2942" stroke-width="1.6" stroke-dasharray="4 3" />';
    } else {
      /* 実験ON（または Step 2以降）：2つの半円が打ち消し合い、おうぎ形ABB'（オレンジ）だけが残る！ */
      svg += '<path d="M ' + Ax + " " + Ay + " L " + Bx + " " + By + " A " + D + " " + D + " 0 0 0 " + Bpx.toFixed(1) + " " + Bpy.toFixed(1) + ' Z" fill="#fb923c" fill-opacity="0.72" stroke="#c2410c" stroke-width="2.4" />';
      /* 消える2つの半円を薄い点線で示す */
      svg += '<path d="M ' + Ax + " " + Ay + " A " + r + " " + r + " 0 0 1 " + Bpx.toFixed(1) + " " + Bpy.toFixed(1) + ' Z" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />';
      svg += '<path d="M ' + Ax + " " + Ay + " A " + r + " " + r + " 0 0 1 " + Bx + " " + By + ' Z" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />';

      /* 半径ABを赤い太線で強調 */
      svg += '<line x1="' + Ax + '" y1="' + Ay + '" x2="' + Bx + '" y2="' + By + '" stroke="#dc2626" stroke-width="3.2" />';
      svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">同じ半円どうしが消えて、おうぎ形ABB\'だけ残る！</text>';
    }

    /* 回転角の弧とラベル */
    const arcR = 42;
    const axEnd = Ax + arcR * Math.cos(-rad);
    const ayEnd = Ay + arcR * Math.sin(-rad);
    svg += '<path d="M ' + (Ax + arcR) + " " + Ay + " A " + arcR + " " + arcR + " 0 0 0 " + axEnd.toFixed(1) + " " + ayEnd.toFixed(1) + '" fill="none" stroke="#1976d2" stroke-width="2.2" />';
    const midR = -rad / 2;
    svg += '<text x="' + (Ax + 60 * Math.cos(midR)).toFixed(1) + '" y="' + (Ay + 60 * Math.sin(midR) + 4).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1d4ed8">' + ang + "°</text>";

    /* 頂点・寸法ラベル */
    svg += '<circle cx="' + Ax + '" cy="' + Ay + '" r="4" fill="#dc2626" />';
    svg += '<text x="' + (Ax - 14) + '" y="' + (Ay + 5) + '" font-size="14" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (Bx + 12) + '" y="' + (By + 5) + '" font-size="14" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (Bpx + 12).toFixed(1) + '" y="' + (Bpy - 2).toFixed(1) + '" font-size="14" font-weight="bold" fill="#0f172a">B\'</text>';

    const dimText =
      rev === 2 ? "おうぎ形の半径 AB ＝ ？cm" :
      rev >= 3 ? "おうぎ形の半径 ＝ " + d + " cm" :
      "直径 " + d + " cm";
    svg += '<text x="' + ((Ax + Bx) / 2) + '" y="' + (Ay + 22) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="' + (rev >= 2 ? "#dc2626" : "#475569") + '">' + dimText + "</text>";

    svg += "</svg>";
    return svg;
  }

  const STAGES = [
    {
      id: "stage_hex18",
      chapter: "ch1",
      num: 1,
      title: "正六角形の「18等分・ケーキカット」",
      weaponTag: "Lab 5 ＋ Lab 1",
      briefing: {
        feature: "すべての辺と角が等しい「正六角形」。対角線を星形に結ぶと、まん中に小さい正六角形が現れ、その周りに同じ辺の長さの三角形が並びます。",
        labIds: ["lab_cake_cut", "lab_equal_area"],
        roadmap: [
          "まず、まん中の小さい正六角形を中心からケーキカットして「基準の1個」を決める",
          "次に、外側の細い三角形と白い正三角形の「底辺と高さ」を比べ、面積が同じ1個分であることを確かめる",
          "正六角形全体が何個分か数え、1個分の面積を紙で計算してから「かげの合計」を出す！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const S = mode === "navi" ? 36 : pickDifferent([18, 36, 54, 72, 90], prevParam);
        const unit = S / 18;
        const ans = unit * 12;
        return {
          stageId: "stage_hex18",
          paramKey: S,
          params: { totalArea: S },
          problemText: "面積が " + S + " cm² の正六角形ABCDEFがあります。AとC、CとE、EとA、BとD、DとF、FとBを結びます。かげをつけた部分の面積の和を求めなさい。",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_cake_cut",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ まん中をケーキカット",
              prompt: "図の青い点線のように、まん中の小さい正六角形を中心からケーキカットすると、小さい正三角形が何個分になる？",
              subGuide: "これを「基準の1個」として使っていくよ。",
              choices: [
                { label: "4個分", ok: false },
                { label: "6個分", ok: true },
                { label: "8個分", ok: false }
              ],
              wrongHint: "正六角形は辺が6本あるから、中心から6つの正三角形に分かれるよ。",
              logText: "① まん中の正六角形 ＝ 基準の小さい正三角形 6個分"
            },
            {
              type: "choice",
              labId: "lab_equal_area",
              revealDuring: 2,
              experiment: {
                key: "showHeight",
                buttonLabel: "底辺と高さを線で見比べる",
                doneLabel: "底辺も高さも同じ！（確認済）",
                note: "オレンジと黄色の三角形は、どちらも「底辺が同じ長さ」で「てっぺんAからの高さも同じ」になったね！"
              },
              kicker: "ステップ 2 / 4 ｜ 外側の細い三角形は何個分？",
              prompt: "図のオレンジと黄色の三角形を「底辺と高さ」で比べてみよう！どちらも同じ1個分だとわかったら、正六角形全体では小さい三角形いくつ分？",
              subGuide: "「まん中6個 ＋ 白いトゲ6個 ＋ 外側の細い三角形6個」を合わせよう。",
              choices: [
                { label: "12個分", ok: false },
                { label: "18個分", ok: true },
                { label: "24個分", ok: false }
              ],
              wrongHint: "まず「底辺と高さを線で見比べる」を押して確かめよう。まん中6＋白6＋外側6 ＝ 全部で18個分だよ。",
              logText: "② 底辺と高さが同じだから外側も1個分！全体 ＝ 6＋6＋6 ＝ 18個分"
            },
            {
              type: "number",
              labId: "lab_cake_cut",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 1個分の面積を紙で計算しよう",
              prompt: "正六角形全体（" + S + " cm²）が18個分だから、小さい三角形1個分の面積は何 cm²？",
              subGuide: "手元の紙で「" + S + " ÷ 18」を計算して入力しよう。",
              answer: unit,
              unit: "cm²",
              wrongHint: "全体の " + S + " を 18 で割ってみよう（18 × ？ ＝ " + S + "）。",
              logText: "③ 1個分の面積 ＝ " + S + " ÷ 18 ＝ " + fmt(unit) + " cm²"
            },
            {
              type: "number",
              labId: "lab_cake_cut",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：かげの合計を求めよう！",
              prompt: "かげの部分は「まん中6個 ＋ 外側6個 ＝ 12個分」！かげの面積の和は何 cm²？",
              subGuide: "手元の紙で「1個分（" + fmt(unit) + "） × 12」を計算して入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: "1個分が " + fmt(unit) + " cm² で、かげは全部で12個分あるよ。",
              logText: "④ かげの合計 ＝ " + fmt(unit) + " × 12 ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 5「ケーキカット」と Lab 1「等積変形」を使うよ！まずまん中の小さい正六角形を中心から6等分しよう。",
            "ヒント2（補助線・見比べ）：外側の細い三角形（オレンジ）と白い正三角形（黄）は、底辺が同じ長さで頂点Aからの高さも同じ → 面積も同じ1個分！",
            "ヒント3（あらすじ）：全体は 6＋6＋6＝18個分。全体（" + S + " cm²）÷ 18 で1個分を出し、かげの12個分をかけよう。"
          ],
          summarySteps: [
            "まん中の正六角形を中心からケーキカットすると、小さい正三角形6個分。",
            "外側の細い三角形と白い正三角形は底辺も高さも同じなので、どちらも同じ1個分。全体は 6＋6＋6＝18個分。",
            "1個分の面積 ＝ " + S + " ÷ 18 ＝ " + fmt(unit) + " cm²。",
            "かげは 6＋6＝12個分なので、" + fmt(unit) + " × 12 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderHex18Svg
    },

    {
      id: "stage_oct8",
      chapter: "ch1",
      num: 2,
      title: "正八角形の「直径カット＆等積変形」",
      weaponTag: "Lab 5 ＋ Lab 1 ＋ Lab 6",
      briefing: {
        feature: "すべての辺と角が等しい「正八角形」。中心Oから8等分でき、直径AEを引くとちょうど左右半分（4切れずつ）に分かれます。",
        labIds: ["lab_cake_cut", "lab_equal_area", "lab_curve_clear"],
        roadmap: [
          "まず中心Oから8等分して直径AEを引き、「左半分＝4切れ分」をつかむ",
          "左半分の中の白い△ADEを「底辺OA＝OE ＆ 共通の高さ」で見比べ、何切れ分か見抜く",
          "最後に「左半分 − 白い△ADE」でかげの面積を紙で計算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const S = mode === "navi" ? 100 : pickDifferent([64, 80, 96, 100, 120], prevParam);
        const slice = S / 8;
        const half = S / 2;
        const ans = S / 4;
        return {
          stageId: "stage_oct8",
          paramKey: S,
          params: { totalArea: S },
          problemText: "面積が " + S + " cm² の正八角形ABCDEFGHがあります。かげをつけた部分（四角形ABCD）の面積を求めなさい。",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_cake_cut",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ 8等分カット ＆ 直径AE",
              prompt: "正八角形を中心Oから8等分して青い直径AEを引くと、左半分（ABCDE）はケーキ何切れ分になる？",
              subGuide: "8切れをちょうど半分に分けよう。",
              choices: [
                { label: "3切れ分", ok: false },
                { label: "4切れ分", ok: true },
                { label: "5切れ分", ok: false }
              ],
              wrongHint: "全体が8切れ分だから、直径AEで半分に切ると 8 ÷ 2 ＝ 4切れ分だよ。",
              logText: "① 左半分（ABCDE） ＝ 全体の半分 ＝ 4切れ分（" + fmt(half) + " cm²）"
            },
            {
              type: "choice",
              labId: "lab_equal_area",
              revealDuring: 2,
              experiment: {
                key: "showHeight",
                buttonLabel: "共通の高さの線を引いてみる",
                doneLabel: "底辺OA＝OE＆高さ同じ！（確認済）",
                note: "黄色の△OADとオレンジの△ODEは、底辺が同じ半径（OA＝OE）で頂点Dからの高さも共通！だからどちらも1切れ分だよ。"
              },
              kicker: "ステップ 2 / 4 ｜ 白い△ADEは何切れ分？",
              prompt: "図の黄色（△OAD）とオレンジ（△ODE）を見比べよう！オレンジはケーキ1切れ分。高さの線を引いて確かめると、白い△ADE全体では何切れ分？",
              subGuide: "「共通の高さの線を引いてみる」を押してから答えよう。",
              choices: [
                { label: "1切れ分", ok: false },
                { label: "2切れ分", ok: true },
                { label: "3切れ分", ok: false }
              ],
              wrongHint: "OAとOEは同じ長さで、てっぺんDからの高さも共通。黄色も1切れ分だから、合わせて 1＋1＝2切れ分だよ。",
              logText: "② 白い△ADE ＝ 黄(1切れ) ＋ オレンジ(1切れ) ＝ 2切れ分"
            },
            {
              type: "number",
              labId: "lab_cake_cut",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 1切れ分の面積を紙で計算しよう",
              prompt: "正八角形全体（" + S + " cm²）を8等分すると、ケーキ1切れ分の面積は何 cm²？",
              subGuide: "手元の紙で「" + S + " ÷ 8」を計算して入力しよう（小数になってもOK）。",
              answer: slice,
              unit: "cm²",
              wrongHint: "全体の " + S + " を8で割ってみよう（半分にして、もう1回半分、さらに半分！）。",
              logText: "③ 1切れ分の面積 ＝ " + S + " ÷ 8 ＝ " + fmt(slice) + " cm²"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：左半分 − 白い△ADE",
              prompt: "かげのABCDは「左半分4切れ − 白い△ADE 2切れ ＝ 2切れ分」！面積は何 cm²？",
              subGuide: "手元の紙で「1切れ分（" + fmt(slice) + "） × 2」を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: "1切れ分（" + fmt(slice) + " cm²）の2個分だよ。",
              logText: "④ かげの面積 ＝ " + fmt(slice) + " × 2 ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 5「ケーキカット」・Lab 1「底辺分け」・Lab 6「全体 − 白」を使うよ！まず直径AEを引いて左半分（4切れ）を見よう。",
            "ヒント2（補助線）：中心Oは直径AEの真ん中（OA＝OE）で、頂点Dからの高さも共通！だから△OAD（黄）と△ODE（オレンジ）はどちらも1切れ分だよ。",
            "ヒント3（あらすじ）：左半分（4切れ）から白い△ADE（2切れ）を引くと、かげはちょうど2切れ分（全体 ÷ 4）になるよ。"
          ],
          summarySteps: [
            "正八角形を中心Oから8等分すると、1切れ分 ＝ " + S + " ÷ 8 ＝ " + fmt(slice) + " cm²。直径AEの左半分は4切れ分。",
            "OA＝OE（底辺同じ）で頂点Dからの高さも共通なので、△OAD ＝ △ODE ＝ 1切れ分。よって白い△ADEは2切れ分。",
            "かげのABCD ＝ 左半分4切れ − 白2切れ ＝ 2切れ分 ＝ " + fmt(slice) + " × 2 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderOct8Svg
    },

    {
      id: "stage_sq_arc",
      chapter: "ch1",
      num: 3,
      title: "正方形とおうぎ形の「パタンと引っ越し」",
      weaponTag: "Lab 6 ＋ Lab 4 ＋ Lab 2",
      hasAnim: true,
      briefing: {
        feature: "正方形の中に、角Aを中心とするおうぎ形が入っています。対角線ACを境に左右がぴったり同じ形なので、3.14を使わずに解くことができます。",
        labIds: ["lab_curve_clear", "lab_center_beam", "lab_iso_right"],
        roadmap: [
          "対角線ACで左のかげをパタンと折り返し、曲線（3.14）を消して「△ADC − 白い直角二等辺三角形」にする",
          "白い三角形の一番長い辺AEが「おうぎ形の半径」であることを見つける",
          "白い三角形を「4枚合体で正方形」にして面積を出し、△ADCから引き算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 6 : pickDifferent([4, 6, 8, 10, 12], prevParam);
        const triHalf = (a * a) / 2;
        const triSmall = (a * a) / 4;
        const ans = triHalf - triSmall;
        return {
          stageId: "stage_sq_arc",
          paramKey: a,
          params: { side: a },
          problemText: "1辺の長さが " + a + " cm の正方形ABCDの中に、Aを中心とするおうぎ形が入っています。かげをつけた部分の面積の和を求めなさい。",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_curve_clear",
              revealDuring: 1,
              kicker: "ステップ 1 / 5 ｜ パタンと折り返す折り目を選ぼう",
              prompt: "左のかげを反対側へピッタリ引っ越しさせて曲線（3.14）を消すには、どの線を折り目にすればいい？",
              subGuide: "図の赤い点線を見てみよう。",
              choices: [
                { label: "対角線 AC", ok: true },
                { label: "横の線 EF", ok: false },
                { label: "辺 BC", ok: false }
              ],
              wrongHint: "正方形をちょうど斜めに真っ二つにする「対角線 AC」で折るとピッタリ重なるよ。",
              logText: "① 対角線ACでパタンと折り返し！かげの合計 ＝ 「△ADC − 白い△AF'E」",
              triggerFold: true
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 2,
              kicker: "ステップ 2 / 5 ｜ 右上半分（△ADC）の面積を計算",
              prompt: "合体したかげが入っている右上半分 △ADC（正方形の半分）の面積は何 cm²？",
              subGuide: "手元の紙で「" + a + " × " + a + " ÷ 2」を計算しよう。",
              answer: triHalf,
              unit: "cm²",
              wrongHint: "底辺 " + a + " cm、高さ " + a + " cm の直角三角形だよ（" + a + " × " + a + " ÷ 2）。",
              logText: "② △ADC（正方形の半分） ＝ " + a + " × " + a + " ÷ 2 ＝ " + fmt(triHalf) + " cm²"
            },
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 3,
              kicker: "ステップ 3 / 5 ｜ 辺AEの長さを見つけよう！",
              prompt: "つぎに引く白い直角二等辺三角形△AF'Eに注目！図の赤い線AEは、角Aを中心とするおうぎ形の「半径」だよ。AEの長さは何 cm？",
              subGuide: "赤い丸印がついたAD（正方形の1辺）とAEを比べてみよう。",
              answer: a,
              unit: "cm",
              wrongHint: "点Dも点Eもおうぎ形のフチ（円周）の上にあるよ！中心Aからの長さ（半径）はどちらも同じ " + a + " cm だね。",
              logText: "③ 辺AEはおうぎ形の半径だから、正方形の1辺と同じ " + a + " cm！"
            },
            {
              type: "number",
              labId: "lab_iso_right",
              revealDuring: 4,
              experiment: {
                key: "combine4",
                buttonLabel: "同じ三角形を4枚合体させてみる",
                doneLabel: "1辺" + a + "cmの正方形が完成！（確認済）",
                note: "白い直角二等辺三角形を4枚くっつけると、1辺 " + a + " cm の正方形になるね！だから1枚分はその 4分の1 だよ。"
              },
              kicker: "ステップ 4 / 5 ｜ 4枚合体ワザで白い△AF'Eの面積を出す",
              prompt: "一番長い辺（AE）が " + a + " cm の直角二等辺三角形を4枚合体させると「1辺 " + a + " cm の正方形」になるよ！1枚分（白い△AF'E）の面積は何 cm²？",
              subGuide: "まず「同じ三角形を4枚合体させてみる」を押して確認し、紙で「" + a + " × " + a + " ÷ 4」を計算しよう。",
              answer: triSmall,
              unit: "cm²",
              wrongHint: "1辺 " + a + " cm の正方形の面積（" + a + " × " + a + " ＝ " + (a * a) + "）を 4 で割ってみよう。",
              logText: "④ 白い△AF'E ＝ " + a + " × " + a + " ÷ 4 ＝ " + fmt(triSmall) + " cm²"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 5,
              kicker: "ステップ 5 / 5 ｜ ゴール：△ADC − 白い△AF'E",
              prompt: "「△ADC（" + fmt(triHalf) + " cm²） − 白い△AF'E（" + fmt(triSmall) + " cm²）」を計算して、かげの面積の和を求めよう！",
              subGuide: "手元の紙で引き算して入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: fmt(triHalf) + " − " + fmt(triSmall) + " を計算しよう。",
              logText: "⑤ かげの合計 ＝ " + fmt(triHalf) + " − " + fmt(triSmall) + " ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：3.14は不要！Lab 6「パタンと引っ越し」・Lab 4「半径は同じ」・Lab 2「直角二等辺三角形の4枚合体」を使うよ。",
            "ヒント2（折り返し）：対角線ACで左のかげを折り返すと、「△ADC（正方形の半分） − 白い直角二等辺三角形△AF'E」になるよ。",
            "ヒント3（あらすじ）：AEは半径だから " + a + " cm。白い△AF'Eは4枚集めると1辺 " + a + " cmの正方形（" + a + "×" + a + "÷4）！これを△ADCから引こう。"
          ],
          summarySteps: [
            "対角線ACで左のかげを折り返すと曲線が消え、「△ADC − 白い△AF'E」になる。",
            "△ADC（正方形の半分） ＝ " + a + " × " + a + " ÷ 2 ＝ " + fmt(triHalf) + " cm²。",
            "AEはおうぎ形の半径なので " + a + " cm。直角二等辺三角形△AF'Eは4枚合体で1辺 " + a + " cmの正方形になるため、" + a + " × " + a + " ÷ 4 ＝ " + fmt(triSmall) + " cm²。",
            "かげの合計 ＝ " + fmt(triHalf) + " − " + fmt(triSmall) + " ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderSqArcSvg
    },

    {
      id: "stage_deg30",
      chapter: "ch1",
      num: 4,
      title: "30°の秘密「正三角形の半分」と全体−白",
      weaponTag: "Lab 4 ＋ Lab 3 ＋ Lab 6",
      briefing: {
        feature: "中心角90°のおうぎ形のフチ（円周）に、弧を3等分する点P・Qがあります。このままでは公式が使えない四角形APQBですが、中心Oと結ぶと見えてきます。",
        labIds: ["lab_center_beam", "lab_deg30", "lab_curve_clear"],
        roadmap: [
          "中心Oからフチの点P・Qへ「中心ビーム」を引き、3つの同じ二等辺三角形に分ける",
          "できた30°の三角形を「鏡写し」にして正三角形を作り、高さを自分で発見する",
          "最後に「30°の三角形3つ分 − 白い直角三角形△OAB」を紙で計算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 12 : pickDifferent([6, 8, 10, 12, 16], prevParam);
        const halfR = r / 2;
        const tri30 = (r * halfR) / 2;
        const sum3 = tri30 * 3;
        const whiteOAB = (r * r) / 2;
        const ans = sum3 - whiteOAB;
        return {
          stageId: "stage_deg30",
          paramKey: r,
          params: { radius: r },
          problemText: "半径が " + r + " cm、中心角が90°のおうぎ形OABがあります。P、QはAからBまでの円周部分を3等分する点です。四角形APQBの面積を求めなさい。",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_center_beam",
              revealDuring: 1,
              kicker: "ステップ 1 / 5 ｜ 中心OからP・Qへ「中心ビーム」",
              prompt: "図の青い点線のように中心OからP・Qへ補助線を引くと、同じ形の二等辺三角形が3つできるよ。1つ分の中心角（？°）は何度？",
              subGuide: "直角（90°）をちょうど3等分してみよう。",
              choices: [
                { label: "15°", ok: false },
                { label: "30°", ok: true },
                { label: "45°", ok: false }
              ],
              wrongHint: "90°を3等分するから、90 ÷ 3 ＝ 30° だよ。",
              logText: "① 中心ビームOP・OQで、中心角 30° の同じ二等辺三角形が3つ出現！"
            },
            {
              type: "number",
              labId: "lab_deg30",
              revealDuring: 2,
              experiment: {
                key: "mirror30",
                buttonLabel: "右に鏡写しして正三角形を作る！",
                doneLabel: "正三角形OPP'が出現！（確認済）",
                note: "30°＋30°＝60°で2辺が半径 " + r + " cm だから、赤い枠は「3辺すべて " + r + " cm の正三角形」になったね！"
              },
              kicker: "ステップ 2 / 5 ｜ 30°の三角形の「高さPH」を自分で発見！",
              prompt: "まず「右に鏡写しして正三角形を作る！」ボタンを押してみよう。赤い正三角形の1辺が " + r + " cm だとわかったら、そのちょうど半分にあたる高さPHは何 cm？",
              subGuide: "正三角形の1辺（" + r + " cm）を2で割って入力しよう。",
              answer: halfR,
              unit: "cm",
              wrongHint: "鏡写しで作った赤い正三角形は、どの辺も半径と同じ " + r + " cm。高さPHはその半分（" + r + " ÷ 2）だよ。",
              logText: "② 鏡写しで正三角形が出現！高さPH ＝ " + r + " ÷ 2 ＝ " + fmt(halfR) + " cm"
            },
            {
              type: "number",
              labId: "lab_deg30",
              revealDuring: 3,
              kicker: "ステップ 3 / 5 ｜ 30°の三角形1個分の面積を紙で計算",
              prompt: "底辺OA（半径 " + r + " cm）、いま見つけた高さPH（" + fmt(halfR) + " cm）を使って、30°の三角形△OAP 1個分の面積は何 cm²？",
              subGuide: "手元の紙で「底辺 " + r + " × 高さ " + fmt(halfR) + " ÷ 2」を計算しよう。",
              answer: tri30,
              unit: "cm²",
              wrongHint: "三角形の面積 ＝ 底辺(" + r + ") × 高さ(" + fmt(halfR) + ") ÷ 2 を紙で計算しよう。",
              logText: "③ 30°の三角形1個分 ＝ " + r + " × " + fmt(halfR) + " ÷ 2 ＝ " + fmt(tri30) + " cm²（3つで " + fmt(sum3) + " cm²）"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 4,
              kicker: "ステップ 4 / 5 ｜ あとで引く「白い△OAB」の面積",
              prompt: "図の黄色く光った直角三角形△OAB（底辺 " + r + " cm、高さ " + r + " cm）の面積は何 cm²？",
              subGuide: "手元の紙で「" + r + " × " + r + " ÷ 2」を計算しよう。",
              answer: whiteOAB,
              unit: "cm²",
              wrongHint: "OA＝" + r + " cm、OB＝" + r + " cm、角O＝90° だから " + r + " × " + r + " ÷ 2 だよ。",
              logText: "④ 白い△OAB ＝ " + r + " × " + r + " ÷ 2 ＝ " + fmt(whiteOAB) + " cm²"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 5,
              kicker: "ステップ 5 / 5 ｜ ゴール：3つ分の合計 − 白い△OAB",
              prompt: "30°の三角形3つ分の合計（" + fmt(sum3) + " cm²）から、白い△OAB（" + fmt(whiteOAB) + " cm²）を引くと、四角形APQBの面積は何 cm²？",
              subGuide: "手元の紙で「" + fmt(sum3) + " − " + fmt(whiteOAB) + "」を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: fmt(sum3) + " − " + fmt(whiteOAB) + " を計算しよう。",
              logText: "⑤ 四角形APQB ＝ " + fmt(sum3) + " − " + fmt(whiteOAB) + " ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「中心ビーム」・Lab 3「30°の秘密」・Lab 6「全体 − 白」を使うよ！中心OからP・Qへ線を引こう。",
            "ヒント2（鏡写し）：中心角30°の△OAPを右に鏡写しすると1辺 " + r + " cmの正三角形ができる！だから高さPHはその半分の " + fmt(halfR) + " cm だよ。",
            "ヒント3（あらすじ）：「30°の三角形（" + r + "×" + fmt(halfR) + "÷2）× 3個」から、白い直角三角形△OAB（" + r + "×" + r + "÷2）を引こう。"
          ],
          summarySteps: [
            "中心OからP・Qへ中心ビームを引くと、中心角30°の同じ二等辺三角形が3つできる。",
            "△OAPを鏡写しすると1辺 " + r + " cmの正三角形ができるため、高さは半分の " + fmt(halfR) + " cm。",
            "30°の三角形1個分 ＝ " + r + " × " + fmt(halfR) + " ÷ 2 ＝ " + fmt(tri30) + " cm²。3つ合計 ＝ " + fmt(sum3) + " cm²。",
            "白い△OAB ＝ " + r + " × " + r + " ÷ 2 ＝ " + fmt(whiteOAB) + " cm²。よって四角形APQB ＝ " + fmt(sum3) + " − " + fmt(whiteOAB) + " ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderDeg30Svg
    }
,
    {
      id: "stage_dodec12",
      chapter: "ch1",
      num: 5,
      title: "正十二角形の面積（ケーキカット＋30°）",
      weaponTag: "Lab 5 ＋ Lab 3",
      briefing: {
        feature: "すべての辺と角が等しい「正十二角形」。そのままでは公式が使えませんが、中心Oから12等分すると中心角30°の同じ二等辺三角形が12個できます。",
        labIds: ["lab_cake_cut", "lab_deg30"],
        roadmap: [
          "まず中心Oから12個の頂点へ線を引いてケーキカットし、1切れの中心角（30°）を見つける",
          "1切れ（30°の二等辺三角形）を鏡写しにして正三角形を作り、高さを自分で発見する",
          "1切れ分の面積を紙で計算し、12倍して正十二角形全体の面積を出す！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 6 : pickDifferent([4, 6, 8, 10, 12], prevParam);
        const halfR = r / 2;
        const slice = (r * halfR) / 2;
        const ans = slice * 12;
        return {
          stageId: "stage_dodec12",
          paramKey: r,
          params: { radius: r },
          problemText: "半径が " + r + " cm の円の中にぴったり入る正十二角形があります。この正十二角形の面積を求めなさい。",
          soloPrompt: "この正十二角形全体の面積は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_cake_cut",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ 中心Oから12等分ケーキカット",
              prompt: "正十二角形を中心Oから12等分すると、同じ二等辺三角形が12切れできるよ。1切れ分の中心角（360° ÷ 12）は何度？",
              subGuide: "1周360°を12等分して考えよう。",
              choices: [
                { label: "20°", ok: false },
                { label: "30°", ok: true },
                { label: "45°", ok: false }
              ],
              wrongHint: "360 ÷ 12 を計算してみよう（36 ÷ 12 ＝ 3 だから 30° だよ）。",
              logText: "① 12等分すると、中心角 30° の同じ二等辺三角形が12個！"
            },
            {
              type: "number",
              labId: "lab_deg30",
              revealDuring: 2,
              experiment: {
                key: "mirror30",
                buttonLabel: "下に鏡写しして正三角形を作る！",
                doneLabel: "1辺 " + r + "cm の正三角形が出現！（確認済）",
                note: "30°＋30°＝60°で2辺が半径 " + r + " cm だから、赤い枠は1辺 " + r + " cmの正三角形！高さはそのちょうど半分だね。"
              },
              kicker: "ステップ 2 / 4 ｜ 30°の1切れを鏡写しして高さを発見！",
              prompt: "1切れ（30°）を大きく拡大したよ！「下に鏡写しして正三角形を作る！」を押して確認したら、高さは何 cm？",
              subGuide: "正三角形の1辺（半径 " + r + " cm）の半分を入力しよう。",
              answer: halfR,
              unit: "cm",
              wrongHint: "鏡写しでできた正三角形の1辺は半径と同じ " + r + " cm。高さはその半分（" + r + " ÷ 2）だよ。",
              logText: "② 鏡写しで正三角形が出現！高さ ＝ " + r + " ÷ 2 ＝ " + fmt(halfR) + " cm"
            },
            {
              type: "number",
              labId: "lab_deg30",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ ケーキ1切れ分の面積を紙で計算",
              prompt: "底辺（半径 " + r + " cm）と高さ（" + fmt(halfR) + " cm）を使って、1切れ分の面積は何 cm²？",
              subGuide: "手元の紙で「" + r + " × " + fmt(halfR) + " ÷ 2」を計算しよう。",
              answer: slice,
              unit: "cm²",
              wrongHint: "三角形の面積 ＝ 底辺(" + r + ") × 高さ(" + fmt(halfR) + ") ÷ 2 を紙で計算しよう。",
              logText: "③ 1切れ分の面積 ＝ " + r + " × " + fmt(halfR) + " ÷ 2 ＝ " + fmt(slice) + " cm²"
            },
            {
              type: "number",
              labId: "lab_cake_cut",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：12個分を合計しよう！",
              prompt: "正十二角形全体は、いま求めた1切れ（" + fmt(slice) + " cm²）が12個分！全体の面積は何 cm²？",
              subGuide: "手元の紙で「" + fmt(slice) + " × 12」を筆算して入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: "1切れ " + fmt(slice) + " cm² の12倍（" + fmt(slice) + " × 12）を計算しよう。",
              logText: "④ 正十二角形全体 ＝ " + fmt(slice) + " × 12 ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 5「ケーキカット」と Lab 3「30°の秘密」を使うよ！中心Oから12等分すると中心角30°の三角形が12個できるよ。",
            "ヒント2（鏡写し）：30°の二等辺三角形（底辺 " + r + " cm）を鏡写しすると正三角形ができる → 高さは半径の半分の " + fmt(halfR) + " cm！",
            "ヒント3（あらすじ）：1切れの面積（" + r + " × " + fmt(halfR) + " ÷ 2）を出して、12個分をかけよう。"
          ],
          summarySteps: [
            "正十二角形を中心から12等分すると、中心角 360°÷12＝30° の二等辺三角形が12個できる。",
            "1切れを鏡写しすると1辺 " + r + " cm の正三角形になるため、高さは半分の " + fmt(halfR) + " cm。",
            "1切れの面積 ＝ " + r + " × " + fmt(halfR) + " ÷ 2 ＝ " + fmt(slice) + " cm²。",
            "正十二角形全体 ＝ " + fmt(slice) + " × 12 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderDodec12Svg
    },

    {
      id: "stage_merge180",
      chapter: "ch1",
      num: 6,
      title: "2つのおうぎ形の「110°＋70°合体」",
      weaponTag: "Lab 6 ＋ Lab 7 ＋ Lab 9",
      briefing: {
        feature: "110° や 70° のままでは 360° で割り切れず計算が大変ですが、2つのおうぎ形は「半径が同じ」なのでピタッと合体できます。",
        labIds: ["lab_curve_clear", "lab_polygon_angle", "lab_perimeter_sort"],
        roadmap: [
          "半径が同じことを確かめて、2つの中心角を足し算で合体させる",
          "合体すると「ちょうど半円（円1個分の半分）」に変身することを実験で確認する",
          "まず「半径 × 半径 ÷ 2」を計算し、最後に1回だけ 3.14 をかけて面積を出す！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "6_110", r: 6, a: 110, b: 70 },
          { key: "4_125", r: 4, a: 125, b: 55 },
          { key: "8_130", r: 8, a: 130, b: 50 },
          { key: "10_115", r: 10, a: 115, b: 65 },
          { key: "6_140", r: 6, a: 140, b: 40 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const r = chosen.r, a = chosen.a, b = chosen.b;
        const prePi = (r * r) / 2;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_merge180",
          paramKey: chosen.key,
          params: { r: r, a: a, b: b },
          problemText: "半径が " + r + " cm で、中心角が " + a + "° のおうぎ形と " + b + "° のおうぎ形があります。2つのおうぎ形の面積の和を求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "2つのおうぎ形の面積の和は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ 中心角を合体させよう",
              prompt: "2つとも半径が同じ " + r + " cm だから、くっつけて1つのおうぎ形にできるよ！中心角を合わせると全部で何度？",
              subGuide: "「" + a + " ＋ " + b + "」を計算して入力しよう。",
              answer: 180,
              unit: "°",
              wrongHint: a + " ＋ " + b + " をたしてみよう。ちょうどキリのいい角度になるよ！",
              logText: "① 同じ半径だから合体OK！中心角の合計 ＝ " + a + "°＋" + b + "° ＝ 180°"
            },
            {
              type: "choice",
              labId: "lab_curve_clear",
              revealDuring: 2,
              experiment: {
                key: "merge180",
                buttonLabel: "2つのおうぎ形を合体させてみる！",
                doneLabel: "ぴったり半円（180°）に変身！（確認済）",
                note: "バラバラだと割り切れなかった2つが、合体させるとちょうど「半径 " + r + " cm の半円」に変身したね！"
              },
              kicker: "ステップ 2 / 4 ｜ 合体した形を確かめよう",
              prompt: "まず「2つのおうぎ形を合体させてみる！」を押して変身させよう！中心角 180° は、円1個分のちょうどどれくらい？",
              subGuide: "円1周は 360° だよ。",
              choices: [
                { label: "4分の1（÷4）", ok: false },
                { label: "半分・半円（÷2）", ok: true },
                { label: "3分の1（÷3）", ok: false }
              ],
              wrongHint: "1周360°のうち180°だから、ちょうど半分（360 ÷ 180 ＝ 2 → 半円）だよ。",
              logText: "② 中心角180° ＝ 半径 " + r + " cm の円1個分のちょうど半分（半円）！"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 3.14をかける前の数を出そう",
              prompt: "半円の面積 ＝「半径(" + r + ") × 半径(" + r + ") ÷ 2 × 3.14」。まず 3.14 をかける前の数（" + r + " × " + r + " ÷ 2）はいくつ？",
              subGuide: "先にここを計算しておくと、3.14の筆算が1回だけでラクになるよ。",
              answer: prePi,
              unit: "",
              wrongHint: r + " × " + r + " ＝ " + (r * r) + "。半円なのでそれを 2 で割ろう。",
              logText: "③ 3.14の前をまとめる ＝ " + r + " × " + r + " ÷ 2 ＝ " + fmt(prePi)
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + fmt(prePi) + " × 3.14」を筆算して、面積の和を求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: fmt(prePi) + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "④ 面積の和 ＝ " + fmt(prePi) + " × 3.14 ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：1つずつ計算しようとしないのがコツ！Lab 6・Lab 7の「合体まとめワザ」を使おう。",
            "ヒント2（合体）：どちらも半径 " + r + " cm で同じだから、くっつけると " + a + "°＋" + b + "°＝180° のぴったり「半円」になるよ！",
            "ヒント3（あらすじ）：半径 " + r + " cm の半円 ＝ " + r + " × " + r + " ÷ 2 × 3.14 ＝ " + fmt(prePi) + " × 3.14 を紙で筆算しよう。"
          ],
          summarySteps: [
            "半径がどちらも " + r + " cm で同じなので、2つのおうぎ形を合体できる。",
            "中心角の合計 ＝ " + a + "°＋" + b + "° ＝ 180°（ちょうど半円1個分！）。",
            "半円の面積 ＝ " + r + " × " + r + " ÷ 2 × 3.14 ＝ " + fmt(prePi) + " × 3.14 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderMerge180Svg
    },

    {
      id: "stage_semi_rot",
      chapter: "ch1",
      num: 7,
      title: "半円の回転と「全体 − 白」（半円が消える！）",
      weaponTag: "Lab 6 ＋ Lab 11",
      briefing: {
        feature: "同じ大きさの半円が2つ重なっています。かげの部分は三日月のような変な形ですが、「全体 − 白い半円」で考えると、2つの半円が丸ごと打ち消し合います。",
        labIds: ["lab_curve_clear", "lab_common_r2"],
        roadmap: [
          "全体（上の半円 ＋ おうぎ形ABB'）から白い下の半円を引くと、半円が消えて「おうぎ形ABB'」だけが残ることを実験で確認する",
          "残ったおうぎ形の半径が「半円の半径」ではなく「直径 AB」であることに気づく",
          "おうぎ形の面積（半径×半径 ÷ 等分数 × 3.14）を紙で筆算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "12_30", d: 12, deg: 30 },
          { key: "6_30", d: 6, deg: 30 },
          { key: "12_60", d: 12, deg: 60 },
          { key: "8_45", d: 8, deg: 45 },
          { key: "10_36", d: 10, deg: 36 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const d = chosen.d, deg = chosen.deg;
        const div = 360 / deg;
        const prePi = (d * d) / div;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_semi_rot",
          paramKey: chosen.key,
          params: { d: d, deg: deg },
          problemText: "直径が " + d + " cm の半円を、点Aを中心にして矢印の向きに " + deg + "° 回転させました。かげをつけた部分の面積を求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "かげをつけた部分の面積は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_curve_clear",
              revealDuring: 1,
              experiment: {
                key: "rotBack",
                buttonLabel: "同じ半円どうしを引き算してみる！",
                doneLabel: "半円が消えておうぎ形ABB'だけ残った！（確認済）",
                note: "（上の半円 ＋ おうぎ形ABB'） − 下の白い半円 ＝ 半円がまるごと消えて「おうぎ形ABB'」だけになるよ！"
              },
              kicker: "ステップ 1 / 5 ｜ 「全体 − 白」で半円を消そう！",
              prompt: "まず「同じ半円どうしを引き算してみる！」ボタンを押してみよう！2つの半円が打ち消し合うと、かげの面積はどの形と同じになる？",
              subGuide: "オレンジに光った形を見て答えよう。",
              choices: [
                { label: "おうぎ形 ABB'（中心角 " + deg + "°）", ok: true },
                { label: "半円 1個分", ok: false },
                { label: "三角形 ABB'", ok: false }
              ],
              wrongHint: "全体＝（上の半円＋おうぎ形ABB'）。そこから同じ大きさの下の半円を引くと、残るのは「おうぎ形ABB'」だけだよ。",
              logText: "① （半円＋おうぎ形ABB'）− 半円 ＝ おうぎ形ABB' 1個分と同じ！"
            },
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 2,
              kicker: "ステップ 2 / 5 ｜ ひっかけ注意！おうぎ形の半径は何 cm？",
              prompt: "オレンジに光ったおうぎ形ABB'の「半径（赤い線 AB の長さ）」は何 cm？",
              subGuide: "半円の半径（" + fmt(d / 2) + " cm）と間違えやすい超重要ポイント！点Aから点Bまでの長さを見よう。",
              answer: d,
              unit: "cm",
              wrongHint: "おうぎ形ABB'は点Aを中心にして点Bが回転してできた形だから、半径ABは半円の「直径」そのままの " + d + " cm だよ！",
              logText: "② おうぎ形ABB'の半径 ＝ 辺AB ＝ " + d + " cm（半円の直径と同じ！）"
            },
            {
              type: "number",
              labId: "lab_cake_cut",
              revealDuring: 3,
              kicker: "ステップ 3 / 5 ｜ 円1周の何分の1？",
              prompt: "中心角 " + deg + "° のおうぎ形は、円1周（360°）をちょうど何等分した大きさ？（360 ÷ " + deg + "）",
              subGuide: "手元の紙で「360 ÷ " + deg + "」を計算しよう。",
              answer: div,
              unit: "等分",
              wrongHint: "360 ÷ " + deg + " を計算してみよう。",
              logText: "③ 中心角 " + deg + "° ＝ 円1周の " + fmt(div) + "分の1（÷" + fmt(div) + "）"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 5 ｜ 3.14をかける前の数を出そう",
              prompt: "おうぎ形ABB'の面積 ＝「半径(" + d + ") × 半径(" + d + ") ÷ " + fmt(div) + " × 3.14」。まず 3.14 の前（" + d + " × " + d + " ÷ " + fmt(div) + "）はいくつ？",
              subGuide: "分数で約分すると一瞬で暗算できるよ！",
              answer: prePi,
              unit: "",
              wrongHint: d + " × " + d + " ＝ " + (d * d) + " を " + fmt(div) + " で割ってみよう。",
              logText: "④ 3.14の前を整理 ＝ " + d + " × " + d + " ÷ " + fmt(div) + " ＝ " + fmt(prePi)
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 5,
              kicker: "ステップ 5 / 5 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + fmt(prePi) + " × 3.14」を筆算して、かげの面積を求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: fmt(prePi) + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "⑤ かげの面積 ＝ " + fmt(prePi) + " × 3.14 ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 6「全体 − 白」！全体（上の半円＋おうぎ形ABB'）から白い下の半円を引き算してみよう。",
            "ヒント2（変身）：同じ大きさの半円どうしが消えて、かげの面積は「おうぎ形ABB'（半径 " + d + " cm・中心角 " + deg + "°）」とまったく同じになるよ！",
            "ヒント3（あらすじ）：半径は直径と同じ " + d + " cm！ " + d + " × " + d + " ÷ " + fmt(div) + " × 3.14 ＝ " + fmt(prePi) + " × 3.14 を紙で計算しよう。"
          ],
          summarySteps: [
            "全体 ＝（上の半円 ＋ おうぎ形ABB'）。そこから同じ大きさの白い半円を引くと、半円が消えて「おうぎ形ABB'」だけが残る。",
            "おうぎ形ABB'の半径は半円の直径と同じ " + d + " cm、中心角は " + deg + "°（円1周の " + fmt(div) + "分の1）。",
            "かげの面積 ＝ " + d + " × " + d + " ÷ " + fmt(div) + " × 3.14 ＝ " + fmt(prePi) + " × 3.14 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderSemiRotSvg
    }
  ];

  const CHAPTERS = [
    { id: "ch1", name: "第1章：面積の分割・等積変形（全7問）", recLabs: ["lab_equal_area", "lab_iso_right", "lab_deg30", "lab_center_beam", "lab_cake_cut", "lab_curve_clear"] },
    { id: "ch2", name: "第2章：角度・折り返し・辺の長さ（全8問）", recLabs: ["lab_polygon_angle", "lab_fold_angle", "lab_center_beam", "lab_deg30"] },
    { id: "ch3", name: "第3章：周りの長さ① ひもかけ・半円（全5問）", recLabs: ["lab_perimeter_sort", "lab_center_beam"] },
    { id: "ch4", name: "第4章：周りの長さ② 曲線合体・花びら（全7問）", recLabs: ["lab_perimeter_sort", "lab_polygon_angle", "lab_center_beam"] },
    { id: "ch5", name: "第5章：図形の転がり・点の移動（全6問）", recLabs: ["lab_rolling", "lab_perimeter_sort"] },
    { id: "ch6", name: "第6章：算数星人・実戦チャレンジ編（全8問）", recLabs: ["lab_deg30", "lab_center_beam", "lab_common_r2", "lab_rotation", "lab_base_ratio", "lab_similarity"] }
  ];

  function getStageById(id) {
    return STAGES.find(function (s) { return s.id === id; }) || STAGES[0];
  }

  function getStagesByChapter(chId) {
    return STAGES.filter(function (s) { return (s.chapter || "ch1") === chId; });
  }

  function getChapterById(chId) {
    return CHAPTERS.find(function (c) { return c.id === chId; }) || CHAPTERS[0];
  }

  global.ZukeiAreaData = {
    CHAPTERS: CHAPTERS,
    STAGES: STAGES,
    getStageById: getStageById,
    getStagesByChapter: getStagesByChapter,
    getChapterById: getChapterById
  };
})(window);
