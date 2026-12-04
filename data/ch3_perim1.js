/* ==========================================================================
   data/ch3_perim1.js
   図解マスター：第3章 周りの長さ①（ひもかけ・半円つなぎ：全5ステージ）
   - Stage 1（問16）：かんづめのひもかけ基本（3個・4個・2個の直線と曲線仕分け）
   - Stage 2（問17）：6個のかんづめのひもかけ（ピラミッド型＋結び目）
   - Stage 3（問18）：大小3つの半円つなぎ（3.14まとめワザ → 大円1周と同じ！）
   - Stage 4（問19）：バウムクーヘン型の周りの長さ（直線2本の忘れ防止＋3.14まとめ）
   - Stage 5（問20）：正方形と「葉っぱ型」の周りの長さ（90°弧×2＝半円1個分）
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
     Stage 1：かんづめのひもかけ基本（2個・3個・4個）
     ---------------------------------------------------------------------- */
  function renderCansBasicSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const sorted = Boolean(exp.sortRope) || rev >= 2;
    const n = params.n;
    const d = params.d;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="かんづめのひもかけ図">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 左側（x: 16..204）にかんづめ配置、右側（x: 212..348）に仕分け結果カード */
    const straightCol = sorted ? "#1976d2" : "#0f2942";
    const curveCol = sorted ? "#dc2626" : "#0f2942";

    if (n === 3) {
      /* 正三角形配置：半径r=34、中心間2r=68 */
      const r = 34;
      const cx = 110, yBot = 148;
      const h = (2 * r * Math.sqrt(3)) / 2; /* 58.9 */
      const C1 = { x: cx, y: yBot - h };      /* 上 */
      const C2 = { x: cx - r, y: yBot };      /* 左下 */
      const C3 = { x: cx + r, y: yBot };      /* 右下 */
      const centers = [C1, C2, C3];

      centers.forEach(function (c) {
        svg += '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="' + r + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6" />';
      });

      /* 接点（外向き法線：上左 -150°, 上右 -30°, 下 +90°） */
      const deg = Math.PI / 180;
      function ptOn(c, angDeg) {
        return { x: c.x + r * Math.cos(angDeg * deg), y: c.y + r * Math.sin(angDeg * deg) };
      }
      const p1L = ptOn(C1, -150), p1R = ptOn(C1, -30);
      const p2L = ptOn(C2, -150), p2B = ptOn(C2, 90);
      const p3R = ptOn(C3, -30),  p3B = ptOn(C3, 90);

      /* 補助線：中心どうし＋接点への垂線 */
      if (sorted) {
        svg += '<polygon points="' + C1.x.toFixed(1) + "," + C1.y.toFixed(1) + " " + C2.x.toFixed(1) + "," + C2.y.toFixed(1) + " " + C3.x.toFixed(1) + "," + C3.y.toFixed(1) + '" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3" />';
        [[C1, p1L], [C1, p1R], [C2, p2L], [C2, p2B], [C3, p3R], [C3, p3B]].forEach(function (pair) {
          svg += '<line x1="' + pair[0].x.toFixed(1) + '" y1="' + pair[0].y.toFixed(1) + '" x2="' + pair[1].x.toFixed(1) + '" y2="' + pair[1].y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2" />';
        });
      }

      /* 青：直線3本 */
      svg += '<line x1="' + p1L.x.toFixed(1) + '" y1="' + p1L.y.toFixed(1) + '" x2="' + p2L.x.toFixed(1) + '" y2="' + p2L.y.toFixed(1) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      svg += '<line x1="' + p1R.x.toFixed(1) + '" y1="' + p1R.y.toFixed(1) + '" x2="' + p3R.x.toFixed(1) + '" y2="' + p3R.y.toFixed(1) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      svg += '<line x1="' + p2B.x.toFixed(1) + '" y1="' + p2B.y.toFixed(1) + '" x2="' + p3B.x.toFixed(1) + '" y2="' + p3B.y.toFixed(1) + '" stroke="' + straightCol + '" stroke-width="3.6" />';

      /* 赤：曲線3本（各120°） */
      svg += '<path d="M ' + p1L.x.toFixed(1) + " " + p1L.y.toFixed(1) + " A " + r + " " + r + " 0 0 1 " + p1R.x.toFixed(1) + " " + p1R.y.toFixed(1) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
      svg += '<path d="M ' + p3R.x.toFixed(1) + " " + p3R.y.toFixed(1) + " A " + r + " " + r + " 0 0 1 " + p3B.x.toFixed(1) + " " + p3B.y.toFixed(1) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
      svg += '<path d="M ' + p2B.x.toFixed(1) + " " + p2B.y.toFixed(1) + " A " + r + " " + r + " 0 0 1 " + p2L.x.toFixed(1) + " " + p2L.y.toFixed(1) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
    } else if (n === 4) {
      /* 正方形配置：4個 */
      const r = 32, cx = 110, cy = 116;
      const centers = [
        { x: cx - r, y: cy - r }, { x: cx + r, y: cy - r },
        { x: cx - r, y: cy + r }, { x: cx + r, y: cy + r }
      ];
      centers.forEach(function (c) {
        svg += '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + r + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6" />';
      });
      if (sorted) {
        svg += '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3" />';
      }
      /* 青：直線4本 */
      svg += '<line x1="' + (cx - r) + '" y1="' + (cy - 2 * r) + '" x2="' + (cx + r) + '" y2="' + (cy - 2 * r) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      svg += '<line x1="' + (cx + 2 * r) + '" y1="' + (cy - r) + '" x2="' + (cx + 2 * r) + '" y2="' + (cy + r) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      svg += '<line x1="' + (cx + r) + '" y1="' + (cy + 2 * r) + '" x2="' + (cx - r) + '" y2="' + (cy + 2 * r) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      svg += '<line x1="' + (cx - 2 * r) + '" y1="' + (cy + r) + '" x2="' + (cx - 2 * r) + '" y2="' + (cy - r) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      /* 赤：曲線4本（各90°） */
      svg += '<path d="M ' + (cx - 2 * r) + " " + (cy - r) + " A " + r + " " + r + " 0 0 1 " + (cx - r) + " " + (cy - 2 * r) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
      svg += '<path d="M ' + (cx + r) + " " + (cy - 2 * r) + " A " + r + " " + r + " 0 0 1 " + (cx + 2 * r) + " " + (cy - r) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
      svg += '<path d="M ' + (cx + 2 * r) + " " + (cy + r) + " A " + r + " " + r + " 0 0 1 " + (cx + r) + " " + (cy + 2 * r) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
      svg += '<path d="M ' + (cx - r) + " " + (cy + 2 * r) + " A " + r + " " + r + " 0 0 1 " + (cx - 2 * r) + " " + (cy + r) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
    } else {
      /* 2個横並び */
      const r = 38, cx = 110, cy = 116;
      svg += '<circle cx="' + (cx - r) + '" cy="' + cy + '" r="' + r + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6" />';
      svg += '<circle cx="' + (cx + r) + '" cy="' + cy + '" r="' + r + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6" />';
      if (sorted) {
        svg += '<line x1="' + (cx - r) + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="4 3" />';
      }
      svg += '<line x1="' + (cx - r) + '" y1="' + (cy - r) + '" x2="' + (cx + r) + '" y2="' + (cy - r) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      svg += '<line x1="' + (cx - r) + '" y1="' + (cy + r) + '" x2="' + (cx + r) + '" y2="' + (cy + r) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
      svg += '<path d="M ' + (cx - r) + " " + (cy + r) + " A " + r + " " + r + " 0 0 1 " + (cx - r) + " " + (cy - r) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
      svg += '<path d="M ' + (cx + r) + " " + (cy - r) + " A " + r + " " + r + " 0 0 1 " + (cx + r) + " " + (cy + r) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
    }

    svg += '<text x="110" y="208" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">直径 ' + d + " cm のかんづめ " + n + " 個</text>";

    /* 右側ボックス：仕分け＆曲線合体パネル */
    svg += '<rect x="212" y="28" width="136" height="164" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (sorted) {
      svg += '<text x="280" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青（直線）' + d + "cm × " + n + "本</text>";
      svg += '<circle cx="280" cy="108" r="32" fill="#fef2f2" stroke="#dc2626" stroke-width="3.4" />';
      for (let i = 0; i < n; i++) {
        const a = (-90 + (360 / n) * i) * Math.PI / 180;
        svg += '<line x1="280" y1="108" x2="' + (280 + 32 * Math.cos(a)).toFixed(1) + '" y2="' + (108 + 32 * Math.sin(a)).toFixed(1) + '" stroke="#f87171" stroke-width="1.3" stroke-dasharray="3 2" />';
      }
      svg += '<text x="280" y="160" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">赤ぜんぶ ＝ 円1個分！</text>';
      svg += '<text x="280" y="178" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">（' + (360 / n) + "° × " + n + " ＝ 360°）</text>";
    } else {
      svg += '<text x="280" y="84" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">ひもを2チームに</text>';
      svg += '<text x="280" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">仕分けしよう！</text>';
      svg += '<text x="280" y="138" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">青：まっすぐな線</text>';
      svg += '<text x="280" y="158" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">赤：角のカーブ</text>';
    }

    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 2：6個のかんづめピラミッド型＋結び目
     ---------------------------------------------------------------------- */
  function renderCans6Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const sorted = Boolean(exp.sortRope6) || rev >= 2;
    const d = params.d;
    const k = params.k;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 232" role="img" aria-label="6個のかんづめピラミッド型ひもかけ">';
    svg += '<rect x="1" y="1" width="358" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 半径r=22、中心間2r=44、3段ピラミッド（左上寄り cx=112） */
    const r = 22;
    const stepX = 2 * r;
    const stepY = (2 * r * Math.sqrt(3)) / 2; /* 38.1 */
    const topX = 112, topY = 66;
    const C = [
      { x: topX, y: topY }, /* 0: top */
      { x: topX - r, y: topY + stepY }, { x: topX + r, y: topY + stepY }, /* 1,2: row2 */
      { x: topX - stepX, y: topY + 2 * stepY }, { x: topX, y: topY + 2 * stepY }, { x: topX + stepX, y: topY + 2 * stepY } /* 3,4,5: row3 */
    ];

    C.forEach(function (c) {
      svg += '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="' + r + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />';
    });

    const deg = Math.PI / 180;
    function ptOn(c, angDeg) {
      return { x: c.x + r * Math.cos(angDeg * deg), y: c.y + r * Math.sin(angDeg * deg) };
    }
    const p0L = ptOn(C[0], -150), p0R = ptOn(C[0], -30);
    const p3L = ptOn(C[3], -150), p3B = ptOn(C[3], 90);
    const p5R = ptOn(C[5], -30),  p5B = ptOn(C[5], 90);

    const straightCol = sorted ? "#1976d2" : "#0f2942";
    const curveCol = sorted ? "#dc2626" : "#0f2942";

    /* 仕分けON時：外周の中心間区切り（直径2本分×3辺＝6本！）を赤点でくっきり表示 */
    if (sorted) {
      svg += '<polygon points="' + C[0].x.toFixed(1) + "," + C[0].y.toFixed(1) + " " + C[3].x.toFixed(1) + "," + C[3].y.toFixed(1) + " " + C[5].x.toFixed(1) + "," + C[5].y.toFixed(1) + '" fill="none" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="4 3" />';
      [C[0], C[1], C[2], C[3], C[4], C[5]].forEach(function (c) {
        svg += '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="3" fill="#1976d2" />';
      });
      /* 各辺の中間点（直径2本分の区切り） */
      const mL = ptOn(C[1], -150);
      const mR = ptOn(C[2], -30);
      const mB = ptOn(C[4], 90);
      [mL, mR, mB].forEach(function (m) {
        svg += '<circle cx="' + m.x.toFixed(1) + '" cy="' + m.y.toFixed(1) + '" r="4" fill="#ffffff" stroke="#1976d2" stroke-width="2" />';
      });
    }

    /* 青：直線3辺（それぞれ直径2本分！） */
    svg += '<line x1="' + p0L.x.toFixed(1) + '" y1="' + p0L.y.toFixed(1) + '" x2="' + p3L.x.toFixed(1) + '" y2="' + p3L.y.toFixed(1) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
    svg += '<line x1="' + p0R.x.toFixed(1) + '" y1="' + p0R.y.toFixed(1) + '" x2="' + p5R.x.toFixed(1) + '" y2="' + p5R.y.toFixed(1) + '" stroke="' + straightCol + '" stroke-width="3.6" />';
    svg += '<line x1="' + p3B.x.toFixed(1) + '" y1="' + p3B.y.toFixed(1) + '" x2="' + p5B.x.toFixed(1) + '" y2="' + p5B.y.toFixed(1) + '" stroke="' + straightCol + '" stroke-width="3.6" />';

    /* 赤：角のカーブ3か所（各120° → 合計360°＝円1個分！） */
    svg += '<path d="M ' + p0L.x.toFixed(1) + " " + p0L.y.toFixed(1) + " A " + r + " " + r + " 0 0 1 " + p0R.x.toFixed(1) + " " + p0R.y.toFixed(1) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + p5R.x.toFixed(1) + " " + p5R.y.toFixed(1) + " A " + r + " " + r + " 0 0 1 " + p5B.x.toFixed(1) + " " + p5B.y.toFixed(1) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + p3B.x.toFixed(1) + " " + p3B.y.toFixed(1) + " A " + r + " " + r + " 0 0 1 " + p3L.x.toFixed(1) + " " + p3L.y.toFixed(1) + '" fill="none" stroke="' + curveCol + '" stroke-width="3.6" />';

    svg += '<text x="112" y="212" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">直径 ' + d + "cm × 6個 ＋ 結び目 " + k + "cm</text>";

    /* 右側ボックス */
    svg += '<rect x="210" y="26" width="138" height="172" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (sorted) {
      svg += '<text x="279" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青（直線）に注目！</text>';
      svg += '<text x="279" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">1辺 ＝ 直径 2本分</text>';
      svg += '<text x="279" y="92" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1d4ed8">2本 × 3辺 ＝ 6本分！</text>';
      svg += '<line x1="222" y1="106" x2="336" y2="106" stroke="#e2e8f0" stroke-width="1.5" />';
      svg += '<text x="279" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">赤（曲線）3か所</text>';
      svg += '<text x="279" y="148" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">120°×3 ＝ 円1個分！</text>';
      svg += '<text x="279" y="176" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">＋ 結び目 ' + k + " cm</text>";
    } else {
      svg += '<text x="279" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">かんづめ 6 個</text>';
      svg += '<text x="279" y="102" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">1辺の直線は</text>';
      svg += '<text x="279" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">直径 何本分かな？</text>';
      svg += '<text x="279" y="156" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">結び目 ' + k + "cm も忘れずに</text>";
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 3：大小3つの半円つなぎ（3.14まとめワザ → 大円1周と同じ！）
     ---------------------------------------------------------------------- */
  function renderSemis3Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const grouped = Boolean(exp.groupPi) || rev >= 2;
    const a = params.a;
    const b = params.b;
    const big = a + b;

    const totalW = 240;
    const xL = 60;
    const xM = xL + (totalW * a) / big;
    const xR = xL + totalW;
    const y0 = 152;
    const rBig = totalW / 2;
    const rA = (xM - xL) / 2;
    const rB = (xR - xM) / 2;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="大小3つの半円つなぎ">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* かげの領域（上半円大 − 下半円小2つ、あるいは上半円大＋左小半円上凸−右小半円？
       最も見やすく定番の「上の大半円 − 下の2つの小半円（アーチおわん型）」で描画：
       周りの長さは「大の半円弧 ＋ 小aの半円弧 ＋ 小bの半円弧」で100%明確！） */
    const shadePath =
      "M " + xL + " " + y0 +
      " A " + rBig + " " + rBig + " 0 0 1 " + xR + " " + y0 +
      " A " + rB.toFixed(1) + " " + rB.toFixed(1) + " 0 0 0 " + xM.toFixed(1) + " " + y0 +
      " A " + rA.toFixed(1) + " " + rA.toFixed(1) + " 0 0 0 " + xL + " " + y0 + " Z";
    svg += '<path d="' + shadePath + '" fill="#cbd5e1" fill-opacity="0.55" stroke="none" />';

    /* 基準の直径（点線） */
    svg += '<line x1="' + xL + '" y1="' + y0 + '" x2="' + xR + '" y2="' + y0 + '" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 3" />';

    /* 3つの半円弧を色分け描画 */
    const colBig = grouped ? "#1976d2" : "#0f2942";
    const colA = grouped ? "#dc2626" : "#0f2942";
    const colB = grouped ? "#ea580c" : "#0f2942";

    svg += '<path d="M ' + xL + " " + y0 + " A " + rBig + " " + rBig + " 0 0 1 " + xR + " " + y0 + '" fill="none" stroke="' + colBig + '" stroke-width="3.6" />';
    svg += '<path d="M ' + xL + " " + y0 + " A " + rA.toFixed(1) + " " + rA.toFixed(1) + " 0 0 1 " + xM.toFixed(1) + " " + y0 + '" fill="none" stroke="' + colA + '" stroke-width="3.6" />';
    svg += '<path d="M ' + xM.toFixed(1) + " " + y0 + " A " + rB.toFixed(1) + " " + rB.toFixed(1) + " 0 0 1 " + xR + " " + y0 + '" fill="none" stroke="' + colB + '" stroke-width="3.6" />';

    /* 寸法ラベル */
    svg += '<circle cx="' + xL + '" cy="' + y0 + '" r="3.5" fill="#0f2942" />';
    svg += '<circle cx="' + xM.toFixed(1) + '" cy="' + y0 + '" r="3.5" fill="#0f2942" />';
    svg += '<circle cx="' + xR + '" cy="' + y0 + '" r="3.5" fill="#0f2942" />';
    svg += '<text x="' + ((xL + xM) / 2).toFixed(1) + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="' + (grouped ? "#dc2626" : "#0f2942") + '">' + a + " cm</text>";
    svg += '<text x="' + ((xM + xR) / 2).toFixed(1) + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="' + (grouped ? "#c2410c" : "#0f2942") + '">' + b + " cm</text>";

    if (grouped) {
      svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">上（直径 ' + big + "cm の半円）＋ 下2つ（合計 直径 " + big + "cm の半円）</text>";
      svg += '<rect x="34" y="180" width="292" height="34" rx="8" fill="#eff6ff" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="180" y="201" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">ぜんぶ合わせると「直径 ' + big + 'cm の円1個分」と同じ！</text>';
    } else {
      svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">3つの半円で囲まれたかげの「周りの長さ」</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 4：バウムクーヘン型の周りの長さ（直線2本の忘れ防止＋3.14まとめ）
     ---------------------------------------------------------------------- */
  function renderSectorRingSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const sorted = Boolean(exp.sortRing) || rev >= 2;
    const Rval = params.R;
    const rVal = params.r;
    const ang = params.deg;
    const diff = Rval - rVal;

    const deg = Math.PI / 180;
    const ox = ang === 180 ? 180 : 96;
    const oy = ang === 180 ? 186 : 196;
    const Rpx = ang === 180 ? 132 : 154;
    const rpx = (Rpx * rVal) / Rval;

    const startDeg = 0;
    const endDeg = -ang;
    function pt(radPx, aDeg) {
      return { x: ox + radPx * Math.cos(aDeg * deg), y: oy + radPx * Math.sin(aDeg * deg) };
    }
    const o1 = pt(Rpx, startDeg), o2 = pt(Rpx, endDeg);
    const i1 = pt(rpx, startDeg), i2 = pt(rpx, endDeg);

    const ringPath =
      "M " + i1.x.toFixed(1) + " " + i1.y.toFixed(1) +
      " L " + o1.x.toFixed(1) + " " + o1.y.toFixed(1) +
      " A " + Rpx + " " + Rpx + " 0 0 0 " + o2.x.toFixed(1) + " " + o2.y.toFixed(1) +
      " L " + i2.x.toFixed(1) + " " + i2.y.toFixed(1) +
      " A " + rpx.toFixed(1) + " " + rpx.toFixed(1) + " 0 0 1 " + i1.x.toFixed(1) + " " + i1.y.toFixed(1) + " Z";

    let svg = '<svg class="geo-svg" viewBox="0 0 360 232" role="img" aria-label="バウムクーヘン型の周りの長さ">';
    svg += '<rect x="1" y="1" width="358" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 中心Oからの薄い補助線 */
    svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + i1.x.toFixed(1) + '" y2="' + i1.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />';
    svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + i2.x.toFixed(1) + '" y2="' + i2.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />';

    /* かげ本体 */
    svg += '<path d="' + ringPath + '" fill="#cbd5e1" fill-opacity="0.55" stroke="none" />';

    const cCol = sorted ? "#dc2626" : "#0f2942";
    const sCol = sorted ? "#1976d2" : "#0f2942";

    /* 赤：外側弧・内側弧 */
    svg += '<path d="M ' + o1.x.toFixed(1) + " " + o1.y.toFixed(1) + " A " + Rpx + " " + Rpx + " 0 0 0 " + o2.x.toFixed(1) + " " + o2.y.toFixed(1) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + i1.x.toFixed(1) + " " + i1.y.toFixed(1) + " A " + rpx.toFixed(1) + " " + rpx.toFixed(1) + " 0 0 0 " + i2.x.toFixed(1) + " " + i2.y.toFixed(1) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';

    /* 青：左右のまっすぐな辺2本（忘れやすい！） */
    svg += '<line x1="' + i1.x.toFixed(1) + '" y1="' + i1.y.toFixed(1) + '" x2="' + o1.x.toFixed(1) + '" y2="' + o1.y.toFixed(1) + '" stroke="' + sCol + '" stroke-width="4" />';
    svg += '<line x1="' + i2.x.toFixed(1) + '" y1="' + i2.y.toFixed(1) + '" x2="' + o2.x.toFixed(1) + '" y2="' + o2.y.toFixed(1) + '" stroke="' + sCol + '" stroke-width="4" />';

    /* 角度マーク */
    if (ang === 90) {
      svg += '<rect x="' + ox + '" y="' + (oy - 12) + '" width="12" height="12" fill="none" stroke="#0f2942" stroke-width="1.6" />';
    } else {
      const aR = 24;
      const aEnd = pt(aR, endDeg);
      svg += '<path d="M ' + (ox + aR) + " " + oy + " A " + aR + " " + aR + " 0 0 0 " + aEnd.x.toFixed(1) + " " + aEnd.y.toFixed(1) + '" fill="none" stroke="#1976d2" stroke-width="2" />';
    }
    const midDeg = -ang / 2;
    const lblA = pt(38, midDeg);
    svg += '<text x="' + lblA.x.toFixed(1) + '" y="' + (lblA.y + 4).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">' + ang + "°</text>";

    /* 長さラベル */
    svg += '<circle cx="' + ox + '" cy="' + oy + '" r="3.5" fill="#0f2942" />';
    svg += '<text x="' + (ox - 12) + '" y="' + (oy + 14) + '" font-size="13" font-weight="bold" fill="#0f172a">O</text>';
    svg += '<text x="' + ((ox + i1.x) / 2).toFixed(1) + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">' + rVal + "cm</text>";
    svg += '<text x="' + ((i1.x + o1.x) / 2).toFixed(1) + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="' + (sorted ? "#1d4ed8" : "#0f2942") + '">' + diff + "cm</text>";

    if (sorted) {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">赤（カーブ2本）＋ 青（直線 ' + diff + "cm × 2本）！</text>";
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">大きい半径 ' + Rval + "cm、小さい半径 " + rVal + "cm（中心角 " + ang + "°）</text>";
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 5：正方形と「葉っぱ型」の周りの長さ（90°弧×2＝半円1個分）
     ---------------------------------------------------------------------- */
  function renderLeafPerimSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const merged = Boolean(exp.mergeArcs) || rev >= 2;
    const a = params.a;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="正方形と葉っぱ型の周りの長さ">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 左側：1辺L=132の正方形 ABCD (36, 46)〜(168, 178) */
    const x0 = 36, y0 = 46, L = 132;
    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + L + '" fill="#ffffff" stroke="#0f2942" stroke-width="1.8" />';
    /* 葉っぱ型（かげ）：A(x0,y0)〜C(x0+L,y0+L) を結ぶ2つの90°弧（中心B左下と中心D右上） */
    svg += '<path d="M ' + x0 + " " + y0 + " A " + L + " " + L + " 0 0 1 " + (x0 + L) + " " + (y0 + L) + " A " + L + " " + L + " 0 0 1 " + x0 + " " + y0 + ' Z" fill="#cbd5e1" fill-opacity="0.58" stroke="none" />';

    /* 上の弧（中心B左下：赤）と下の弧（中心D右上：オレンジ） */
    svg += '<path d="M ' + x0 + " " + y0 + " A " + L + " " + L + " 0 0 1 " + (x0 + L) + " " + (y0 + L) + '" fill="none" stroke="' + (merged ? "#dc2626" : "#0f2942") + '" stroke-width="3.6" />';
    svg += '<path d="M ' + (x0 + L) + " " + (y0 + L) + " A " + L + " " + L + " 0 0 1 " + x0 + " " + y0 + '" fill="none" stroke="' + (merged ? "#ea580c" : "#0f2942") + '" stroke-width="3.6" />';

    svg += '<text x="' + (x0 + L / 2) + '" y="' + (y0 + L + 20) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f2942">1辺 ' + a + " cm の正方形</text>";

    /* 右側ボックス：合体するとぴったり半円！ */
    svg += '<rect x="196" y="28" width="150" height="164" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (merged) {
      const cx = 271, cy = 128, R = 52;
      svg += '<path d="M ' + (cx - R) + " " + cy + " A " + R + " " + R + " 0 0 1 " + cx + " " + (cy - R) + '" fill="none" stroke="#dc2626" stroke-width="3.6" />';
      svg += '<path d="M ' + cx + " " + (cy - R) + " A " + R + " " + R + " 0 0 1 " + (cx + R) + " " + cy + '" fill="none" stroke="#ea580c" stroke-width="3.6" />';
      svg += '<line x1="' + (cx - R) + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />';
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - R) + '" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3 2" />';
      svg += '<text x="' + cx + '" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">90° ＋ 90° ＝ 180°！</text>';
      svg += '<text x="' + cx + '" y="148" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">半径 ' + a + " cm の半円</text>";
      svg += '<text x="' + cx + '" y="170" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">（直径 ' + (2 * a) + "cm の半分！）</text>";
    } else {
      svg += '<text x="271" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">葉っぱ型の周りは</text>';
      svg += '<text x="271" y="102" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">カーブが 2 本！</text>';
      svg += '<text x="271" y="136" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">2本を合体させると</text>';
      svg += '<text x="271" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">どんな形になる？</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     第3章 全5ステージ定義
     ---------------------------------------------------------------------- */
  const CH3_STAGES = [
    {
      id: "stage_ch3_cans_basic",
      chapter: "ch3",
      num: 1,
      title: "かんづめのひもかけ基本（直線と曲線の仕分け）",
      weaponTag: "Lab 9 ＋ Lab 7",
      briefing: {
        feature: "同じ大きさのかんづめをひもで1周くくる定番問題です。直線と曲線が混ざっていますが、2つのチームに仕分けすると驚くほど簡単に解けます。",
        labIds: ["lab_perimeter_sort", "lab_polygon_angle"],
        roadmap: [
          "ひもを「青（まっすぐな直線）」と「赤（角のカーブ）」の2チームに仕分けする",
          "青の直線1本は「かんづめの直径1本分」。何本あるか数えて直線の合計を出す",
          "赤のカーブは全部集めると必ず「ちょうど円1個分（直径×3.14）」！最後に直線と足し算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "3_10", n: 3, d: 10 },
          { key: "4_10", n: 4, d: 10 },
          { key: "2_8",  n: 2, d: 8 },
          { key: "3_6",  n: 3, d: 6 },
          { key: "4_12", n: 4, d: 12 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const n = chosen.n, d = chosen.d;
        const straight = d * n;
        const curve = Math.round(d * 3.14 * 100) / 100;
        const ans = Math.round((straight + curve) * 100) / 100;

        return {
          stageId: "stage_ch3_cans_basic",
          paramKey: chosen.key,
          params: { n: n, d: d },
          problemText: "直径が " + d + " cm の円柱のかんづめを " + n + " 個、図のようにすき間なく並べて、ひもで1周きっちりくくります。必要なひもの長さは何 cm ですか。（円周率は 3.14、結び目は考えないものとします）",
          soloPrompt: "ひもの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "sortRope",
                buttonLabel: "青（直線）と赤（曲線）に仕分けする！",
                doneLabel: "直線 " + n + " 本 ＋ 赤ぜんぶで円1個分！（確認済）",
                note: "青の直線1本は「半径＋半径＝直径 " + d + " cm」と同じ長さ！それが " + n + " 本あるよ。"
              },
              kicker: "ステップ 1 / 3 ｜ 青の「直線チーム」の合計を出す",
              prompt: "「青（直線）と赤（曲線）に仕分けする！」を押して確認しよう。1本 " + d + " cm の直線が " + n + " 本あるから、直線の合計は何 cm？",
              subGuide: "手元の紙で「" + d + " × " + n + "」を計算しよう。",
              answer: straight,
              unit: "cm",
              wrongHint: "直径 " + d + " cm の直線が " + n + " 本あるので、" + d + " × " + n + " を計算しよう。",
              logText: "① 青（直線チーム） ＝ " + d + " × " + n + " ＝ " + straight + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 赤の「曲線チーム」の合計を出す",
              prompt: "右の図のように、赤いカーブをぜんぶ集めると「直径 " + d + " cm の円ちょうど1個分」になるよ！曲線の合計（" + d + " × 3.14）は何 cm？",
              subGuide: "手元の紙で「" + d + " × 3.14」を筆算しよう。",
              answer: curve,
              unit: "cm",
              wrongHint: "円周 ＝ 直径 × 3.14 だから、" + d + " × 3.14 を計算しよう。",
              logText: "② 赤（曲線チーム ＝ 円1個分） ＝ " + d + " × 3.14 ＝ " + fmt(curve) + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：直線 ＋ 曲線を合計しよう！",
              prompt: "青の直線（" + straight + " cm）と赤の曲線（" + fmt(curve) + " cm）をたすと、ひもの長さは全部で何 cm？",
              subGuide: "小数点の位置をそろえて足し算しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: straight + " ＋ " + fmt(curve) + " を筆算してみよう。",
              logText: "③ ひもの長さ ＝ " + straight + " ＋ " + fmt(curve) + " ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 9「直線と曲線の仕分け」！ひもを「青（直線）」と「赤（角のカーブ）」に分けて考えよう。",
            "ヒント2（仕分け）：直線は直径 " + d + " cm が " + n + " 本（" + straight + " cm）。角のカーブは全部集めると必ず円ちょうど1個分（" + d + " × 3.14）になるよ！",
            "ヒント3（あらすじ）：" + straight + " ＋ " + fmt(curve) + " を足し算して答えを出そう。"
          ],
          summarySteps: [
            "青（直線）：1本が直径 " + d + " cm で " + n + " 本あるので、" + d + " × " + n + " ＝ " + straight + " cm。",
            "赤（曲線）：角のカーブを全部集めると直径 " + d + " cm の円ちょうど1個分 ＝ " + d + " × 3.14 ＝ " + fmt(curve) + " cm。",
            "ひもの合計 ＝ " + straight + " ＋ " + fmt(curve) + " ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderCansBasicSvg
    },

    {
      id: "stage_ch3_cans6",
      chapter: "ch3",
      num: 2,
      title: "6個のかんづめ（ピラミッド型＋結び目）",
      weaponTag: "Lab 9（仕分け応用）",
      briefing: {
        feature: "かんづめが6個に増えても考え方はまったく同じです。ただし「1辺の直線が直径何本分か」を正確に数えることと、最後に「結び目の長さ」を足し忘れないことがポイントです。",
        labIds: ["lab_perimeter_sort"],
        roadmap: [
          "1辺に並んだ3個のかんづめの「中心から中心」を数え、1辺＝直径2本分（全部で6本分）と確認する",
          "角の赤いカーブはやっぱり全部で「円1個分（直径×3.14）」！",
          "最後に「直線 ＋ 曲線 ＋ 結び目」の3つを合計する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "10_15", d: 10, k: 15 },
          { key: "6_12",  d: 6,  k: 12 },
          { key: "8_10",  d: 8,  k: 10 },
          { key: "10_20", d: 10, k: 20 },
          { key: "12_15", d: 12, k: 15 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const d = chosen.d, k = chosen.k;
        const straight = d * 6;
        const curve = Math.round(d * 3.14 * 100) / 100;
        const ans = Math.round((straight + curve + k) * 100) / 100;

        return {
          stageId: "stage_ch3_cans6",
          paramKey: chosen.key,
          params: { d: d, k: k },
          problemText: "直径が " + d + " cm のかんづめを6個、図のように正三角形の形に並べてひもで1周くくります。結び目に " + k + " cm 使うとき、ひもは全部で何 cm 必要ですか。（円周率は 3.14 とします）",
          soloPrompt: "結び目も合わせたひもの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "sortRope6",
                buttonLabel: "1辺の直線が直径何本分か確かめる！",
                doneLabel: "1辺に2本 × 3辺 ＝ 直径6本分！（確認済）",
                note: "1辺にかんづめが3個並んでいるけれど、中心と中心のあいだは「2区間（直径2本分）」！3辺合わせて 2×3＝6本分だよ。"
              },
              kicker: "ステップ 1 / 4 ｜ ひっかけ注意！直線は直径何本分？",
              prompt: "「1辺の直線が直径何本分か確かめる！」を押してみよう。1辺につき直径2本分あるから、3辺合わせると直線は直径何本分？",
              subGuide: "かんづめ3個＝3本分ではないので図の白い丸印を数えよう。",
              choices: [
                { label: "直径 3本分", ok: false },
                { label: "直径 6本分", ok: true },
                { label: "直径 9本分", ok: false }
              ],
              wrongHint: "1辺が直径2本分（白い丸で2つに分かれている）で、3辺あるので 2 × 3 ＝ 6本分だよ。",
              logText: "① 青（直線） ＝ 1辺2本 × 3辺 ＝ 直径 6本分"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 直線チームの合計を出す",
              prompt: "直径 " + d + " cm が6本分だから、青の直線の合計は何 cm？",
              subGuide: "手元の紙で「" + d + " × 6」を計算しよう。",
              answer: straight,
              unit: "cm",
              wrongHint: d + " × 6 を計算しよう。",
              logText: "② 青（直線合計） ＝ " + d + " × 6 ＝ " + straight + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 赤の曲線チーム（円1個分）を出す",
              prompt: "角の赤いカーブ3か所を集めると、何個並んでもやっぱり「直径 " + d + " cm の円1個分」！曲線の合計（" + d + " × 3.14）は何 cm？",
              subGuide: "手元の紙で「" + d + " × 3.14」を計算しよう。",
              answer: curve,
              unit: "cm",
              wrongHint: d + " × 3.14 を紙で筆算してみよう。",
              logText: "③ 赤（曲線 ＝ 円1個分） ＝ " + d + " × 3.14 ＝ " + fmt(curve) + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：結び目も忘れずに合計しよう！",
              prompt: "直線（" + straight + " cm）＋ 曲線（" + fmt(curve) + " cm）＋ 結び目（" + k + " cm）を計算して、必要なひもの長さを求めよう！",
              subGuide: "先に整数どうし「" + straight + " ＋ " + k + "」を足してから小数を足すとミスが減るよ。",
              answer: ans,
              unit: "cm",
              wrongHint: "整数は " + straight + " ＋ " + k + " ＝ " + (straight + k) + " cm。そこに " + fmt(curve) + " cm を足そう！",
              logText: "④ 合計 ＝ " + straight + " ＋ " + fmt(curve) + " ＋ " + k + " ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 9「直線と曲線の仕分け」！1辺に3個並んでいるけれど、直線の長さは「直径2本分」だよ。",
            "ヒント2（仕分け）：直線は 2本×3辺＝6本分（" + d + "×6＝" + straight + " cm）。角のカーブ3か所は合わせて円1個分（" + d + "×3.14＝" + fmt(curve) + " cm）。",
            "ヒント3（あらすじ）：最後に結び目の " + k + " cm を足し忘れずに！ " + straight + " ＋ " + fmt(curve) + " ＋ " + k + " を計算しよう。"
          ],
          summarySteps: [
            "青（直線）：1辺は直径2本分なので、3辺で 2×3＝6本分 ＝ " + d + " × 6 ＝ " + straight + " cm。",
            "赤（曲線）：角の120°カーブ×3＝360°（円1個分） ＝ " + d + " × 3.14 ＝ " + fmt(curve) + " cm。",
            "結び目の " + k + " cm を加えて、" + straight + " ＋ " + fmt(curve) + " ＋ " + k + " ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderCans6Svg
    },

    {
      id: "stage_ch3_semis3",
      chapter: "ch3",
      num: 3,
      title: "大小3つの半円つなぎ（3.14まとめワザ）",
      weaponTag: "Lab 9（3.14まとめ）",
      briefing: {
        feature: "3つの半円の弧をつなげた形の周りの長さです。1つずつ ×3.14 を計算するのは大変ですが、「×3.14」を最後に1回だけまとめて計算すると、実は驚くほどきれいな1つの円に変身します。",
        labIds: ["lab_perimeter_sort"],
        roadmap: [
          "大きい半円の直径（2つの小さい直径の合計）を確かめる",
          "「3つの半円を ×3.14 でまとめる」と、実は「大きい円1個分の円周」とピッタリ同じになることを発見する",
          "最後に1回だけ「大きい直径 × 3.14」を紙で筆算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "4_6",  a: 4, b: 6 },
          { key: "6_8",  a: 6, b: 8 },
          { key: "4_8",  a: 4, b: 8 },
          { key: "6_10", a: 6, b: 10 },
          { key: "8_12", a: 8, b: 12 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const a = chosen.a, b = chosen.b;
        const big = a + b;
        const ans = Math.round(big * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch3_semis3",
          paramKey: chosen.key,
          params: { a: a, b: b },
          problemText: "直径が " + a + " cm の半円と " + b + " cm の半円、さらにそれらを合わせた大きさの半円を組み合わせました。かげをつけた部分の周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "かげをつけた部分の周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              kicker: "ステップ 1 / 3 ｜ 一番大きい半円の直径",
              prompt: "上にある一番大きい半円の直径は何 cm？",
              subGuide: "下の2つの直径「" + a + " cm ＋ " + b + " cm」を合わせよう。",
              answer: big,
              unit: "cm",
              wrongHint: a + " ＋ " + b + " を足してみよう。",
              logText: "① 一番大きい半円の直径 ＝ " + a + " ＋ " + b + " ＝ " + big + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              experiment: {
                key: "groupPi",
                buttonLabel: "3つの半円を ×3.14 でまとめてみる！",
                doneLabel: "大きい円ちょうど1個分と同じ！（確認済）",
                note: "上の半円は（" + big + "÷2）×3.14。下の2つを合わせても（" + a + "＋" + b + "）÷2 ×3.14 ＝（" + big + "÷2）×3.14！上下たすと「" + big + " × 3.14」になるよ！"
              },
              kicker: "ステップ 2 / 3 ｜ ×3.14 の前を1つにまとめよう！",
              prompt: "「3つの半円を ×3.14 でまとめてみる！」を押してみよう！3つの半円をぜんぶまとめると、「（ ？ ）× 3.14」と表せるよ。？に入る数はいくつ？",
              subGuide: "「(" + big + " ＋ " + a + " ＋ " + b + ") ÷ 2」を計算しても同じ数になるよ！",
              answer: big,
              unit: "",
              wrongHint: "上の半円(" + fmt(big / 2) + ") ＋ 下の左(" + fmt(a / 2) + ") ＋ 下の右(" + fmt(b / 2) + ") ＝ " + big + " だよ！",
              logText: "② 3.14の前をまとめる ＝ (" + big + "＋" + a + "＋" + b + ") ÷ 2 ＝ " + big
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + big + " × 3.14」を1回だけ筆算して、周りの長さを求めよう！",
              subGuide: "3回も筆算しなくてすむのが「3.14まとめワザ」の強みだよ。",
              answer: ans,
              unit: "cm",
              wrongHint: big + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 周りの長さ ＝ " + big + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 9「3.14まとめワザ」！1つずつ3.14をかけず、最後に1回だけ計算しよう。",
            "ヒント2（まとめ）：大きい半円の直径は " + a + "＋" + b + "＝" + big + " cm。下の2つの小半円を合わせても「直径 " + big + " cmの半円」と同じ長さだよ！",
            "ヒント3（あらすじ）：上下の半円を合わせると「直径 " + big + " cmの円1個分」と同じ！ " + big + " × 3.14 を計算しよう。"
          ],
          summarySteps: [
            "一番大きい半円の直径 ＝ " + a + " ＋ " + b + " ＝ " + big + " cm。",
            "3つの半円の弧を ×3.14 でまとめると、(" + big + " ＋ " + a + " ＋ " + b + ") ÷ 2 × 3.14 ＝ " + big + " × 3.14（大きい円1個分と同じ！）。",
            "周りの長さ ＝ " + big + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderSemis3Svg
    },

    {
      id: "stage_ch3_sector_ring",
      chapter: "ch3",
      num: 4,
      title: "バウムクーヘン型の周りの長さ（直線2本に注意！）",
      weaponTag: "Lab 9 ＋ Lab 5",
      briefing: {
        feature: "大きいおうぎ形から小さいおうぎ形を切り取ったバウムクーヘン型です。「周りの長さ」を求めるとき、カーブ2本だけ足して「左右のまっすぐな辺2本」を忘れるミスが非常に多いので要注意です。",
        labIds: ["lab_perimeter_sort", "lab_cake_cut"],
        roadmap: [
          "赤（外と内のカーブ2本）と青（左右の直線2本）に色分けして、足し忘れをゼロにする",
          "まず赤のカーブ2本を「×3.14まとめワザ」で1回だけ筆算する",
          "最後に青の直線2本（左右のスキマ × 2）を足してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "10_6_90",  R: 10, r: 6, deg: 90 },
          { key: "12_8_90",  R: 12, r: 8, deg: 90 },
          { key: "9_3_60",   R: 9,  r: 3, deg: 60 },
          { key: "12_6_60",  R: 12, r: 6, deg: 60 },
          { key: "10_4_180", R: 10, r: 4, deg: 180 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const R = chosen.R, r = chosen.r, deg = chosen.deg;
        const div = 360 / deg;
        const diff = R - r;
        const straight = diff * 2;
        const prePi = (2 * R + 2 * r) / div;
        const curve = Math.round(prePi * 3.14 * 100) / 100;
        const ans = Math.round((curve + straight) * 100) / 100;

        return {
          stageId: "stage_ch3_sector_ring",
          paramKey: chosen.key,
          params: { R: R, r: r, deg: deg },
          problemText: "中心Oが同じで、半径が " + R + " cm と " + r + " cm、中心角が " + deg + "° の2つのおうぎ形を重ねました。かげをつけた部分の周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "かげをつけた部分の周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "sortRing",
                buttonLabel: "赤（カーブ2本）と青（直線2本）に色分け！",
                doneLabel: "左右の青い直線（" + diff + "cm×2本）を忘れずに！（確認済）",
                note: "周りの長さは「赤いカーブ2本」だけじゃないよ！左右にある青い直線（" + R + "−" + r + "＝" + diff + "cm）が2本あるのを確認しよう。"
              },
              kicker: "ステップ 1 / 4 ｜ 忘れやすい青の「直線2本」を先に出す",
              prompt: "「赤（カーブ2本）と青（直線2本）に色分け！」を押してみよう。1本が " + diff + " cm の青い直線が2本あるから、直線の合計は何 cm？",
              subGuide: "「(" + R + " − " + r + ") × 2」を計算しよう。",
              answer: straight,
              unit: "cm",
              wrongHint: "1本は " + R + " − " + r + " ＝ " + diff + " cm。左右に2本あるので " + diff + " × 2 だよ。",
              logText: "① 青（直線2本） ＝ (" + R + "−" + r + ") × 2 ＝ " + straight + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 赤のカーブ2本を「×3.14の前」でまとめる",
              prompt: "中心角 " + deg + "° は円1周の " + div + "分の1（÷" + div + "）！外側の直径（" + (2 * R) + "cm）と内側の直径（" + (2 * r) + "cm）をまとめて " + div + " で割ると、×3.14 の前の数はいくつ？",
              subGuide: "手元の紙で「(" + (2 * R) + " ＋ " + (2 * r) + ") ÷ " + div + "」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: "直径の合計は " + (2 * R) + " ＋ " + (2 * r) + " ＝ " + (2 * R + 2 * r) + "。それを " + div + " で割ってみよう。",
              logText: "② 赤（カーブ2本まとめ） ＝ (" + (2 * R) + "＋" + (2 * r) + ") ÷ " + div + " × 3.14 ＝ " + prePi + " × 3.14"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 赤のカーブ合計を1回だけ筆算！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、赤いカーブ2本の合計を求めよう！",
              subGuide: "筆算が終わったら入力しよう。",
              answer: curve,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 赤（カーブ合計） ＝ " + prePi + " × 3.14 ＝ " + fmt(curve) + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：赤（カーブ）＋ 青（直線）！",
              prompt: "赤いカーブ（" + fmt(curve) + " cm）と、ステップ1で出した青い直線2本（" + straight + " cm）をたすと、周りの長さは何 cm？",
              subGuide: "「" + fmt(curve) + " ＋ " + straight + "」を計算しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: fmt(curve) + " ＋ " + straight + " を計算しよう。",
              logText: "④ 周りの長さ ＝ " + fmt(curve) + " ＋ " + straight + " ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 9「直線と曲線の仕分け」！赤いカーブ2本だけでなく、左右の青い直線（" + diff + "cm×2本＝" + straight + "cm）を足し忘れないように！",
            "ヒント2（3.14まとめ）：中心角 " + deg + "° は円の " + div + "分の1。直径どうしをまとめて (" + (2 * R) + "＋" + (2 * r) + ") ÷ " + div + " ＝ " + prePi + " → カーブ合計は " + prePi + " × 3.14！",
            "ヒント3（あらすじ）：カーブ合計（" + fmt(curve) + " cm）に、左右の直線2本（" + straight + " cm）を足して答えを出そう。"
          ],
          summarySteps: [
            "青（直線2本）：(" + R + " − " + r + ") × 2 ＝ " + straight + " cm。",
            "赤（カーブ2本）：(" + (2 * R) + " ＋ " + (2 * r) + ") ÷ " + div + " × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(curve) + " cm。",
            "周りの長さ ＝ " + fmt(curve) + " ＋ " + straight + " ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderSectorRingSvg
    },

    {
      id: "stage_ch3_leaf_perim",
      chapter: "ch3",
      num: 5,
      title: "正方形と「葉っぱ型」の周りの長さ（曲線合体）",
      weaponTag: "Lab 9 ＋ Lab 4",
      briefing: {
        feature: "正方形の角を中心とする2つの90°おうぎ形が重なった「葉っぱ型（ラグビーボール）」です。面積だと複雑ですが、周りの長さは2つのカーブを合体させると一瞬で半円になります。",
        labIds: ["lab_perimeter_sort", "lab_center_beam"],
        roadmap: [
          "葉っぱ型を囲んでいる2本のカーブが、どちらも「半径＝正方形の1辺、中心角90°」であることを確かめる",
          "2本のカーブを合体させると、ちょうど「半円（中心角180°）」になることを実験で確認する",
          "「直径 × 3.14 ÷ 2」を約分して「1辺 × 3.14」で一発計算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 10 : pickDifferent([6, 8, 10, 12, 14], prevParam);
        const d = 2 * a;
        const ans = Math.round(a * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch3_leaf_perim",
          paramKey: a,
          params: { a: a },
          problemText: "1辺の長さが " + a + " cm の正方形の中に、中心角90°のおうぎ形を2つ組み合わせたかげ（葉っぱ型）があります。かげをつけた部分の周りの長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "葉っぱ型の周りの長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "mergeArcs",
                buttonLabel: "2つのカーブを合体させてみる！",
                doneLabel: "90°＋90°＝180°（ぴったり半円！）（確認済）",
                note: "赤の90°カーブとオレンジの90°カーブはどちらも半径 " + a + " cm！合体させると「半径 " + a + " cm の半円1個分」になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 2本のカーブを合体させよう",
              prompt: "「2つのカーブを合体させてみる！」を押して確認しよう。半径 " + a + " cm の90°の弧を2本合わせると、円1周のどれくらいになる？",
              subGuide: "90° ＋ 90° ＝ 180° は円1周（360°）のちょうどどれくらい？",
              choices: [
                { label: "4分の1（90°）", ok: false },
                { label: "半分・半円（180°）", ok: true },
                { label: "円ちょうど1個分（360°）", ok: false }
              ],
              wrongHint: "90°＋90°＝180° なので、円1周360°のちょうど「半分（半円）」だよ。",
              logText: "① 90°の弧×2本 ＝ 半径 " + a + " cm の「半円1個分（180°）」！"
            },
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 直径と「×3.14の前」を確認しよう",
              prompt: "半径 " + a + " cm の円の「直径」は " + d + " cm。半円の弧は「直径(" + d + ") × 3.14 ÷ 2」だから、×3.14 の前の数（" + d + " ÷ 2）はいくつ？",
              subGuide: "「直径 ÷ 2」は結局もとの半径（正方形の1辺）と同じになるよ！",
              answer: a,
              unit: "",
              wrongHint: "直径 " + d + " を 2 で割ると " + a + " に戻るよ！",
              logText: "② 直径 " + d + " ÷ 2 × 3.14 ＝ " + a + " × 3.14"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：1回だけ ×3.14 を計算しよう！",
              prompt: "手元の紙で「" + a + " × 3.14」を計算して、葉っぱ型の周りの長さを求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: a + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 周りの長さ ＝ " + a + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 9「曲線の合体」！葉っぱ型の周りは、半径 " + a + " cm・中心角90°のカーブが2本だよ。",
            "ヒント2（合体）：90°のカーブ2本を合体させると、半径 " + a + " cm（直径 " + d + " cm）の「半円1個分」になるよ！",
            "ヒント3（あらすじ）：半円の弧 ＝ 直径 " + d + " × 3.14 ÷ 2 ＝ " + a + " × 3.14 を紙で計算しよう。"
          ],
          summarySteps: [
            "葉っぱ型を囲む2本のカーブは、どちらも半径 " + a + " cm・中心角90°のおうぎ形の弧。",
            "2本を合体させると 90°＋90°＝180°（半径 " + a + " cm、直径 " + d + " cm の半円1個分）。",
            "周りの長さ ＝ " + d + " × 3.14 ÷ 2 ＝ " + a + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderLeafPerimSvg
    }
  ];

  if (global.ZukeiAreaData && Array.isArray(global.ZukeiAreaData.STAGES)) {
    CH3_STAGES.forEach(function (st) {
      global.ZukeiAreaData.STAGES.push(st);
    });
  }
})(window);
