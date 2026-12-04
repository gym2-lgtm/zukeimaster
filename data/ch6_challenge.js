/* ==========================================================================
   data/ch6_challenge.js
   図解マスター：第6章 算数星人・実戦チャレンジ編（全8ステージ）
   - Stage 1（洛星中2026）：円の12等分点と面積の和（Lab 5 ＋ Lab 6）
   - Stage 2（第221問）：おうぎ形を重ねた図形（Lab 3 ＋ Lab 11）
   - Stage 3（第223問）：半円とおうぎ形の接点（Lab 4 ＋ Lab 15）
   - Stage 4（第102問）：正三角形と半円の共通部分（Lab 4 ＋ Lab 3 ＋ Lab 6）
   - Stage 5（第103問）：半円の中の図形 30°と15°（Lab 4 ＋ Lab 3 ＋ Lab 6）
   - Stage 6（第115問）：4つの長方形でできた正方形（Lab 14）
   - Stage 7（第254問）：135°のある五角形の面積（Lab 7 ＋ Lab 2）
   - Stage 8（第255問）：正方形と45°・90°回転合同（Lab 12）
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

  /* ----------------------------------------------------------------------
     Stage 1（洛星中2026）：円の12等分点と面積の和（90°弓形に合体！）
     ---------------------------------------------------------------------- */
  function renderRakusei12Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const merged = Boolean(exp.mergeRakusei) || rev >= 2;
    const r = params.r;

    const cx = 180, cy = 128, R = 92, deg = Math.PI / 180;
    const P = [];
    for (let i = 0; i < 12; i++) {
      const a = (-90 + i * 30) * deg;
      P.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
    }
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }
    function segPath(i1, i2) {
      return "M " + pt(P[i1]) + " A " + R + " " + R + " 0 0 1 " + pt(P[i2]) + " L " + pt(P[i1]) + " Z";
    }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 248" role="img" aria-label="円の12等分点と面積の和">';
    svg += '<rect x="1" y="1" width="358" height="246" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    if (!merged) {
      /* 元の配置：3つの緑の弓形（(11,0), (8,9), (5,6)） */
      svg += '<path d="' + segPath(11, 0) + '" fill="#a3e635" fill-opacity="0.75" stroke="#4d7c0f" stroke-width="1.6" />';
      svg += '<path d="' + segPath(8, 9) + '" fill="#a3e635" fill-opacity="0.75" stroke="#4d7c0f" stroke-width="1.6" />';
      svg += '<path d="' + segPath(5, 6) + '" fill="#a3e635" fill-opacity="0.75" stroke="#4d7c0f" stroke-width="1.6" />';
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">半径 ' + r + "cm の円を12等分（1目もり＝30°）</text>";
    } else {
      /* 合体表示：P0〜P3（0°〜90°）に全部集結！
         - 最も小さい三角形 P0-P1-P2（青）
         - 2番目に小さい三角形 P0-P2-P3（オレンジ）
         - 3つの弓形 (0,1), (1,2), (2,3)（緑）
         → ぴったり 90°のおうぎ形 − 直角二等辺三角形！ */
      svg += '<path d="M ' + cx + " " + cy + " L " + pt(P[0]) + " A " + R + " " + R + " 0 0 1 " + pt(P[3]) + ' Z" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3" />';
      svg += '<polygon points="' + pt(P[0]) + " " + pt(P[1]) + " " + pt(P[2]) + '" fill="#93c5fd" fill-opacity="0.82" stroke="#1976d2" stroke-width="1.8" />';
      svg += '<polygon points="' + pt(P[0]) + " " + pt(P[2]) + " " + pt(P[3]) + '" fill="#fdba74" fill-opacity="0.82" stroke="#ea580c" stroke-width="1.8" />';
      svg += '<path d="' + segPath(0, 1) + '" fill="#a3e635" fill-opacity="0.85" stroke="#4d7c0f" stroke-width="1.6" />';
      svg += '<path d="' + segPath(1, 2) + '" fill="#a3e635" fill-opacity="0.85" stroke="#4d7c0f" stroke-width="1.6" />';
      svg += '<path d="' + segPath(2, 3) + '" fill="#a3e635" fill-opacity="0.85" stroke="#4d7c0f" stroke-width="1.6" />';
      /* 中心Oからの90°直角マークと半径ライン */
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + P[0].x.toFixed(1) + '" y2="' + P[0].y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.2" />';
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + P[3].x.toFixed(1) + '" y2="' + P[3].y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.2" />';
      svg += '<rect x="' + cx + '" y="' + (cy - 12) + '" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.8" />';
      svg += '<text x="' + (cx + 28) + '" y="' + (cy - 12) + '" font-size="12" font-weight="bold" fill="#dc2626">90°</text>';
      svg += '<text x="' + (cx + 44) + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">半径 ' + r + "cm</text>";
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">5つのパーツが合体 ＝「90°おうぎ形 − 白い直角三角形」！</text>';
    }

    /* 12等分点 */
    for (let i = 0; i < 12; i++) {
      svg += '<circle cx="' + P[i].x.toFixed(1) + '" cy="' + P[i].y.toFixed(1) + '" r="3.6" fill="#0f172a" />';
    }
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1976d2" />';
    svg += '<text x="' + (cx - 14) + '" y="' + (cy + 14) + '" font-size="12" font-weight="bold" fill="#1976d2">O</text>';
    svg += '<text x="180" y="236" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">最小の三角形(青) ＋ 2番目の三角形(オレンジ) ＋ 緑3つ</text>';
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 2（第221問）：おうぎ形を重ねた図形（2:1→60°＋共通部分の相殺）
     ---------------------------------------------------------------------- */
  function renderOverlap221Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showTrick = Boolean(exp.trick221) || rev >= 2;
    const r = params.r;
    const ov = r / 2;

    /* スケール：半径R=144px、重なり ovPx=72px、全体幅 = 144+72 = 216px */
    const R = 144, ovPx = 72;
    const y0 = 198;
    const xO1 = 144;         /* 左の中心O1（右向きおうぎ形の中心） */
    const xO2 = xO1 + ovPx;  /* 右の中心O2（左向きおうぎ形の中心）= 216 */
    const xLeft = xO2 - R;   /* 72 */
    const xRight = xO1 + R;  /* 288 */
    const hPx = R * Math.sqrt(3) / 2; /* 124.7 */
    const yTop = y0 - hPx;   /* 73.3 */

    let svg = '<svg class="geo-svg" viewBox="0 0 360 236" role="img" aria-label="2つのおうぎ形を重ねた図形">';
    svg += '<rect x="1" y="1" width="358" height="234" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 上にはみ出す元の2つの90°おうぎ形の輪郭（薄線） */
    svg += '<path d="M ' + xO2 + " " + y0 + " L " + xLeft + " " + y0 + " A " + R + " " + R + " 0 0 1 " + xO2 + " " + (y0 - R) + ' Z" fill="none" stroke="#94a3b8" stroke-width="1.4" />';
    svg += '<path d="M ' + xO1 + " " + y0 + " L " + xO1 + " " + (y0 - R) + " A " + R + " " + R + " 0 0 1 " + xRight + " " + y0 + ' Z" fill="none" stroke="#94a3b8" stroke-width="1.4" />';

    /* 色のついた領域（左60°弧＋上水平線PQ＋右60°弧＋底辺） */
    const shadePath =
      "M " + xLeft + " " + y0 +
      " A " + R + " " + R + " 0 0 1 " + xO1 + " " + yTop.toFixed(1) +
      " L " + xO2 + " " + yTop.toFixed(1) +
      " A " + R + " " + R + " 0 0 1 " + xRight + " " + y0 + " Z";
    svg += '<path d="' + shadePath + '" fill="#fef08a" fill-opacity="0.72" stroke="#0f2942" stroke-width="2" />';

    /* 中央の長方形の縦点線と直角マーク */
    svg += '<line x1="' + xO1 + '" y1="' + y0 + '" x2="' + xO1 + '" y2="' + yTop.toFixed(1) + '" stroke="#475569" stroke-width="1.5" />';
    svg += '<line x1="' + xO2 + '" y1="' + y0 + '" x2="' + xO2 + '" y2="' + yTop.toFixed(1) + '" stroke="#475569" stroke-width="1.5" />';
    svg += '<rect x="' + xO1 + '" y="' + (y0 - 10) + '" width="10" height="10" fill="none" stroke="#475569" stroke-width="1.4" />';
    svg += '<rect x="' + (xO2 - 10) + '" y="' + (y0 - 10) + '" width="10" height="10" fill="none" stroke="#475569" stroke-width="1.4" />';

    if (showTrick) {
      /* 対角線 O2-P（赤）と O1-Q（青）で2:1直角三角形＆60°おうぎ形×2を可視化！ */
      svg += '<path d="M ' + xO2 + " " + y0 + " L " + xLeft + " " + y0 + " A " + R + " " + R + " 0 0 1 " + xO1 + " " + yTop.toFixed(1) + ' Z" fill="#93c5fd" fill-opacity="0.4" stroke="#1976d2" stroke-width="2.2" />';
      svg += '<path d="M ' + xO1 + " " + y0 + " L " + xRight + " " + y0 + " A " + R + " " + R + " 0 0 0 " + xO2 + " " + yTop.toFixed(1) + ' Z" fill="#fdba74" fill-opacity="0.4" stroke="#ea580c" stroke-width="2.2" />';
      svg += '<text x="' + (xO2 - 30) + '" y="' + (y0 - 14) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">60°</text>';
      svg += '<text x="' + (xO1 + 30) + '" y="' + (y0 - 14) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">60°</text>';
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">2：1だから60°！ 60°おうぎ形×2 ＝ 120°おうぎ形！</text>';
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">半径 ' + r + "cm の90°おうぎ形を2つ重ねた図形</text>";
    }

    svg += '<text x="' + xO1 + '" y="' + (yTop - 8).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">P</text>';
    svg += '<text x="' + xO2 + '" y="' + (yTop - 8).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">Q</text>';
    svg += '<text x="180" y="' + (y0 + 18) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">重なり ' + fmt(ov) + " cm（半径の半分！）</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 3（第223問）：半円とおうぎ形の接点（中心線＋ピラミッド相似）
     ---------------------------------------------------------------------- */
  function renderTangent223Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showLine = Boolean(exp.line223) || rev >= 2;
    const d = params.d, r1 = params.r1, r2 = params.r2;

    /* 幾何学的に正確な接点Eを計算（スケール k=11.5px/cm） */
    const maxH = Math.max(r2, d) + 2;
    const k = 152 / maxH;
    const r1Px = r1 * k;
    const r2Px = r2 * k;
    const dy = (r2 - r1) * k;
    const dist = (r1 + r2) * k;
    const W = Math.sqrt(Math.max(100, dist * dist - dy * dy));

    const xA = (360 - W) / 2;
    const yA = 44;
    const xD = xA + W;
    const yC = yA + r2Px + 14; /* 下に少し余裕 */
    const yO1 = yA + r1Px;
    const yCenterC = yA + r2Px;

    /* 接点E（O1とCを r1 : r2 に内分する点） */
    const t = r1 / (r1 + r2);
    const Ex = xA + W * t;
    const Ey = yO1 + (yCenterC - yO1) * t;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 236" role="img" aria-label="半円とおうぎ形の接点">';
    svg += '<rect x="1" y="1" width="358" height="234" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 長方形ABCD */
    svg += '<rect x="' + xA.toFixed(1) + '" y="' + yA + '" width="' + W.toFixed(1) + '" height="' + (yCenterC - yA).toFixed(1) + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* 左の半円（中心O1=(xA, yO1), 半径r1Px） */
    svg += '<path d="M ' + xA.toFixed(1) + " " + yA + " A " + r1Px.toFixed(1) + " " + r1Px.toFixed(1) + " 0 0 1 " + xA.toFixed(1) + " " + (yA + 2 * r1Px).toFixed(1) + '" fill="#dbeafe" fill-opacity="0.45" stroke="#1976d2" stroke-width="2" />';

    /* 右のおうぎ形（中心C=(xD, yCenterC), 半径r2Px） */
    svg += '<path d="M ' + xD.toFixed(1) + " " + yA + " A " + r2Px.toFixed(1) + " " + r2Px.toFixed(1) + " 0 0 0 " + (xD - r2Px).toFixed(1) + " " + yCenterC.toFixed(1) + '" fill="none" stroke="#ea580c" stroke-width="2" />';

    /* 水平線 FG（接点Eを通る） */
    svg += '<line x1="' + xA.toFixed(1) + '" y1="' + Ey.toFixed(1) + '" x2="' + xD.toFixed(1) + '" y2="' + Ey.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';

    if (showLine) {
      /* 中心O1と中心Cを結ぶ直線（必ず接点Eを通る！）＋ピラミッド相似を強調 */
      svg += '<polygon points="' + xA.toFixed(1) + "," + yO1.toFixed(1) + " " + xA.toFixed(1) + "," + Ey.toFixed(1) + " " + Ex.toFixed(1) + "," + Ey.toFixed(1) + '" fill="#93c5fd" fill-opacity="0.55" />';
      svg += '<polygon points="' + xD.toFixed(1) + "," + yCenterC.toFixed(1) + " " + xD.toFixed(1) + "," + Ey.toFixed(1) + " " + Ex.toFixed(1) + "," + Ey.toFixed(1) + '" fill="#fed7aa" fill-opacity="0.55" />';
      svg += '<line x1="' + xA.toFixed(1) + '" y1="' + yO1.toFixed(1) + '" x2="' + xD.toFixed(1) + '" y2="' + yCenterC.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<circle cx="' + xA.toFixed(1) + '" cy="' + yO1.toFixed(1) + '" r="4" fill="#1976d2" />';
      svg += '<text x="' + ((xA + Ex) / 2 + 8).toFixed(1) + '" y="' + ((yO1 + Ey) / 2 - 6).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#1d4ed8">' + r1 + "cm</text>";
      svg += '<text x="' + ((Ex + xD) / 2 + 8).toFixed(1) + '" y="' + ((Ey + yCenterC) / 2 - 4).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#c2410c">' + r2 + "cm</text>";
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">中心O1とCを結ぶと接点Eを通る！砂時計相似で比はそのまま！</text>';
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">半円（直径 ' + d + "cm）とおうぎ形（半径 " + r2 + "cm）が点Eで接する</text>";
    }

    svg += '<circle cx="' + Ex.toFixed(1) + '" cy="' + Ey.toFixed(1) + '" r="4.2" fill="#dc2626" />';
    svg += '<text x="' + (xA - 12).toFixed(1) + '" y="' + (yA + 4) + '" font-size="12.5" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (xD + 8).toFixed(1) + '" y="' + (yA + 4) + '" font-size="12.5" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + (xA - 12).toFixed(1) + '" y="' + (yCenterC + 5).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (xD + 8).toFixed(1) + '" y="' + (yCenterC + 5).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (xA - 12).toFixed(1) + '" y="' + (Ey + 4).toFixed(1) + '" font-size="12" font-weight="bold" fill="#1d4ed8">F</text>';
    svg += '<text x="' + (xD + 8).toFixed(1) + '" y="' + (Ey + 4).toFixed(1) + '" font-size="12" font-weight="bold" fill="#c2410c">G</text>';
    svg += '<text x="' + (Ex + 4).toFixed(1) + '" y="' + (Ey + 16).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#dc2626">E</text>';
    svg += '<text x="' + (xA - 28).toFixed(1) + '" y="' + yO1.toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">' + d + "cm</text>";
    svg += '<text x="' + (xD - r2Px / 2).toFixed(1) + '" y="' + (yCenterC + 18).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">半径 ' + r2 + "cm</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 4（第102問）：正三角形と半円の共通部分（120°おうぎ形に一致！）
     ---------------------------------------------------------------------- */
  function renderEqSemi102Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showBeam = Boolean(exp.beam102) || rev >= 2;
    const r = params.r;

    const ox = 180, oy = 194, R = 112, deg = Math.PI / 180;
    const A = { x: ox - R, y: oy };
    const B = { x: ox + R, y: oy };
    /* 点Q：Aから15°の線と半円の交点 → 中心角∠BOQ=30° */
    const Q = { x: ox + R * Math.cos(-30 * deg), y: oy + R * Math.sin(-30 * deg) };
    /* 点P：Aから75°の線と半円の交点 → 中心角∠AOP=30°（左から30°＝-150°） */
    const P = { x: ox + R * Math.cos(-150 * deg), y: oy + R * Math.sin(-150 * deg) };
    /* 正三角形の外枠（見やすく1辺をやや長めに描画） */
    const triL = 216;
    const Ttop = { x: A.x + triL * Math.cos(-75 * deg), y: A.y + triL * Math.sin(-75 * deg) };
    const Tbot = { x: A.x + triL * Math.cos(-15 * deg), y: A.y + triL * Math.sin(-15 * deg) };
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 236" role="img" aria-label="正三角形と半円の共通部分">';
    svg += '<rect x="1" y="1" width="358" height="234" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 半円（薄線）と正三角形（枠） */
    svg += '<path d="M ' + A.x + " " + oy + " A " + R + " " + R + " 0 0 1 " + B.x + " " + oy + ' Z" fill="#ffffff" stroke="#64748b" stroke-width="1.6" />';
    svg += '<polygon points="' + [A, Ttop, Tbot].map(pt).join(" ") + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';

    /* 共通部分（かげ：A→P→(弧PQ)→Q→A） */
    const ovPath = "M " + pt(A) + " L " + pt(P) + " A " + R + " " + R + " 0 0 1 " + pt(Q) + " Z";
    svg += '<path d="' + ovPath + '" fill="#fef08a" fill-opacity="0.72" stroke="#0f2942" stroke-width="2" />';

    if (showBeam) {
      /* 中心OからP・Qへビーム → おうぎ形OPQ(120°)＋△OAP(30°)−△OAQ(150°)！ */
      svg += '<path d="M ' + ox + " " + oy + " L " + pt(P) + " A " + R + " " + R + " 0 0 1 " + pt(Q) + ' Z" fill="#fdba74" fill-opacity="0.52" stroke="#ea580c" stroke-width="2.2" />';
      svg += '<polygon points="' + ox + "," + oy + " " + pt(A) + " " + pt(P) + '" fill="#93c5fd" fill-opacity="0.55" stroke="#1976d2" stroke-width="1.8" />';
      svg += '<polygon points="' + ox + "," + oy + " " + pt(A) + " " + pt(Q) + '" fill="none" stroke="#1976d2" stroke-width="1.8" stroke-dasharray="4 2" />';
      svg += '<text x="' + ox + '" y="' + (oy - 46) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#c2410c">120°</text>';
      svg += '<text x="' + (ox - 46) + '" y="' + (oy - 10) + '" font-size="11" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="' + (ox + 34) + '" y="' + (oy - 10) + '" font-size="11" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">△OAP(30°) ＝ △OAQ(150°) で打ち消し → 120°おうぎ形だけ！</text>';
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">正三角形と直径 ' + (2 * r) + "cm の半円の共通部分</text>";
    }

    svg += '<circle cx="' + ox + '" cy="' + oy + '" r="4" fill="#dc2626" />';
    svg += '<text x="' + ox + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">O</text>';
    svg += '<text x="' + (A.x - 12) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (A.x + 54) + '" y="' + (oy - 4) + '" font-size="11.5" font-weight="bold" fill="#0f2942">15°</text>';
    svg += '<text x="' + (P.x - 14).toFixed(1) + '" y="' + (P.y - 4).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#0f172a">P</text>';
    svg += '<text x="' + (Q.x + 12).toFixed(1) + '" y="' + (Q.y - 4).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#0f172a">Q</text>';
    svg += '<text x="180" y="226" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">直径 ' + (2 * r) + "cm（半径 " + r + "cm）</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 5（第103問）：半円の中の図形（30°と15° → 60°おうぎ形＋r²÷4）
     ---------------------------------------------------------------------- */
  function renderSemi103Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showBeam = Boolean(exp.beam103) || rev >= 2;
    const r = params.r;

    const ox = 180, oy = 192, R = 114, deg = Math.PI / 180;
    const A = { x: ox - R, y: oy };
    const B = { x: ox + R, y: oy };
    const P = { x: ox, y: oy - R }; /* 45°線との交点 → 真上！ */
    const Q = { x: ox + R * Math.cos(-30 * deg), y: oy + R * Math.sin(-30 * deg) };
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 236" role="img" aria-label="半円の中の図形">';
    svg += '<rect x="1" y="1" width="358" height="234" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<path d="M ' + A.x + " " + oy + " A " + R + " " + R + " 0 0 1 " + B.x + " " + oy + ' Z" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* ピンクのかげ A→P→(弧PQ)→Q→A */
    const shadePath = "M " + pt(A) + " L " + pt(P) + " A " + R + " " + R + " 0 0 1 " + pt(Q) + " Z";
    svg += '<path d="' + shadePath + '" fill="#fbcfe8" fill-opacity="0.72" stroke="#be185d" stroke-width="2" />';

    if (showBeam) {
      svg += '<path d="M ' + ox + " " + oy + " L " + pt(P) + " A " + R + " " + R + " 0 0 1 " + pt(Q) + ' Z" fill="#fdba74" fill-opacity="0.55" stroke="#ea580c" stroke-width="2.2" />';
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + P.x + '" y2="' + P.y + '" stroke="#dc2626" stroke-width="2.4" />';
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + Q.x.toFixed(1) + '" y2="' + Q.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" />';
      svg += '<rect x="' + (ox - 11) + '" y="' + (oy - 11) + '" width="11" height="11" fill="none" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="' + (ox + 26) + '" y="' + (oy - 44) + '" font-size="12.5" font-weight="bold" fill="#c2410c">60°</text>';
      svg += '<text x="' + (ox + 38) + '" y="' + (oy - 8) + '" font-size="11.5" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">中心ビームで「60°おうぎ形 ＋ △OAP(90°) − △OAQ(150°)」！</text>';
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">直径 ' + (2 * r) + "cm の半円の中の図形（30°と15°）</text>";
    }

    svg += '<circle cx="' + ox + '" cy="' + oy + '" r="4" fill="#dc2626" />';
    svg += '<text x="' + ox + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">O</text>';
    svg += '<text x="' + (A.x - 12) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (A.x + 54) + '" y="' + (oy - 4) + '" font-size="11.5" font-weight="bold" fill="#0f2942">15°</text>';
    svg += '<text x="' + (A.x + 42) + '" y="' + (oy - 24) + '" font-size="11.5" font-weight="bold" fill="#be185d">30°</text>';
    svg += '<text x="' + P.x + '" y="' + (P.y - 8) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f172a">P</text>';
    svg += '<text x="' + (Q.x + 12).toFixed(1) + '" y="' + (Q.y - 4).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#0f172a">Q</text>';
    svg += '<text x="180" y="226" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">半径 ＝ ' + r + " cm</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 6（第115問）：4つの長方形でできた正方形（面積比からABを求める）
     ---------------------------------------------------------------------- */
  function renderRectSplit115Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showRatio = Boolean(exp.ratio115) || rev >= 2;
    const tl = params.tl, tr = params.tr, bl = params.bl, br = params.br, side = params.side;
    const topSum = tl + tr, botSum = bl + br;
    const wTop = (side * tl) / topSum;
    const wBot = (side * bl) / botSum;

    const L = 164, x0 = 98, y0 = 42;
    const yMid = y0 + (L * topSum) / (side * side);
    const xTop = x0 + (L * wTop) / side;
    const xBot = x0 + (L * wBot) / side;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 238" role="img" aria-label="4つの長方形でできた正方形">';
    svg += '<rect x="1" y="1" width="358" height="236" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 4つの長方形 */
    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (xTop - x0).toFixed(1) + '" height="' + (yMid - y0).toFixed(1) + '" fill="#bbf7d0" stroke="#0f2942" stroke-width="1.8" />';
    svg += '<rect x="' + xTop.toFixed(1) + '" y="' + y0 + '" width="' + (x0 + L - xTop).toFixed(1) + '" height="' + (yMid - y0).toFixed(1) + '" fill="#dcfce7" stroke="#0f2942" stroke-width="1.8" />';
    svg += '<rect x="' + x0 + '" y="' + yMid.toFixed(1) + '" width="' + (xBot - x0).toFixed(1) + '" height="' + (y0 + L - yMid).toFixed(1) + '" fill="#dcfce7" stroke="#0f2942" stroke-width="1.8" />';
    svg += '<rect x="' + xBot.toFixed(1) + '" y="' + yMid.toFixed(1) + '" width="' + (x0 + L - xBot).toFixed(1) + '" height="' + (y0 + L - yMid).toFixed(1) + '" fill="#bbf7d0" stroke="#0f2942" stroke-width="1.8" />';

    /* 面積ラベル */
    svg += '<text x="' + ((x0 + xTop) / 2).toFixed(1) + '" y="' + ((y0 + yMid) / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">' + tl + "cm²</text>";
    svg += '<text x="' + ((xTop + x0 + L) / 2).toFixed(1) + '" y="' + ((y0 + yMid) / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">' + tr + "cm²</text>";
    svg += '<text x="' + ((x0 + xBot) / 2).toFixed(1) + '" y="' + ((yMid + y0 + L) / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f2942">' + bl + "cm²</text>";
    svg += '<text x="' + ((xBot + x0 + L) / 2).toFixed(1) + '" y="' + ((yMid + y0 + L) / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">' + br + "cm²</text>";

    /* AB区間を赤太線で強調 */
    svg += '<line x1="' + xTop.toFixed(1) + '" y1="' + yMid.toFixed(1) + '" x2="' + xBot.toFixed(1) + '" y2="' + yMid.toFixed(1) + '" stroke="#dc2626" stroke-width="3.6" />';
    svg += '<circle cx="' + xTop.toFixed(1) + '" cy="' + yMid.toFixed(1) + '" r="3.5" fill="#dc2626" />';
    svg += '<circle cx="' + xBot.toFixed(1) + '" cy="' + yMid.toFixed(1) + '" r="3.5" fill="#dc2626" />';
    svg += '<text x="' + (xTop + 6).toFixed(1) + '" y="' + (yMid + 14).toFixed(1) + '" font-size="12" font-weight="bold" fill="#dc2626">A</text>';
    svg += '<text x="' + (xBot - 10).toFixed(1) + '" y="' + (yMid - 6).toFixed(1) + '" font-size="12" font-weight="bold" fill="#dc2626">B</text>';

    if (showRatio) {
      svg += '<text x="' + ((x0 + xTop) / 2).toFixed(1) + '" y="' + (y0 - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">' + fmt(wTop) + "cm</text>";
      svg += '<text x="' + ((xTop + x0 + L) / 2).toFixed(1) + '" y="' + (y0 - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">' + fmt(side - wTop) + "cm</text>";
      svg += '<text x="' + ((x0 + xBot) / 2).toFixed(1) + '" y="' + (y0 + L + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">' + fmt(wBot) + "cm</text>";
      svg += '<text x="' + ((xBot + x0 + L) / 2).toFixed(1) + '" y="' + (y0 + L + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">' + fmt(side - wBot) + "cm</text>";
      svg += '<text x="180" y="20" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">1辺 ' + side + "cm！ 上の左(" + fmt(wTop) + "cm)と下の左(" + fmt(wBot) + "cm)の差がAB！</text>";
    } else {
      svg += '<text x="180" y="20" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">4つの長方形を並べると「1つの正方形」になるよ</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 7（第254問）：135°のある五角形の面積（外へ伸ばして直角二等辺！）
     ---------------------------------------------------------------------- */
  function renderPent254Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const extended = Boolean(exp.ext254) || rev >= 2;
    const h = params.h, b = params.b, e = params.e;

    /* 大きな直角二等辺三角形 APQ（高さHpx=144, 底辺PQ=288） */
    const Hpx = 144;
    const k = Hpx / h;
    const Ax = 180, Ay = 44;
    const Px = Ax - Hpx, Py = Ay + Hpx; /* (36, 188) */
    const Qx = Ax + Hpx, Qy = Ay + Hpx; /* (324, 188) */

    /* 左の切り落とし △PBC（脚 b*k）: CはPQ上、BはPA上 */
    const diagB = b * k * Math.SQRT2;
    const Cx = Px + diagB, Cy = Py;
    const Bx = Px + b * k / Math.SQRT2, By = Py - b * k / Math.SQRT2;

    /* 右の切り落とし △QED（脚 e*k）: DはPQ上、EはQA上 */
    const diagE = e * k * Math.SQRT2;
    const Dx = Qx - diagE, Dy = Qy;
    const Ex = Qx - e * k / Math.SQRT2, Ey = Qy - e * k / Math.SQRT2;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 232" role="img" aria-label="135度のある五角形の面積">';
    svg += '<rect x="1" y="1" width="358" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 五角形ABCDE */
    svg += '<polygon points="' + Ax + "," + Ay + " " + Bx.toFixed(1) + "," + By.toFixed(1) + " " + Cx.toFixed(1) + "," + Cy + " " + Dx.toFixed(1) + "," + Dy + " " + Ex.toFixed(1) + "," + Ey.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.52" stroke="#0f2942" stroke-width="2.2" />';

    /* 高さ8cmの垂線 */
    svg += '<line x1="' + Ax + '" y1="' + Ay + '" x2="' + Ax + '" y2="' + Py + '" stroke="#1976d2" stroke-width="1.8" stroke-dasharray="4 3" />';
    svg += '<rect x="' + Ax + '" y="' + (Py - 10) + '" width="10" height="10" fill="none" stroke="#1976d2" stroke-width="1.5" />';
    svg += '<text x="' + (Ax - 26) + '" y="' + (Ay + Hpx / 2 + 4) + '" font-size="12" font-weight="bold" fill="#1d4ed8">' + h + "cm</text>";

    if (extended) {
      /* 左右に伸ばして出現する2つの直角二等辺三角形（オレンジ） */
      svg += '<polygon points="' + Px + "," + Py + " " + Bx.toFixed(1) + "," + By.toFixed(1) + " " + Cx.toFixed(1) + "," + Cy + '" fill="#fed7aa" fill-opacity="0.78" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
      svg += '<polygon points="' + Qx + "," + Qy + " " + Ex.toFixed(1) + "," + Ey.toFixed(1) + " " + Dx.toFixed(1) + "," + Dy + '" fill="#fed7aa" fill-opacity="0.78" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
      svg += '<text x="' + (Px + 24) + '" y="' + (Py - 6) + '" font-size="11" font-weight="bold" fill="#c2410c">45°</text>';
      svg += '<text x="' + (Qx - 38) + '" y="' + (Qy - 6) + '" font-size="11" font-weight="bold" fill="#c2410c">45°</text>';
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">外角45°！ 大きな直角二等辺三角形 − 小さい2つ！</text>';
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">角B・E＝90°、角C・D＝135° の五角形ABCDE</text>';
    }

    svg += '<text x="' + Ax + '" y="' + (Ay - 8) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (Bx - 12).toFixed(1) + '" y="' + (By - 2).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + Cx.toFixed(1) + '" y="' + (Cy + 16) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + Dx.toFixed(1) + '" y="' + (Dy + 16) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + (Ex + 10).toFixed(1) + '" y="' + (Ey - 2).toFixed(1) + '" font-size="12.5" font-weight="bold" fill="#0f172a">E</text>';
    svg += '<text x="' + (Cx + 18).toFixed(1) + '" y="' + (Cy - 6) + '" font-size="11" font-weight="bold" fill="#475569">135°</text>';
    svg += '<text x="' + (Dx - 36).toFixed(1) + '" y="' + (Dy - 6) + '" font-size="11" font-weight="bold" fill="#475569">135°</text>';
    svg += '<text x="180" y="220" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">BC ＝ ' + b + "cm、DE ＝ " + e + "cm、高さ ＝ " + h + "cm</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 8（第255問）：正方形と45°（90°回転合同で一瞬で解ける！）
     ---------------------------------------------------------------------- */
  function renderSq45RotSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const rotated = Boolean(exp.rot255) || rev >= 2;
    const a = params.a, p = params.p;

    /* 正方形ABCD（1辺 L=136）：左寄せで右側に回転スペースを確保 */
    const L = 136, x0 = 76, y0 = 46;
    const A = [x0, y0], B = [x0, y0 + L], C = [x0 + L, y0 + L], D = [x0 + L, y0];
    /* 18cmに対しPは上から6cm付近、Qは左から9cm付近（∠PDQ=45°を正確に計算：tan(t1)=1/3 -> tan(t2)=1/2 -> AP=L/3, CQ=L/2） */
    const apPx = L / 3;  /* 45.3 */
    const cqPx = L / 2;  /* 68.0 */
    const P = [x0, y0 + apPx];
    const Q = [x0 + L - cqPx, y0 + L];
    /* 90°反時計回り回転で△DAPをDCの右へ移動：P' = (x0 + L + apPx, y0 + L) */
    const P2 = [x0 + L + apPx, y0 + L];

    let svg = '<svg class="geo-svg" viewBox="0 0 360 232" role="img" aria-label="正方形と45度の回転合同">';
    svg += '<rect x="1" y="1" width="358" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 正方形本体 */
    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + L + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* 求める三角形 △DPQ（黄色） */
    svg += '<polygon points="' + D + " " + P[0] + "," + P[1].toFixed(1) + " " + Q[0].toFixed(1) + "," + Q[1] + '" fill="#fef08a" fill-opacity="0.72" stroke="#b45309" stroke-width="2.2" />';

    if (rotated) {
      /* 元の△DAP（薄青点線）と、90°回転した△DCP'（オレンジ） */
      svg += '<polygon points="' + D + " " + A + " " + P[0] + "," + P[1].toFixed(1) + '" fill="#dbeafe" fill-opacity="0.55" stroke="#1976d2" stroke-width="1.6" stroke-dasharray="4 2" />';
      svg += '<polygon points="' + D + " " + C + " " + P2[0].toFixed(1) + "," + P2[1] + '" fill="#fdba74" fill-opacity="0.72" stroke="#ea580c" stroke-width="2.2" />';
      /* 合同になった △DP'Q の外枠を赤で強調！ */
      svg += '<polygon points="' + D + " " + Q[0].toFixed(1) + "," + Q[1] + " " + P2[0].toFixed(1) + "," + P2[1] + '" fill="none" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<text x="' + (x0 + L + 16) + '" y="' + (y0 + L + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">底辺 P\'Q ＝ ' + p + "cm</text>";
      svg += '<text x="' + (x0 + L - 18) + '" y="' + (y0 + L / 2 + 4) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">高さ' + a + "cm</text>";
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">90°回転で 45°＋45°！ △DPQ と △DP\'Q がぴったり合同！</text>';
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">1辺 ' + a + "cm の正方形と 45°（PQ ＝ " + p + "cm）</text>";
    }

    svg += '<text x="' + (x0 + L - 34) + '" y="' + (y0 + 34) + '" font-size="12" font-weight="bold" fill="#b45309">45°</text>';
    svg += '<text x="' + (x0 - 24) + '" y="' + (y0 + L / 2 + 4) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">' + a + "cm</text>";
    svg += '<text x="' + ((P[0] + Q[0]) / 2 - 14).toFixed(1) + '" y="' + ((P[1] + Q[1]) / 2 + 12).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">' + p + "cm</text>";

    svg += '<text x="' + (A[0] - 12) + '" y="' + (A[1] + 4) + '" font-size="12.5" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (B[0] - 12) + '" y="' + (B[1] + 6) + '" font-size="12.5" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (C[0] + 4) + '" y="' + (C[1] + 16) + '" font-size="12.5" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (D[0] + 10) + '" y="' + (D[1] + 4) + '" font-size="12.5" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + (P[0] - 12) + '" y="' + (P[1] + 4).toFixed(1) + '" font-size="12" font-weight="bold" fill="#0f172a">P</text>';
    svg += '<text x="' + Q[0].toFixed(1) + '" y="' + (Q[1] + 16) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">Q</text>';
    if (rotated) {
      svg += '<text x="' + (P2[0] + 8).toFixed(1) + '" y="' + (P2[1] + 6) + '" font-size="12" font-weight="bold" fill="#dc2626">P\'</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     第6章 全8ステージ定義（算数星人・実戦チャレンジ編）
     ---------------------------------------------------------------------- */
  const CH6_STAGES = [
    {
      id: "stage_ch6_rakusei12",
      chapter: "ch6",
      num: 1,
      title: "洛星中2026：円の12等分点と面積の和",
      weaponTag: "Lab 5 ＋ Lab 6",
      briefing: {
        feature: "2026年洛星中の入試問題！1つずつの三角形や緑の弓形は小学生では計算できませんが、5つのパーツを円周上の1か所にパズルのように集めると、見慣れた90°の弓形にピタッと変身します。",
        labIds: ["lab_cake_cut", "lab_curve_clear"],
        roadmap: [
          "最小の三角形・2番目に小さい三角形・緑の弓形3つを、隣り合う4つの点（0°〜90°）へ合体させる",
          "合体した形が「90°のおうぎ形 − 白い直角二等辺三角形」であることを発見する",
          "おうぎ形（半径×半径÷4×3.14）から白い三角形（半径×半径÷2）を引き算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 6 : pickDifferent([4, 6, 8, 10, 12], prevParam);
        const sec90 = Math.round(((r * r) / 4) * 3.14 * 100) / 100;
        const tri90 = (r * r) / 2;
        const ans = Math.round((sec90 - tri90) * 100) / 100;

        return {
          stageId: "stage_ch6_rakusei12",
          paramKey: r,
          params: { r: r },
          problemText: "半径が " + r + " cm の円周上に、円周を12等分する点をとります。円周上の点を3つ結んでできる三角形のなかで「最も小さい三角形1個」「2番目に小さい三角形1個」と、となり合う2点と円で囲まれた緑の部分3つの面積の和を求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "5つのパーツの面積の和は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_curve_clear",
              revealDuring: 1,
              experiment: {
                key: "mergeRakusei",
                buttonLabel: "5つのパーツを右上に合体させてみる！",
                doneLabel: "ぴったり「90°のおうぎ形 − 直角三角形」に変身！（確認済）",
                note: "1目もり＝30°だから、3目もり分でちょうど90°！最小(青)＋2番目(オレンジ)＋緑3つが隙間なく合体して、90°の弓形になるよ！"
              },
              kicker: "ステップ 1 / 4 ｜ パズルのように合体させよう！",
              prompt: "「5つのパーツを右上に合体させてみる！」を押してみよう！5つのパーツを合体すると、中心角何度の「おうぎ形 − 三角形」になる？",
              subGuide: "12等分の1目もりは 360°÷12＝30°。それが3目もり分だよ。",
              choices: [
                { label: "60°のおうぎ形 − 正三角形", ok: false },
                { label: "90°のおうぎ形 − 直角二等辺三角形", ok: true },
                { label: "120°のおうぎ形 − 二等辺三角形", ok: false }
              ],
              wrongHint: "30°が3目もり分なので 30°×3＝90°！つまり「90°のおうぎ形 − 直角二等辺三角形」だよ。",
              logText: "① 5パーツ合体 ＝「半径 " + r + "cm・90°のおうぎ形 − 白い直角二等辺三角形」！"
            },
            {
              type: "number",
              labId: "lab_cake_cut",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 90°のおうぎ形の面積を計算",
              prompt: "半径 " + r + " cm、中心角90°（円1周の4分の1）のおうぎ形の面積は何 cm²？",
              subGuide: "手元の紙で「" + r + " × " + r + " ÷ 4 × 3.14 ＝ " + fmt((r * r) / 4) + " × 3.14」を筆算しよう。",
              answer: sec90,
              unit: "cm²",
              wrongHint: fmt((r * r) / 4) + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "② 90°のおうぎ形 ＝ " + fmt((r * r) / 4) + " × 3.14 ＝ " + fmt(sec90) + " cm²"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 白い直角二等辺三角形の面積",
              prompt: "おうぎ形から引き算する「白い直角二等辺三角形（底辺 " + r + " cm、高さ " + r + " cm）」の面積は何 cm²？",
              subGuide: "「" + r + " × " + r + " ÷ 2」を計算しよう。",
              answer: tri90,
              unit: "cm²",
              wrongHint: r + " × " + r + " ÷ 2 を計算しよう。",
              logText: "③ 白い直角二等辺三角形 ＝ " + r + " × " + r + " ÷ 2 ＝ " + fmt(tri90) + " cm²"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：おうぎ形 − 白い三角形！",
              prompt: "90°のおうぎ形（" + fmt(sec90) + " cm²）から、白い三角形（" + fmt(tri90) + " cm²）を引くと、面積の和は何 cm²？",
              subGuide: "「" + fmt(sec90) + " − " + fmt(tri90) + "」を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: fmt(sec90) + " − " + fmt(tri90) + " を計算しよう。",
              logText: "④ 面積の和 ＝ " + fmt(sec90) + " − " + fmt(tri90) + " ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 5「12等分（1目もり30°）」と Lab 6「合体＆全体−白」！5つのパーツをバラバラに求めず合体させよう。",
            "ヒント2（合体）：隣り合う4つの点（3目もり＝90°）に最小・2番目の三角形と緑3つを並べると、ぴったり「90°の弓形」になるよ！",
            "ヒント3（あらすじ）：90°のおうぎ形（" + fmt(sec90) + " cm²） − 白い直角三角形（" + fmt(tri90) + " cm²）を計算しよう！"
          ],
          summarySteps: [
            "12等分点の隣り合う4点（30°×3＝90°）に、最小・2番目の三角形と緑の弓形3つを合体させると、90°の弓形にピッタリ重なる。",
            "90°のおうぎ形 ＝ " + r + " × " + r + " ÷ 4 × 3.14 ＝ " + fmt(sec90) + " cm²。",
            "白い直角二等辺三角形 ＝ " + r + " × " + r + " ÷ 2 ＝ " + fmt(tri90) + " cm²。",
            "求める面積の和 ＝ " + fmt(sec90) + " − " + fmt(tri90) + " ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderRakusei12Svg
    },

    {
      id: "stage_ch6_q221",
      chapter: "ch6",
      num: 2,
      title: "第221問：おうぎ形を重ねた図形（2：1 → 120°合体）",
      weaponTag: "Lab 3 ＋ Lab 11",
      briefing: {
        feature: "半径と重なりが「2：1」になっている2つの90°おうぎ形です。Lab 3「2：1 → 60°の逆発見」と、真ん中の長方形の半分どうしがピッタリ合わさる仕組みを使うと、120°のおうぎ形1個分に大変身します。",
        labIds: ["lab_deg30", "lab_common_r2"],
        roadmap: [
          "重なりが半径のちょうど半分（2：1）であることから、中心角「60°」を発見する",
          "左の60°おうぎ形と右の60°おうぎ形を足すと、真ん中の長方形が「半分＋半分＝ちょうど1個分」になってかげの面積と完全一致する！",
          "60°＋60°＝120°（円の3分の1）のおうぎ形の面積を1回だけ筆算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 6 : pickDifferent([6, 9, 12, 15], prevParam);
        const ov = r / 2;
        const prePi = (r * r) / 3;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch6_q221",
          paramKey: r,
          params: { r: r },
          problemText: "半径が " + r + " cm、中心角が90°の2つの合同なおうぎ形を、底辺が " + fmt(ov) + " cm 重なるように置きました。色のついた部分の面積を求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "色のついた部分の面積は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "number",
              labId: "lab_deg30",
              revealDuring: 1,
              experiment: {
                key: "trick221",
                buttonLabel: "対角線を引いて「2：1の60°」を見る！",
                doneLabel: "60°おうぎ形×2 ＝ かげ全体と完全一致！（確認済）",
                note: "斜辺(半径 " + r + "cm)と底辺(重なり " + fmt(ov) + "cm)が 2：1 だから60°！青とオレンジの60°おうぎ形を足すと、真ん中の長方形も「半分＋半分＝1個分」でかげ全体とピッタリ同じになるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 2：1の直角三角形から中心角を発見！",
              prompt: "「対角線を引いて2：1の60°を見る！」を押してみよう。青とオレンジの60°おうぎ形を2つ合わせると、中心角は合計何度？",
              subGuide: "「60° ＋ 60°」を計算しよう。",
              answer: 120,
              unit: "°",
              wrongHint: "60° が2つなので 60 ＋ 60 ＝ 120°（円1周の3分の1）だよ。",
              logText: "① 2：1から60°発見！かげの面積 ＝ 半径 " + r + "cm・120°のおうぎ形（円の3分の1）"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ ×3.14 の前の数を出そう",
              prompt: "半径 " + r + " cm、中心角120°（÷3）のおうぎ形！まず ×3.14 の前（" + r + " × " + r + " ÷ 3）はいくつ？",
              subGuide: "手元の紙で「" + r + " × " + r + " ÷ 3」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: r + " × " + r + " ＝ " + (r * r) + "。それを 3 で割ろう。",
              logText: "② 3.14の前 ＝ " + r + " × " + r + " ÷ 3 ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、色のついた部分の面積を求めよう！",
              subGuide: "難関校レベルの問題も1回の筆算で解けるよ。",
              answer: ans,
              unit: "cm²",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 面積 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 3「2：1 → 30°・60°」と Lab 11「共通部分の足し引き」！重なり " + fmt(ov) + "cm は半径 " + r + "cm のちょうど半分だよ。",
            "ヒント2（変身）：対角線を引くと60°のおうぎ形が左右に2つでき、真ん中の長方形は半分＋半分＝1個分でピッタリ相殺！",
            "ヒント3（あらすじ）：かげの面積 ＝ 半径 " + r + "cm・中心角120°（÷3）のおうぎ形 ＝ " + prePi + " × 3.14 を筆算しよう！"
          ],
          summarySteps: [
            "半径 " + r + " cm と重なり " + fmt(ov) + " cm が「2：1」なので、対角線を引くと 60° の角が現れる。",
            "左の60°おうぎ形と右の60°おうぎ形を足すと、中央の長方形は半分＋半分＝ちょうど1個分になり、かげ全体と一致する。",
            "求める面積 ＝ 半径 " + r + " cm・中心角 120°（÷3）のおうぎ形 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderOverlap221Svg
    },

    {
      id: "stage_ch6_q223",
      chapter: "ch6",
      num: 3,
      title: "第223問：半円とおうぎ形の接点（中心線＋砂時計相似）",
      weaponTag: "Lab 4 ＋ Lab 15",
      briefing: {
        feature: "長方形の横幅が書いていないのに比が求まる、中学受験の超良問です。「接する2つの円の中心どうしを結ぶと、必ず接点Eをまっすぐ通る」というルールと、Lab 15「砂時計相似」だけで一発で解けます。",
        labIds: ["lab_center_beam", "lab_similarity"],
        roadmap: [
          "まず左の半円の「半径」（直径の半分）を間違えずに確認する",
          "2つの中心O1とCをまっすぐ結ぶと接点Eを通り、Eで「半径：半径」に分かれることを見る",
          "青い三角形とオレンジの三角形が「砂時計型（相似）」になるから、FE：EGもそのまま半径の比になる！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "10_12", d: 10, r1: 5, r2: 12 },
          { key: "6_8",   d: 6,  r1: 3, r2: 8 },
          { key: "8_9",   d: 8,  r1: 4, r2: 9 },
          { key: "10_14", d: 10, r1: 5, r2: 14 },
          { key: "14_15", d: 14, r1: 7, r2: 15 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const d = chosen.d, r1 = chosen.r1, r2 = chosen.r2;

        return {
          stageId: "stage_ch6_q223",
          paramKey: chosen.key,
          params: { d: d, r1: r1, r2: r2 },
          problemText: "長方形ABCDの内側にある直径 " + d + " cm の半円と、半径 " + r2 + " cm のおうぎ形は点Eで接しています。ADと平行な線FGの上に点Eがあるとき、FE：EG ＝ □：" + r2 + " の □ に当てはまる数を求めなさい。",
          soloPrompt: "FE：EG ＝ □：" + r2 + " の □ はいくつですか？",
          finalAnswer: r1,
          unit: "：" + r2,
          steps: [
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 1,
              kicker: "ステップ 1 / 3 ｜ ひっかけ注意！左の半円の「半径」は？",
              prompt: "左の半円は「直径」が " + d + " cm だよ。中心O1から接点Eまでの長さ（半径）は何 cm？",
              subGuide: "直径を2で割って半径にしよう。",
              answer: r1,
              unit: "cm",
              wrongHint: "直径 " + d + " cm の半分なので、" + d + " ÷ 2 ＝ " + r1 + " cm だよ。",
              logText: "① 左の半円の半径 O1E ＝ " + d + " ÷ 2 ＝ " + r1 + " cm（右の半径 EC ＝ " + r2 + " cm）"
            },
            {
              type: "choice",
              labId: "lab_similarity",
              revealDuring: 2,
              experiment: {
                key: "line223",
                buttonLabel: "2つの中心O1とCを赤い線で結ぶ！",
                doneLabel: "接点Eを通る砂時計型（相似）が出現！（確認済）",
                note: "接する2つの円の中心O1とCを結ぶと必ず接点Eを通る！ABとDCは平行だから、青とオレンジの三角形は「砂時計型（相似）」になるよ！"
              },
              kicker: "ステップ 2 / 3 ｜ 砂時計型（Lab 15）で比を運ぼう！",
              prompt: "「2つの中心O1とCを赤い線で結ぶ！」を押してみよう。青とオレンジの砂時計型（相似）の斜めの辺の比 O1E：EC は？",
              subGuide: "O1Eは左の半径、ECは右の半径だよ。",
              choices: [
                { label: r1 + " ： " + r2, ok: true },
                { label: d + " ： " + r2, ok: false },
                { label: "1 ： 2", ok: false }
              ],
              wrongHint: "O1E＝" + r1 + "cm、EC＝" + r2 + "cm だから、比は「" + r1 + " ： " + r2 + "」だよ。",
              logText: "② 中心線O1Cは接点Eを通り、砂時計相似の比は O1E：EC ＝ " + r1 + "：" + r2
            },
            {
              type: "number",
              labId: "lab_similarity",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：FE：EG の比を答えよう！",
              prompt: "砂時計型（相似）では、横の辺の比 FE：EG も斜めの辺の比とまったく同じ！ FE：EG ＝ □：" + r2 + " の □ はいくつ？",
              subGuide: "そのまま当てはめるだけだよ。",
              answer: r1,
              unit: "：" + r2,
              wrongHint: "O1E：EC ＝ " + r1 + "：" + r2 + " がそのまま FE：EG になるよ！",
              logText: "③ 砂時計相似より、FE：EG ＝ " + r1 + "：" + r2
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「中心どうしを結ぶと接点Eを通る」と Lab 15「砂時計型（相似）」！",
            "ヒント2（半径の比）：左の半円の半径は " + d + "÷2＝" + r1 + "cm、右のおうぎ形の半径は " + r2 + "cm。中心線O1CはEで " + r1 + "：" + r2 + " に分かれるよ！",
            "ヒント3（あらすじ）：砂時計型（相似）より、横の比 FE：EG もそのまま「" + r1 + "：" + r2 + "」になるよ！"
          ],
          summarySteps: [
            "左の半円の半径 O1E ＝ " + d + " ÷ 2 ＝ " + r1 + " cm、右のおうぎ形の半径 EC ＝ " + r2 + " cm。",
            "2つの中心O1とCを結ぶと必ず接点Eをまっすぐ通り、AB // DC より青とオレンジの砂時計型（相似）ができる。",
            "よって FE：EG ＝ O1E：EC ＝ " + r1 + "：" + r2 + "。"
          ]
        };
      },
      renderSvg: renderTangent223Svg
    },

    {
      id: "stage_ch6_q102",
      chapter: "ch6",
      num: 4,
      title: "第102問：正三角形と半円の共通部分（30°と150°が消える！）",
      weaponTag: "Lab 4 ＋ Lab 3 ＋ Lab 6",
      briefing: {
        feature: "15°傾いた正三角形と半円の共通部分です。中心Oから2つの交点P・Qへ「中心ビーム」を引くと、足す三角形（30°）と引く三角形（150°）の面積がまったく同じになり、きれいに打ち消し合います。",
        labIds: ["lab_center_beam", "lab_deg30", "lab_curve_clear"],
        roadmap: [
          "中心Oから交点P・Qへ「中心ビーム」を引き、二等辺三角形から中心角∠POQ＝120°を見つける",
          "足す△OAP（頂角30°）と引く△OAQ（頂角150°）が、どちらも「高さ＝半径の半分」で同じ面積だから打ち消し合うことを確かめる",
          "残った「120°のおうぎ形（円の3分の1）」だけを計算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 6 : pickDifferent([6, 9, 12, 15], prevParam);
        const prePi = (r * r) / 3;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch6_q102",
          paramKey: r,
          params: { r: r },
          problemText: "直径が " + (2 * r) + " cm の半円と正三角形を、左の頂点Aが重なり下の辺が15°傾くように並べました。2つの図形が重なる黄色の部分の面積を求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "2つの図形が重なる部分の面積は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 1,
              experiment: {
                key: "beam102",
                buttonLabel: "中心Oから交点P・Qへ「中心ビーム」！",
                doneLabel: "∠POQ＝120° ＆ △OAP＝△OAQ で打ち消し！（確認済）",
                note: "△OAPは底角75°×2 → 頂角30°！△OAQは底角15°×2 → 右の角30°！だから真ん中の∠POQ＝180−30−30＝120°。しかも30°と150°の三角形は高さがどちらも半径の半分で同じ面積だから、打ち消し合って120°のおうぎ形だけ残るよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 中心ビームで ∠POQ の角度を出す",
              prompt: "「中心Oから交点P・Qへ中心ビーム！」を押してみよう。左の∠AOP＝30°、右の∠QOB＝30° だから、真ん中のオレンジのおうぎ形の中心角 ∠POQ は何度？",
              subGuide: "「180 − 30 − 30」を計算しよう。",
              answer: 120,
              unit: "°",
              wrongHint: "直径（180°）から左右の30°を引くと、180 − 30 − 30 ＝ 120° だよ。",
              logText: "① 中心ビームより ∠POQ＝120°。しかも △OAP(30°)＝△OAQ(150°) で相殺！"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 残った120°おうぎ形の「×3.14の前」",
              prompt: "半径 " + r + " cm（直径の半分）、中心角120°（÷3）のおうぎ形！まず ×3.14 の前（" + r + " × " + r + " ÷ 3）はいくつ？",
              subGuide: "手元の紙で「" + r + " × " + r + " ÷ 3」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: r + " × " + r + " ＝ " + (r * r) + "。それを 3 で割ろう。",
              logText: "② 3.14の前 ＝ " + r + " × " + r + " ÷ 3 ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、重なる部分の面積を求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 重なる部分の面積 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「中心ビーム」と Lab 3「30°の秘密」！中心OからP・Qへ線を引こう。",
            "ヒント2（打ち消し）：∠AOP＝30°、∠QOB＝30° → ∠POQ＝120°。さらに△OAP(30°)と△OAQ(150°)はどちらも高さ＝半径÷2で同じ面積だから打ち消し合うよ！",
            "ヒント3（あらすじ）：残るのは半径 " + r + "cm・120°のおうぎ形（÷3）だけ！ " + prePi + " × 3.14 を筆算しよう！"
          ],
          summarySteps: [
            "中心OからP・Qへ中心ビームを引くと、∠AOP＝30°、∠QOB＝30° より ∠POQ＝120°。",
            "重なる面積 ＝ おうぎ形OPQ(120°) ＋ △OAP(30°) − △OAQ(150°)。",
            "△OAPと△OAQはどちらも底辺＝半径・高さ＝半径÷2で面積が等しく打ち消し合う。",
            "よって求める面積 ＝ 半径 " + r + " cm・120°のおうぎ形 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderEqSemi102Svg
    },

    {
      id: "stage_ch6_q103",
      chapter: "ch6",
      num: 5,
      title: "第103問：半円の中の図形（60°おうぎ形 ＋ 三角形の差）",
      weaponTag: "Lab 4 ＋ Lab 3 ＋ Lab 6",
      briefing: {
        feature: "第102問の姉妹問題！左の角が15°と30°（合わせて45°）になっています。中心OからP・Qへビームを引くと、60°のおうぎ形＋直角二等辺三角形△OAP − 150°の△OAQ の3つにすっきり分解できます。",
        labIds: ["lab_center_beam", "lab_deg30", "lab_curve_clear"],
        roadmap: [
          "中心OからP・Qへ「中心ビーム」を引き、∠AOP＝90°、∠QOB＝30° → ∠POQ＝60° を発見する",
          "おうぎ形OPQ（60°＝円の6分の1）の面積を筆算する",
          "「△OAP（90°） − △OAQ（150°・高さ半分）」を足してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 6 : pickDifferent([6, 12, 18], prevParam);
        const prePi = (r * r) / 6;
        const sec60 = Math.round(prePi * 3.14 * 100) / 100;
        const triOAP = (r * r) / 2;
        const triOAQ = (r * r) / 4;
        const triDiff = triOAP - triOAQ;
        const ans = Math.round((sec60 + triDiff) * 100) / 100;

        return {
          stageId: "stage_ch6_q103",
          paramKey: r,
          params: { r: r },
          problemText: "直径が " + (2 * r) + " cm の半円の中に、左の端Aから15°と30°の線を引きました。ピンク色の部分の面積を求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "ピンク色の部分の面積は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 1,
              experiment: {
                key: "beam103",
                buttonLabel: "中心OからP・Qへ「中心ビーム」！",
                doneLabel: "∠AOP＝90°、∠POQ＝60°、∠QOB＝30°！（確認済）",
                note: "∠OAP＝15°＋30°＝45°だから、△OAPは直角二等辺三角形（∠AOP＝90°）！右の∠QOB＝30°だから、オレンジの∠POQ＝90°−30°＝60°になるよ！"
              },
              kicker: "ステップ 1 / 4 ｜ 中心ビームで ∠POQ の角度を出す",
              prompt: "「中心OからP・Qへ中心ビーム！」を押してみよう。∠AOP＝90°、右の∠QOB＝30° だから、オレンジのおうぎ形の中心角 ∠POQ は何度？",
              subGuide: "「90 − 30」を計算しよう。",
              answer: 60,
              unit: "°",
              wrongHint: "右半分90°から30°を引くと 90 − 30 ＝ 60°（円の6分の1）だよ。",
              logText: "① 中心ビームより、∠AOP＝90°、∠POQ＝60°（円の6分の1）、∠QOB＝30°！"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 60°のおうぎ形（円の6分の1）の面積",
              prompt: "半径 " + r + " cm、中心角60°（÷6）のおうぎ形OPQの面積は何 cm²？",
              subGuide: "手元の紙で「" + r + " × " + r + " ÷ 6 × 3.14 ＝ " + prePi + " × 3.14」を筆算しよう。",
              answer: sec60,
              unit: "cm²",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "② 60°のおうぎ形OPQ ＝ " + prePi + " × 3.14 ＝ " + fmt(sec60) + " cm²"
            },
            {
              type: "number",
              labId: "lab_deg30",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 三角形の差（△OAP − △OAQ）を出す",
              prompt: "△OAPは底辺 " + r + "・高さ " + r + " で " + triOAP + " cm²。引く△OAQ（150°）は外角30°だから高さは半分の " + fmt(r / 2) + " cm（面積 " + triOAQ + " cm²）！差「" + triOAP + " − " + triOAQ + "」は何 cm²？",
              subGuide: "「" + triOAP + " − " + triOAQ + "」を計算しよう。",
              answer: triDiff,
              unit: "cm²",
              wrongHint: triOAP + " − " + triOAQ + " を計算しよう。",
              logText: "③ △OAP − △OAQ ＝ " + triOAP + " − " + triOAQ + " ＝ " + triDiff + " cm²"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：おうぎ形 ＋ 三角形の差！",
              prompt: "60°のおうぎ形（" + fmt(sec60) + " cm²）と、三角形の差（" + triDiff + " cm²）をたすと、ピンク色の面積は何 cm²？",
              subGuide: "「" + fmt(sec60) + " ＋ " + triDiff + "」を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: fmt(sec60) + " ＋ " + triDiff + " を計算しよう。",
              logText: "④ ピンクの面積 ＝ " + fmt(sec60) + " ＋ " + triDiff + " ＝ " + fmt(ans) + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「中心ビーム」と Lab 3「30°の秘密」！中心OからP・Qへ線を引こう。",
            "ヒント2（分解）：∠AOP＝90°、∠QOB＝30° → ∠POQ＝60°！ピンク ＝ 60°おうぎ形(" + fmt(sec60) + ") ＋ △OAP(" + triOAP + ") − △OAQ(" + triOAQ + ")。",
            "ヒント3（あらすじ）：" + fmt(sec60) + " ＋ (" + triOAP + " − " + triOAQ + ") ＝ " + fmt(sec60) + " ＋ " + triDiff + " を計算しよう！"
          ],
          summarySteps: [
            "中心OからP・Qへビームを引くと、∠AOP＝90°、∠QOB＝30° より ∠POQ＝60°。",
            "60°のおうぎ形OPQ ＝ " + r + " × " + r + " ÷ 6 × 3.14 ＝ " + fmt(sec60) + " cm²。",
            "△OAP ＝ " + r + "×" + r + "÷2 ＝ " + triOAP + " cm²、△OAQ（150°・高さ半分）＝ " + r + "×" + fmt(r / 2) + "÷2 ＝ " + triOAQ + " cm²。",
            "ピンクの面積 ＝ " + fmt(sec60) + " ＋ " + triOAP + " − " + triOAQ + " ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderSemi103Svg
    },

    {
      id: "stage_ch6_q115",
      chapter: "ch6",
      num: 6,
      title: "第115問：4つの長方形でできた正方形（面積比）",
      weaponTag: "Lab 14（面積比）",
      briefing: {
        feature: "辺の長さが1つも書いていない正方形の分割問題です。4つの面積を全部足すと正方形の面積がわかり、そこから1辺の長さが出ます。あとは上段と下段で「面積比＝横の長さの比」を使うだけです。",
        labIds: ["lab_base_ratio"],
        roadmap: [
          "4つの長方形の面積を全部足して正方形の面積を出し、「同じ数×同じ数」で1辺の長さを求める",
          "上段の左右の面積比から「左端からAまでの長さ」を出す",
          "下段の左右の面積比から「左端からBまでの長さ」を出し、引き算してABの長さを求める！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "400", tl: 30, tr: 90, bl: 210, br: 70, side: 20 },
          { key: "100", tl: 8,  tr: 32, bl: 42,  br: 18, side: 10 },
          { key: "144", tl: 12, tr: 36, bl: 64,  br: 32, side: 12 },
          { key: "225", tl: 20, tr: 55, bl: 100, br: 50, side: 15 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const tl = chosen.tl, tr = chosen.tr, bl = chosen.bl, br = chosen.br, side = chosen.side;
        const tot = side * side;
        const wTop = (side * tl) / (tl + tr);
        const wBot = (side * bl) / (bl + br);
        const ans = wBot - wTop;

        return {
          stageId: "stage_ch6_q115",
          paramKey: chosen.key,
          params: chosen,
          problemText: "面積が " + tl + " cm²、" + tr + " cm²、" + bl + " cm²、" + br + " cm² の4つの長方形を並べて1つの正方形を作りました。ABの長さは何 cm ですか。",
          soloPrompt: "ABの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_base_ratio",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ 正方形の1辺の長さを出す",
              prompt: "4つの長方形を全部足すと、正方形全体の面積は " + tot + " cm²！「同じ数 × 同じ数 ＝ " + tot + "」だから、正方形の1辺は何 cm？",
              subGuide: "2乗して " + tot + " になる数を考えよう。",
              answer: side,
              unit: "cm",
              wrongHint: side + " × " + side + " ＝ " + tot + " だよ！",
              logText: "① 全体の面積 ＝ " + tot + " cm² → 正方形の1辺 ＝ " + side + " cm"
            },
            {
              type: "number",
              labId: "lab_base_ratio",
              revealDuring: 2,
              experiment: {
                key: "ratio115",
                buttonLabel: "面積比から上段・下段の横の長さを表示！",
                doneLabel: "上段の左＝" + wTop + "cm、下段の左＝" + wBot + "cm！（確認済）",
                note: "たての長さが同じ長方形どうしは、面積の比がそのまま横の長さの比になるよ！"
              },
              kicker: "ステップ 2 / 4 ｜ 上段の左（Aまでの長さ）を出す",
              prompt: "上段は高さが同じだから、横の長さの比 ＝ 面積の比（" + tl + "：" + tr + "）！全体 " + side + " cm のうち、左の " + tl + " cm² の横の長さは何 cm？",
              subGuide: "「" + side + " × " + tl + " ÷ (" + tl + "＋" + tr + ")」を計算しよう。",
              answer: wTop,
              unit: "cm",
              wrongHint: side + " × " + tl + " ÷ " + (tl + tr) + " ＝ " + wTop + " cm だよ。",
              logText: "② 上段の左（左端からAまで） ＝ " + wTop + " cm"
            },
            {
              type: "number",
              labId: "lab_base_ratio",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 下段の左（Bまでの長さ）を出す",
              prompt: "同じように下段の面積比（" + bl + "：" + br + "）を使おう！全体 " + side + " cm のうち、左の " + bl + " cm² の横の長さは何 cm？",
              subGuide: "「" + side + " × " + bl + " ÷ (" + bl + "＋" + br + ")」を計算しよう。",
              answer: wBot,
              unit: "cm",
              wrongHint: side + " × " + bl + " ÷ " + (bl + br) + " ＝ " + wBot + " cm だよ。",
              logText: "③ 下段の左（左端からBまで） ＝ " + wBot + " cm"
            },
            {
              type: "number",
              labId: "lab_base_ratio",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：引き算でABの長さを出す！",
              prompt: "左端からBまで（" + wBot + " cm）から、左端からAまで（" + wTop + " cm）を引くと、赤い線ABの長さは何 cm？",
              subGuide: "「" + wBot + " − " + wTop + "」を計算しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: wBot + " − " + wTop + " を計算しよう。",
              logText: "④ ABの長さ ＝ " + wBot + " − " + wTop + " ＝ " + ans + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 14「面積比」！まず4つの面積を全部足して正方形の面積（" + tot + " cm²）→ 1辺 " + side + " cm を出そう。",
            "ヒント2（面積比）：上段の左の横 ＝ " + side + " × " + tl + " ÷ " + (tl + tr) + " ＝ " + wTop + "cm。下段の左の横 ＝ " + side + " × " + bl + " ÷ " + (bl + br) + " ＝ " + wBot + "cm。",
            "ヒント3（あらすじ）：ABの長さは、下段の左（" + wBot + " cm）と上段の左（" + wTop + " cm）の差だよ！"
          ],
          summarySteps: [
            "4つの合計 ＝ " + tot + " cm² より、正方形の1辺 ＝ " + side + " cm。",
            "上段の面積比（" + tl + "：" + tr + "）より、左端からA ＝ " + wTop + " cm。",
            "下段の面積比（" + bl + "：" + br + "）より、左端からB ＝ " + wBot + " cm。",
            "よって AB ＝ " + wBot + " − " + wTop + " ＝ " + ans + " cm。"
          ]
        };
      },
      renderSvg: renderRectSplit115Svg
    },

    {
      id: "stage_ch6_q254",
      chapter: "ch6",
      num: 7,
      title: "第254問：135°のある五角形の面積（外へ伸ばす！）",
      weaponTag: "Lab 7 ＋ Lab 2",
      briefing: {
        feature: "135°という角を見たら「外側の角が45°！」と気づくのが合図です。120°の六角形と同じように辺を外へ伸ばすと、全体が「大きな直角二等辺三角形」になり、両端の小さい2つを引くだけで解けます。",
        labIds: ["lab_polygon_angle", "lab_iso_right"],
        roadmap: [
          "辺を外へ伸ばし、外角45°から「大きな直角二等辺三角形」と「両端の小さい2つ」が出現することを確かめる",
          "大きな直角二等辺三角形（高さ＝底辺の半分！）の面積を求める",
          "両端の小さい直角二等辺三角形2つを引き算して五角形の面積を出す！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "8_2_4",  h: 8,  b: 2, e: 4 },
          { key: "10_2_4", h: 10, b: 2, e: 4 },
          { key: "10_4_6", h: 10, b: 4, e: 6 },
          { key: "12_2_6", h: 12, b: 2, e: 6 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const h = chosen.h, b = chosen.b, e = chosen.e;
        const bigArea = h * h;
        const cut1 = (b * b) / 2;
        const cut2 = (e * e) / 2;
        const ans = bigArea - cut1 - cut2;

        return {
          stageId: "stage_ch6_q254",
          paramKey: chosen.key,
          params: chosen,
          problemText: "角B＝90°、角E＝90°、角C＝135°、角D＝135° の五角形ABCDEがあります。Aから辺CDへの高さが " + h + " cm、BC＝" + b + " cm、DE＝" + e + " cm のとき、五角形ABCDEの面積を求めなさい。",
          soloPrompt: "五角形ABCDEの面積は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "number",
              labId: "lab_iso_right",
              revealDuring: 1,
              experiment: {
                key: "ext254",
                buttonLabel: "左右の辺を外へ伸ばして直角二等辺三角形を作る！",
                doneLabel: "大きな直角二等辺三角形 − 小さい2つに変身！（確認済）",
                note: "135°の外側は 180°−135°＝45°！だから左右にできたオレンジの2つも、全体の大きな三角形もすべて「直角二等辺三角形（45°・45°・90°）」になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 大きな直角二等辺三角形の面積",
              prompt: "「左右の辺を外へ伸ばす！」を押してみよう。大きな直角二等辺三角形は高さが " + h + " cm だから、底辺はその2倍の " + (2 * h) + " cm！全体の面積は何 cm²？",
              subGuide: "「底辺 " + (2 * h) + " × 高さ " + h + " ÷ 2」を計算しよう。",
              answer: bigArea,
              unit: "cm²",
              wrongHint: (2 * h) + " × " + h + " ÷ 2 ＝ " + h + " × " + h + " ＝ " + bigArea + " cm² だよ。",
              logText: "① 大きな直角二等辺三角形 ＝ " + (2 * h) + " × " + h + " ÷ 2 ＝ " + bigArea + " cm²"
            },
            {
              type: "number",
              labId: "lab_iso_right",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 両端の小さい2つの合計を出す",
              prompt: "左のオレンジは " + b + "×" + b + "÷2＝" + cut1 + " cm²、右のオレンジは " + e + "×" + e + "÷2＝" + cut2 + " cm²！2つ合わせて何 cm²？",
              subGuide: "「" + cut1 + " ＋ " + cut2 + "」を計算しよう。",
              answer: cut1 + cut2,
              unit: "cm²",
              wrongHint: cut1 + " ＋ " + cut2 + " を足してみよう。",
              logText: "② オレンジ2つの合計 ＝ " + cut1 + " ＋ " + cut2 + " ＝ " + (cut1 + cut2) + " cm²"
            },
            {
              type: "number",
              labId: "lab_curve_clear",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：大きな三角形 − 小さい2つ！",
              prompt: "大きな直角二等辺三角形（" + bigArea + " cm²）から、オレンジ2つ（" + (cut1 + cut2) + " cm²）を引くと、五角形の面積は何 cm²？",
              subGuide: "「" + bigArea + " − " + (cut1 + cut2) + "」を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: bigArea + " − " + (cut1 + cut2) + " を計算しよう。",
              logText: "③ 五角形の面積 ＝ " + bigArea + " − " + (cut1 + cut2) + " ＝ " + ans + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 7「外へ伸ばす」と Lab 2「直角二等辺三角形」！135°の外角は45°だよ。",
            "ヒント2（外へ伸ばす）：左右の辺を伸ばすと、高さ " + h + "cm（底辺 " + (2 * h) + "cm）の大きな直角二等辺三角形（" + bigArea + " cm²）ができるよ！",
            "ヒント3（あらすじ）：左のオレンジ（" + b + "×" + b + "÷2＝" + cut1 + "）と右のオレンジ（" + e + "×" + e + "÷2＝" + cut2 + "）を全体から引こう！"
          ],
          summarySteps: [
            "135°の外角は45°。左右の辺を外へ伸ばすと、全体も両端の2つもすべて直角二等辺三角形になる。",
            "大きな直角二等辺三角形（高さ " + h + " cm → 底辺 " + (2 * h) + " cm）＝ " + bigArea + " cm²。",
            "両端のオレンジ ＝ " + b + "×" + b + "÷2(" + cut1 + ") ＋ " + e + "×" + e + "÷2(" + cut2 + ") ＝ " + (cut1 + cut2) + " cm²。",
            "五角形の面積 ＝ " + bigArea + " − " + (cut1 + cut2) + " ＝ " + ans + " cm²。"
          ]
        };
      },
      renderSvg: renderPent254Svg
    },

    {
      id: "stage_ch6_q255",
      chapter: "ch6",
      num: 8,
      title: "第255問：正方形と45°（90°回転合同の必殺ワザ！）",
      weaponTag: "Lab 12（90°回転合同）",
      briefing: {
        feature: "正方形の角Dから「45°」の角が飛び出している、難関中学入試の超定番問題です。上の直角三角形△DAPを点Dを中心に90°クルッと回転させて右にくっつけると、求める黄色の三角形とピッタリ合同な三角形が出現します。",
        labIds: ["lab_rotation"],
        roadmap: [
          "△DAPを点Dを中心に90°回転し、辺DAを辺DCにピタッとくっつける（△DCP'）",
          "すると残りの角が「90°−45°＝45°」でぴったり揃い、△DPQと△DP'Qが合同になることを確かめる",
          "底辺P'Q（＝PQ）と高さDC（正方形の1辺）がすぐわかるので「底辺×高さ÷2」で一発計算！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "18_15", a: 18, p: 15 },
          { key: "12_10", a: 12, p: 10 },
          { key: "16_13", a: 16, p: 13 },
          { key: "20_17", a: 20, p: 17 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const a = chosen.a, p = chosen.p;
        const ans = (a * p) / 2;

        return {
          stageId: "stage_ch6_q255",
          paramKey: chosen.key,
          params: chosen,
          problemText: "1辺の長さが " + a + " cm の正方形ABCDがあり、辺AB上に点P、辺BC上に点Qを ∠PDQ＝45° になるようにとりました。PQ＝" + p + " cm のとき、色のついた三角形DPQの面積を求めなさい。",
          soloPrompt: "三角形DPQの面積は何 cm² ですか？",
          finalAnswer: ans,
          unit: "cm²",
          steps: [
            {
              type: "choice",
              labId: "lab_rotation",
              revealDuring: 1,
              experiment: {
                key: "rot255",
                buttonLabel: "△DAPを点Dを中心に90°回転してくっつける！",
                doneLabel: "△DPQ と △DP'Q がぴったり合同になった！（確認済）",
                note: "△DAPを90°回転して右へくっつけると、∠QDP'＝90°−45°＝45°！2辺とその間の角がすべて同じだから、黄色の△DPQと赤い△DP'Qは完全合同になるよ！"
              },
              kicker: "ステップ 1 / 2 ｜ 90°回転合同で底辺と高さを見つける！",
              prompt: "「△DAPを点Dを中心に90°回転してくっつける！」を押してみよう。合同になった赤い△DP'Qの「底辺P'Q」と「高さDC」の組み合わせは？",
              subGuide: "合同だから P'Q＝PQ、高さは正方形の1辺DCだよ。",
              choices: [
                { label: "底辺 " + p + " cm、高さ " + a + " cm", ok: true },
                { label: "底辺 " + a + " cm、高さ " + a + " cm", ok: false },
                { label: "底辺 " + p + " cm、高さ " + p + " cm", ok: false }
              ],
              wrongHint: "合同なので底辺P'Q ＝ PQ ＝ " + p + " cm、高さDC ＝ 正方形の1辺 ＝ " + a + " cm だよ！",
              logText: "① 90°回転合同より、△DPQ ＝ △DP'Q（底辺 " + p + "cm・高さ " + a + "cm）！"
            },
            {
              type: "number",
              labId: "lab_rotation",
              revealDuring: 2,
              kicker: "ステップ 2 / 2 ｜ ゴール：底辺 × 高さ ÷ 2 で一発計算！",
              prompt: "底辺 " + p + " cm、高さ " + a + " cm の三角形の面積は何 cm²？",
              subGuide: "手元の紙で「" + p + " × " + a + " ÷ 2」を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: p + " × " + a + " ÷ 2 を計算しよう（先に " + a + "÷2＝" + (a / 2) + " をして " + p + "×" + (a / 2) + " にすると暗算しやすいよ！）。",
              logText: "② △DPQの面積 ＝ " + p + " × " + a + " ÷ 2 ＝ " + ans + " cm²"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 12「90°回転合同」！正方形の中の45°を見たら、上の△DAPを点Dを中心に90°回転して右にくっつけよう。",
            "ヒント2（合同発見）：回転してできた△DP'Qは、∠QDP'＝90°−45°＝45°になり、元の△DPQとぴったり合同になるよ！",
            "ヒント3（あらすじ）：底辺P'Q＝" + p + "cm、高さDC＝" + a + "cm なので、" + p + " × " + a + " ÷ 2 で一瞬で解けるよ！"
          ],
          summarySteps: [
            "△DAPを点Dを中心に90°回転させて辺DAを辺DCに重ねる（△DCP'）。",
            "∠QDP' ＝ 90° − 45° ＝ 45° となり、△DPQと△DP'Qは合同になる。",
            "よって底辺 P'Q ＝ PQ ＝ " + p + " cm、高さ DC ＝ " + a + " cm。",
            "求める面積 ＝ " + p + " × " + a + " ÷ 2 ＝ " + ans + " cm²。"
          ]
        };
      },
      renderSvg: renderSq45RotSvg
    }
  ];

  if (global.ZukeiAreaData && Array.isArray(global.ZukeiAreaData.STAGES)) {
    CH6_STAGES.forEach(function (st) {
      global.ZukeiAreaData.STAGES.push(st);
    });
  }
})(window);
