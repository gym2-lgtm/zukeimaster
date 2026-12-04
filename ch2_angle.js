/* ==========================================================================
   data/ch2_angle.js
   図解マスター：第2章 角度・折り返し・辺の長さ（全8ステージ）
   - Stage 1（問1）：正五角形と内部の点F（二等辺三角形の連鎖）
   - Stage 2（問2）：正多角形と正三角形の合体（108°と60°の差）
   - Stage 3（問3）：正多角形と平行線（くの字とZ角リレー）
   - Stage 4（問4）：二等辺三角形の連鎖とスリッパ（AB＝BC＝CD＝DE）
   - Stage 5（問8）：半円の中心ビームと平行線（Z角＋二等辺三角形）
   - Stage 6（問9）：正方形の折り返しと「2：1 → 30°・60°の逆発見」
   - Stage 7（問10）：1組の三角定規の重なり（スリッパ2連発）
   - Stage 8（問15）：角がすべて120°の六角形（外へ伸ばして正三角形）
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
      '" stroke="' + (color || "#dc2626") + '" stroke-width="2.6" />';
  }

  /* ----------------------------------------------------------------------
     Stage 1：正五角形と内部の点F（EA＝EF＝ED 二等辺三角形の連鎖）
     ---------------------------------------------------------------------- */
  function renderPentF_Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showMarks = Boolean(exp.showMarks) || rev >= 3;

    const eaf = params.eaf;
    const aef = 180 - 2 * eaf;
    const fed = 108 - aef;

    const cx = 180, cy = 138, R = 96, deg = Math.PI / 180;
    const angles = [-90, -162, -234, -306, -18]; /* A, B, C, D, E */
    const labels = ["A", "B", "C", "D", "E"];
    const V = angles.map(function (a) {
      return { x: cx + R * Math.cos(a * deg), y: cy + R * Math.sin(a * deg) };
    });
    const A = V[0], D = V[3], E = V[4];
    const side = Math.hypot(A.x - E.x, A.y - E.y);
    const angEA = Math.atan2(A.y - E.y, A.x - E.x);
    const angEF = angEA - aef * deg;
    const F = { x: E.x + side * Math.cos(angEF), y: E.y + side * Math.sin(angEF) };

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 264" role="img" aria-label="正五角形と内部の点F">';
    svg += '<rect x="1" y="1" width="358" height="262" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 正五角形本体 */
    svg += '<polygon points="' + V.map(pt).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

    /* Step 2〜3：△EAF（青）を強調 */
    if (rev === 2 || rev === 3) {
      svg += '<polygon points="' + [E, A, F].map(pt).join(" ") + '" fill="#93c5fd" fill-opacity="0.48" stroke="#1976d2" stroke-width="2" />';
    }
    /* Step 4〜5：△EFD（オレンジ）を強調 */
    if (rev >= 4) {
      svg += '<polygon points="' + [E, A, F].map(pt).join(" ") + '" fill="#dbeafe" fill-opacity="0.4" />';
      svg += '<polygon points="' + [E, F, D].map(pt).join(" ") + '" fill="#fdba74" fill-opacity="0.55" stroke="#ea580c" stroke-width="2" />';
    }

    /* 内部の線 AF, EF, DF */
    svg += '<line x1="' + A.x.toFixed(1) + '" y1="' + A.y.toFixed(1) + '" x2="' + F.x.toFixed(1) + '" y2="' + F.y.toFixed(1) + '" stroke="#0f2942" stroke-width="1.8" />';
    svg += '<line x1="' + E.x.toFixed(1) + '" y1="' + E.y.toFixed(1) + '" x2="' + F.x.toFixed(1) + '" y2="' + F.y.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';
    svg += '<line x1="' + D.x.toFixed(1) + '" y1="' + D.y.toFixed(1) + '" x2="' + F.x.toFixed(1) + '" y2="' + F.y.toFixed(1) + '" stroke="#0f2942" stroke-width="1.8" />';

    /* チョンチョン印（EA = EF = ED） */
    if (showMarks) {
      svg += '<line x1="' + E.x.toFixed(1) + '" y1="' + E.y.toFixed(1) + '" x2="' + A.x.toFixed(1) + '" y2="' + A.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<line x1="' + E.x.toFixed(1) + '" y1="' + E.y.toFixed(1) + '" x2="' + F.x.toFixed(1) + '" y2="' + F.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<line x1="' + E.x.toFixed(1) + '" y1="' + E.y.toFixed(1) + '" x2="' + D.x.toFixed(1) + '" y2="' + D.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += tickMark(E.x, E.y, A.x, A.y, "#dc2626");
      svg += tickMark(E.x, E.y, F.x, F.y, "#dc2626");
      svg += tickMark(E.x, E.y, D.x, D.y, "#dc2626");
    }

    /* 角度ラベル */
    svg += '<text x="' + (A.x + 12).toFixed(1) + '" y="' + (A.y + 34).toFixed(1) + '" font-size="12" font-weight="bold" fill="#1d4ed8">' + eaf + "°</text>";
    if (rev === 1) {
      svg += '<text x="' + (E.x - 24).toFixed(1) + '" y="' + (E.y + 16).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">？°</text>';
    }
    if (rev >= 2 && showMarks) {
      svg += '<text x="' + (F.x + 16).toFixed(1) + '" y="' + (F.y - 12).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#1d4ed8">' + eaf + "°</text>";
    }
    if (rev >= 3) {
      svg += '<text x="' + (E.x - 36).toFixed(1) + '" y="' + (E.y - 6).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">' + aef + "°</text>";
    }
    if (rev >= 4) {
      svg += '<text x="' + (E.x - 26).toFixed(1) + '" y="' + (E.y + 26).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">' + fed + "°</text>";
    }

    /* 求める角ア（∠EFD） */
    svg += '<text x="' + (F.x + 28).toFixed(1) + '" y="' + (F.y + 22).toFixed(1) + '" font-size="13" font-weight="bold" fill="#dc2626">ア</text>';

    /* 頂点ラベル */
    for (let i = 0; i < 5; i++) {
      const lx = cx + (R + 16) * Math.cos(angles[i] * deg);
      const ly = cy + (R + 16) * Math.sin(angles[i] * deg) + 5;
      svg += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">' + labels[i] + "</text>";
    }
    svg += '<circle cx="' + F.x.toFixed(1) + '" cy="' + F.y.toFixed(1) + '" r="3.5" fill="#0f2942" />';
    svg += '<text x="' + (F.x - 14).toFixed(1) + '" y="' + (F.y + 5).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">F</text>';
    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">正五角形（EF ＝ 1辺の長さ）</text>';
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 2：正多角形と正三角形の合体（108°と60°の差）
     ---------------------------------------------------------------------- */
  function renderPolyEqTriSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showMarks = Boolean(exp.showMarks) || rev >= 3;

    const n = params.n;
    const intA = params.intA;
    const diffA = intA - 60;
    const baseA = (180 - diffA) / 2;

    const cx = 180, cy = 140, R = 96, deg = Math.PI / 180;
    /* 下辺が水平になるように配置：下の2頂点 C(左下), D(右下) が水平に並ぶ */
    const step = 360 / n;
    const startAng = 90 + step / 2; /* C の角度（左下） */
    /* 頂点を反時計回りに生成し、C=0(左下), D=1(右下)... B=n-1(Cの左上隣) */
    const V = [];
    for (let i = 0; i < n; i++) {
      const a = (startAng - i * step) * deg;
      V.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
    }
    const C = V[0]; /* 左下 */
    const D = V[1]; /* 右下 */
    const B = V[n - 1]; /* Cの左上隣 */
    const side = Math.hypot(D.x - C.x, D.y - C.y);
    /* CDの上に正三角形CDF（Fは上側） */
    const F = { x: (C.x + D.x) / 2, y: C.y - side * Math.sqrt(3) / 2 };

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 264" role="img" aria-label="正多角形と正三角形の合体">';
    svg += '<rect x="1" y="1" width="358" height="262" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 正n角形本体 */
    svg += '<polygon points="' + V.map(pt).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

    /* 正三角形CDF（薄い緑） */
    svg += '<polygon points="' + [C, D, F].map(pt).join(" ") + '" fill="#dcfce7" fill-opacity="0.72" stroke="#15803d" stroke-width="2" />';

    /* Step 2以降：二等辺三角形CBF（オレンジ）を強調 */
    if (rev >= 2) {
      svg += '<polygon points="' + [C, B, F].map(pt).join(" ") + '" fill="#fdba74" fill-opacity="0.62" stroke="#ea580c" stroke-width="2" />';
    }

    /* 線分BF */
    svg += '<line x1="' + B.x.toFixed(1) + '" y1="' + B.y.toFixed(1) + '" x2="' + F.x.toFixed(1) + '" y2="' + F.y.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';

    /* チョンチョン印（CB = CD = CF = DF） */
    if (showMarks) {
      svg += '<line x1="' + C.x.toFixed(1) + '" y1="' + C.y.toFixed(1) + '" x2="' + B.x.toFixed(1) + '" y2="' + B.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.8" />';
      svg += '<line x1="' + C.x.toFixed(1) + '" y1="' + C.y.toFixed(1) + '" x2="' + F.x.toFixed(1) + '" y2="' + F.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.8" />';
      svg += '<line x1="' + C.x.toFixed(1) + '" y1="' + C.y.toFixed(1) + '" x2="' + D.x.toFixed(1) + '" y2="' + D.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" />';
      svg += tickMark(C.x, C.y, B.x, B.y, "#dc2626");
      svg += tickMark(C.x, C.y, F.x, F.y, "#dc2626");
      svg += tickMark(C.x, C.y, D.x, D.y, "#dc2626");
    }

    /* 角度ラベル */
    if (rev >= 1) {
      svg += '<text x="' + (C.x + 28).toFixed(1) + '" y="' + (C.y - 10).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#15803d">60°</text>';
      svg += '<text x="' + F.x.toFixed(1) + '" y="' + (F.y + 26).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">60°</text>';
    }
    if (rev >= 2) {
      svg += '<text x="' + (C.x + 4).toFixed(1) + '" y="' + (C.y - 30).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">' + diffA + "°</text>";
    }
    if (rev >= 3) {
      svg += '<text x="' + (F.x - 24).toFixed(1) + '" y="' + (F.y + 24).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">' + fmt(baseA) + "°</text>";
    }

    /* 求める角ア（∠BFD）の弧と文字 */
    svg += '<text x="' + (F.x - 10).toFixed(1) + '" y="' + (F.y + 44).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">ア（∠BFD）</text>';

    /* 頂点ラベル B, C, D, F */
    svg += '<text x="' + (B.x - 16).toFixed(1) + '" y="' + (B.y + 4).toFixed(1) + '" font-size="14" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (C.x - 14).toFixed(1) + '" y="' + (C.y + 16).toFixed(1) + '" font-size="14" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (D.x + 12).toFixed(1) + '" y="' + (D.y + 16).toFixed(1) + '" font-size="14" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<circle cx="' + F.x.toFixed(1) + '" cy="' + F.y.toFixed(1) + '" r="3.5" fill="#15803d" />';
    svg += '<text x="' + F.x.toFixed(1) + '" y="' + (F.y - 10).toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">F</text>';

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">正' + n + "角形 ＋ 正三角形CDF</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 3：正多角形と平行線ア・イ（くの字とZ角リレー）
     ---------------------------------------------------------------------- */
  function renderPolyParallelSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showParallel = Boolean(exp.showParallel) || rev >= 4;

    const n = params.n;
    const intA = params.intA;
    const leftA = params.leftA;
    const rightA = 180 - leftA;
    const lowerA = intA - rightA;
    const deg = Math.PI / 180;

    /* 頂点E=(232, 128) を右側の折れ曲がり点に固定し、辺EA(上左へ rightA°) と辺ED(下左へ lowerA°) を正確に配置 */
    const Ex = 232, Ey = 128;
    const yTop = 58, yBot = 198;
    const sideLen = 112;

    /* 正n角形の辺を正確に計算して全体を描画 */
    const angEA = (180 + rightA) * deg; /* SVGで上左方向（y減少・x減少）: cos(-180+rightA) -> 角度は -(180-rightA) */
    const aEA = -(180 - rightA) * deg;  /* x<0, y<0 */
    const aED = (180 - lowerA) * deg;   /* x<0, y>0 */

    /* 多角形の全頂点を反時計回りに E から構築 */
    const polyPts = [{ x: Ex, y: Ey }];
    let curAng = aEA;
    const extStep = -(360 / n) * deg;
    for (let i = 1; i < n; i++) {
      const prev = polyPts[i - 1];
      polyPts.push({
        x: prev.x + sideLen * Math.cos(curAng),
        y: prev.y + sideLen * Math.sin(curAng)
      });
      curAng += extStep;
    }

    /* 平行線ア(yTop)と辺EAの交点P、平行線イ(yBot)と辺EDの交点Q */
    const tP = (yTop - Ey) / Math.sin(aEA);
    const Px = Ex + tP * Math.cos(aEA);
    const tQ = (yBot - Ey) / Math.sin(aED);
    const Qx = Ex + tQ * Math.cos(aED);

    let svg = '<svg class="geo-svg" viewBox="0 0 360 250" role="img" aria-label="正多角形と平行線">';
    svg += '<rect x="1" y="1" width="358" height="248" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 多角形本体（はみ出しもクリップせずすっきり収まるように clipPath 使用） */
    svg += '<defs><clipPath id="st3-clip"><rect x="4" y="4" width="352" height="242" rx="8" /></clipPath></defs>';
    svg += '<g clip-path="url(#st3-clip)">';
    svg += '<polygon points="' + polyPts.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ") + '" fill="#dbeafe" fill-opacity="0.38" stroke="#0f2942" stroke-width="2" />';
    svg += "</g>";

    /* 平行線ア・イ */
    svg += '<line x1="16" y1="' + yTop + '" x2="344" y2="' + yTop + '" stroke="#0f2942" stroke-width="2.4" />';
    svg += '<line x1="16" y1="' + yBot + '" x2="344" y2="' + yBot + '" stroke="#0f2942" stroke-width="2.4" />';
    svg += '<text x="26" y="' + (yTop - 8) + '" font-size="13" font-weight="bold" fill="#0f2942">ア</text>';
    svg += '<text x="26" y="' + (yBot - 8) + '" font-size="13" font-weight="bold" fill="#0f2942">イ</text>';

    /* くの字の2辺（P-E-Q）を強調 */
    svg += '<polyline points="' + Px.toFixed(1) + "," + yTop + " " + Ex + "," + Ey + " " + Qx.toFixed(1) + "," + yBot + '" fill="none" stroke="#1976d2" stroke-width="3" />';

    /* 実験ON（または Step 4）：頂点Eを通る赤い平行な補助線 */
    if (showParallel) {
      svg += '<line x1="46" y1="' + Ey + '" x2="314" y2="' + Ey + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 3" />';
      svg += '<text x="' + (Ex - 48) + '" y="' + (Ey - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">Z角 ' + rightA + "°</text>";
      if (rev >= 4) {
        svg += '<text x="' + (Ex - 48) + '" y="' + (Ey + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">' + lowerA + "°</text>";
      } else {
        svg += '<text x="' + (Ex - 48) + '" y="' + (Ey + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">下＝？°</text>';
      }
    }

    /* 角度ラベル */
    svg += '<text x="' + (Px - 28).toFixed(1) + '" y="' + (yTop + 18) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f2942">' + leftA + "°</text>";
    if (rev >= 2) {
      svg += '<text x="' + (Px + 28).toFixed(1) + '" y="' + (yTop + 18) + '" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1d4ed8">' + rightA + "°</text>";
    } else {
      svg += '<text x="' + (Px + 24).toFixed(1) + '" y="' + (yTop + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">？°</text>';
    }

    svg += '<circle cx="' + Ex + '" cy="' + Ey + '" r="4.5" fill="#dc2626" />';
    svg += '<text x="' + (Ex + 12) + '" y="' + (Ey + 5) + '" font-size="14" font-weight="bold" fill="#0f172a">E</text>';
    if (rev === 2) {
      svg += '<text x="' + (Ex + 46) + '" y="' + (Ey + 5) + '" font-size="12" font-weight="bold" fill="#dc2626">1つの角＝？°</text>';
    } else if (rev >= 3) {
      svg += '<text x="' + (Ex + 44) + '" y="' + (Ey + 5) + '" font-size="12" font-weight="bold" fill="#1e40af">計 ' + intA + "°</text>";
    }

    /* 求める角 x（直線イの上・辺EQの右側） */
    svg += '<text x="' + (Qx + 26).toFixed(1) + '" y="' + (yBot - 8) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">x</text>';
    svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">平行な直線ア・イ と 正' + n + "角形</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 4：二等辺三角形の連鎖とスリッパ（AB＝BC＝CD＝DE）
     ---------------------------------------------------------------------- */
  function renderIsoChainSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showSlipper = Boolean(exp.showSlipper) || rev >= 3;

    const a = params.a;
    const deg = Math.PI / 180;
    const ar = a * deg;

    /* 座標計算（すべて辺長 L で統一し、幅300pxに自動フィット） */
    const rE = Math.sin(4 * ar) / Math.sin(ar);
    const L = Math.min(82, 265 / rE);
    const ax = 28, ay = 176;

    const A = { x: ax, y: ay };
    const B = { x: ax + L * Math.cos(-ar), y: ay + L * Math.sin(-ar) };
    const C = { x: ax + (L * Math.sin(2 * ar) / Math.sin(ar)), y: ay };
    const D = { x: ax + (L * Math.sin(3 * ar) / Math.sin(ar)) * Math.cos(-ar), y: ay + (L * Math.sin(3 * ar) / Math.sin(ar)) * Math.sin(-ar) };
    const E = { x: ax + L * rE, y: ay };

    /* 延長線（A->Dの先、A->Eの先） */
    const rayTopEnd = { x: ax + (L * rE + 36) * Math.cos(-ar), y: ay + (L * rE + 36) * Math.sin(-ar) };
    const rayBotEnd = { x: Math.min(344, E.x + 48), y: ay };

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 222" role="img" aria-label="二等辺三角形の連鎖とスリッパ">';
    svg += '<rect x="1" y="1" width="358" height="220" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* Step別ハイライト三角形 */
    if (rev === 1) {
      svg += '<polygon points="' + [A, B, C].map(pt).join(" ") + '" fill="#93c5fd" fill-opacity="0.52" stroke="#1976d2" stroke-width="2" />';
    } else if (rev === 2 && showSlipper) {
      /* 超重要！スリッパの三角形 △ACD を黄色で強調 */
      svg += '<polygon points="' + [A, C, D].map(pt).join(" ") + '" fill="#fde047" fill-opacity="0.58" stroke="#b45309" stroke-width="2.2" />';
    } else if (rev >= 3) {
      svg += '<polygon points="' + [A, D, E].map(pt).join(" ") + '" fill="#fed7aa" fill-opacity="0.45" stroke="#ea580c" stroke-width="1.8" />';
    }

    /* 2本の半直線 */
    svg += '<line x1="' + ax + '" y1="' + ay + '" x2="' + rayTopEnd.x.toFixed(1) + '" y2="' + rayTopEnd.y.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';
    svg += '<line x1="' + ax + '" y1="' + ay + '" x2="' + rayBotEnd.x.toFixed(1) + '" y2="' + rayBotEnd.y + '" stroke="#0f2942" stroke-width="2" />';

    /* 折れ線 A-B-C-D-E と等長チョンチョン印 */
    svg += '<polyline points="' + [A, B, C, D, E].map(pt).join(" ") + '" fill="none" stroke="#1976d2" stroke-width="2.4" />';
    svg += tickMark(A.x, A.y, B.x, B.y, "#dc2626");
    svg += tickMark(B.x, B.y, C.x, C.y, "#dc2626");
    svg += tickMark(C.x, C.y, D.x, D.y, "#dc2626");
    svg += tickMark(D.x, D.y, E.x, E.y, "#dc2626");

    /* 角度ラベル */
    svg += '<text x="' + (ax + 38) + '" y="' + (ay - 5) + '" font-size="12" font-weight="bold" fill="#1d4ed8">' + a + "°</text>";
    if (rev >= 1) {
      svg += '<text x="' + (C.x - 24).toFixed(1) + '" y="' + (ay - 6) + '" font-size="11" font-weight="bold" fill="#1d4ed8">' + a + "°</text>";
    }
    if (rev >= 2) {
      svg += '<text x="' + (B.x + 14).toFixed(1) + '" y="' + (B.y + 4).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#c2410c">' + (2 * a) + "°</text>";
      svg += '<text x="' + (D.x - 18).toFixed(1) + '" y="' + (D.y + 22).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#c2410c">' + (2 * a) + "°</text>";
    }
    if (rev >= 3) {
      svg += '<text x="' + (C.x + 18).toFixed(1) + '" y="' + (ay - 6) + '" font-size="11.5" font-weight="bold" fill="#15803d">' + (3 * a) + "°</text>";
      svg += '<text x="' + (E.x - 22).toFixed(1) + '" y="' + (ay - 6) + '" font-size="11.5" font-weight="bold" fill="#15803d">' + (3 * a) + "°</text>";
    }

    /* 求める外角 x（Eの右側） */
    svg += '<path d="M ' + (E.x + 22).toFixed(1) + " " + ay + " A 22 22 0 0 0 " + (E.x + 22 * Math.cos(-Math.PI + 3 * ar)).toFixed(1) + " " + (ay + 22 * Math.sin(-Math.PI + 3 * ar)).toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="2.2" />';
    svg += '<text x="' + (E.x + 24).toFixed(1) + '" y="' + (ay - 14) + '" font-size="14" font-weight="bold" fill="#dc2626">x</text>';

    /* 頂点ラベル */
    svg += '<text x="' + (A.x - 14) + '" y="' + (A.y + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (B.x - 4).toFixed(1) + '" y="' + (B.y - 10).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + C.x.toFixed(1) + '" y="' + (C.y + 18) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (D.x - 4).toFixed(1) + '" y="' + (D.y - 10).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + E.x.toFixed(1) + '" y="' + (E.y + 18) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">E</text>';

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">AB ＝ BC ＝ CD ＝ DE（すべて同じ長さ）</text>';
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 5：半円の中心ビームと平行線（AB // CD）
     ---------------------------------------------------------------------- */
  function renderSemiBeamSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showBeam = Boolean(exp.showBeam) || rev >= 2;

    const a = params.a;
    const deg = Math.PI / 180;
    const ox = 180, oy = 188, R = 128;
    const A = { x: ox - R, y: oy };
    const B = { x: ox + R, y: oy };
    const C = { x: ox + R * Math.cos(-2 * a * deg), y: oy + R * Math.sin(-2 * a * deg) };
    const D = { x: ox - R * Math.cos(-2 * a * deg), y: C.y };

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="半円の中心ビームと平行線">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 半円本体 */
    svg += '<path d="M ' + A.x + " " + oy + " A " + R + " " + R + " 0 0 1 " + B.x + " " + oy + ' Z" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

    /* Step 2：△OAC（青）強調、Step 3〜4：△OCD（オレンジ）強調 */
    if (rev === 2) {
      svg += '<polygon points="' + [A, { x: ox, y: oy }, C].map(pt).join(" ") + '" fill="#93c5fd" fill-opacity="0.45" />';
    } else if (rev >= 3) {
      svg += '<polygon points="' + [{ x: ox, y: oy }, C, D].map(pt).join(" ") + '" fill="#fdba74" fill-opacity="0.52" />';
    }

    /* 弦AC・平行な弦CD */
    svg += '<line x1="' + A.x + '" y1="' + oy + '" x2="' + C.x.toFixed(1) + '" y2="' + C.y.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';
    svg += '<line x1="' + D.x.toFixed(1) + '" y1="' + D.y.toFixed(1) + '" x2="' + C.x.toFixed(1) + '" y2="' + C.y.toFixed(1) + '" stroke="#1976d2" stroke-width="2.4" />';

    /* 平行マーク（矢印 >>） */
    svg += '<text x="' + ox + '" y="' + (C.y - 6).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">AB と平行</text>';

    /* 中心ビーム OC・OD */
    if (showBeam) {
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + C.x.toFixed(1) + '" y2="' + C.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + D.x.toFixed(1) + '" y2="' + D.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += tickMark(ox, oy, A.x, oy, "#dc2626");
      svg += tickMark(ox, oy, C.x, C.y, "#dc2626");
      svg += tickMark(ox, oy, D.x, D.y, "#dc2626");
    }

    /* 角度ラベル */
    svg += '<text x="' + (A.x + 36) + '" y="' + (oy - 6) + '" font-size="12" font-weight="bold" fill="#1d4ed8">' + a + "°</text>";
    if (showBeam && rev >= 1) {
      svg += '<text x="' + (C.x - 34).toFixed(1) + '" y="' + (C.y + 18).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#1d4ed8">' + a + "°</text>";
    }
    if (rev >= 2) {
      svg += '<text x="' + (ox + 34) + '" y="' + (oy - 8) + '" font-size="12" font-weight="bold" fill="#c2410c">' + (2 * a) + "°</text>";
    }
    if (rev >= 3) {
      svg += '<text x="' + (C.x - 24).toFixed(1) + '" y="' + (C.y + 15).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#c2410c"></text>';
      svg += '<text x="' + (ox - 36) + '" y="' + (oy - 8) + '" font-size="12" font-weight="bold" fill="#c2410c">' + (2 * a) + "°</text>";
    }

    /* 求める角 x（∠COD） */
    svg += '<text x="' + ox + '" y="' + (oy - 38) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">x</text>';

    /* 頂点ラベル */
    svg += '<circle cx="' + ox + '" cy="' + oy + '" r="4.5" fill="#1976d2" />';
    svg += '<text x="' + ox + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#1976d2">O</text>';
    svg += '<text x="' + (A.x - 14) + '" y="' + (oy + 5) + '" font-size="14" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (B.x + 12) + '" y="' + (oy + 5) + '" font-size="14" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (C.x + 12).toFixed(1) + '" y="' + (C.y - 4).toFixed(1) + '" font-size="14" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (D.x - 16).toFixed(1) + '" y="' + (D.y - 4).toFixed(1) + '" font-size="14" font-weight="bold" fill="#0f172a">D</text>';

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">中心Oの半円（AB // CD）</text>';
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 6：正方形の折り返しと「2：1 → 30°・60°の逆発見」
     ---------------------------------------------------------------------- */
  function renderSqFold21Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showMirror = Boolean(exp.mirror21) || rev >= 2;
    const target = params.target; /* "AEB" | "BED" | "PED" | "ABE" */

    /* 正方形ABCD（1辺 L=176）: A(88,36), B(88,212), C(264,212), D(264,36) */
    const L = 176;
    const x0 = 88, y0 = 36;
    const A = { x: x0, y: y0 };
    const B = { x: x0, y: y0 + L };
    const C = { x: x0 + L, y: y0 + L };
    const D = { x: x0 + L, y: y0 };
    const M = { x: x0 + L / 2, y: y0 };
    const N = { x: x0 + L / 2, y: y0 + L };

    /* 折り目BE：Aを縦の真ん中線MN上の点Pへ折る → BP=L, BN=L/2 → P=(x0+L/2, y0+L - L*sqrt(3)/2) */
    const P = { x: x0 + L / 2, y: B.y - (L * Math.sqrt(3)) / 2 };
    /* ∠ABE = 15° なので AE = L * tan(15°) */
    const E = { x: x0 + L * Math.tan((15 * Math.PI) / 180), y: y0 };
    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 248" role="img" aria-label="正方形の折り返しと2対1の直角三角形">';
    svg += '<rect x="1" y="1" width="358" height="246" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 正方形本体 */
    svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + L + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* 真ん中の縦線 MN（2等分線） */
    svg += '<line x1="' + M.x + '" y1="' + M.y + '" x2="' + N.x + '" y2="' + N.y + '" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3" />';

    /* 折り返した三角形 △BPE */
    svg += '<polygon points="' + [B, P, E].map(pt).join(" ") + '" fill="#dbeafe" fill-opacity="0.58" stroke="#1976d2" stroke-width="2" />';
    /* 元の三角形 △BAE（うっすら点線） */
    svg += '<polygon points="' + [B, A, E].map(pt).join(" ") + '" fill="#f8fafc" fill-opacity="0.6" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';

    /* 直角三角形 △BNP（2:1の主役！） */
    if (rev >= 1) {
      svg += '<polygon points="' + [B, N, P].map(pt).join(" ") + '" fill="#fef08a" fill-opacity="0.72" stroke="#b45309" stroke-width="2" />';
      svg += '<rect x="' + (N.x - 10) + '" y="' + (N.y - 10) + '" width="10" height="10" fill="none" stroke="#b45309" stroke-width="1.6" />';
    }

    /* 鏡写し実験ON：右半分 △CNP をくっつけて正三角形 △BPC が出現！ */
    if (rev >= 1 && showMirror) {
      svg += '<polygon points="' + [C, N, P].map(pt).join(" ") + '" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3" />';
      svg += '<polygon points="' + [B, C, P].map(pt).join(" ") + '" fill="none" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<text x="' + (N.x + 36) + '" y="' + (N.y - 34) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">正三角形！</text>';
      svg += '<text x="' + (B.x + 28) + '" y="' + (B.y - 12) + '" font-size="12" font-weight="bold" fill="#dc2626">60°</text>';
    }

    /* 折り目 BE を赤線で強調 */
    svg += '<line x1="' + B.x + '" y1="' + B.y + '" x2="' + E.x.toFixed(1) + '" y2="' + E.y + '" stroke="#dc2626" stroke-width="2.4" />';

    /* 辺の長さヒント */
    svg += '<text x="' + ((B.x + N.x) / 2) + '" y="' + (B.y + 16) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f2942">半分(1)</text>';
    svg += '<text x="' + ((N.x + C.x) / 2) + '" y="' + (B.y + 16) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">半分(1)</text>';
    if (rev >= 1) {
      svg += '<text x="' + ((B.x + P.x) / 2 + 12).toFixed(1) + '" y="' + ((B.y + P.y) / 2 + 4).toFixed(1) + '" font-size="11" font-weight="bold" fill="#b45309">BP＝1辺(2)</text>';
    }

    /* Step 3以降：∠ABE = 15° */
    if (rev >= 3) {
      svg += '<text x="' + (B.x + 6) + '" y="' + (B.y - 54) + '" font-size="11" font-weight="bold" fill="#1d4ed8">15°</text>';
    }

    /* ターゲット角 x の表示位置 */
    if (target === "AEB") {
      svg += '<text x="' + (E.x - 16).toFixed(1) + '" y="' + (E.y + 22) + '" font-size="13" font-weight="bold" fill="#dc2626">x</text>';
    } else if (target === "BED") {
      svg += '<text x="' + (E.x + 14).toFixed(1) + '" y="' + (E.y + 18) + '" font-size="13" font-weight="bold" fill="#dc2626">x</text>';
    } else if (target === "PED") {
      svg += '<text x="' + (E.x + 24).toFixed(1) + '" y="' + (E.y + 18) + '" font-size="13" font-weight="bold" fill="#dc2626">x</text>';
    } else {
      svg += '<text x="' + (B.x + 6) + '" y="' + (B.y - 68) + '" font-size="13" font-weight="bold" fill="#dc2626">x</text>';
    }

    /* 頂点ラベル */
    svg += '<text x="' + (A.x - 14) + '" y="' + (A.y + 4) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (B.x - 14) + '" y="' + (B.y + 6) + '" font-size="13" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (C.x + 10) + '" y="' + (C.y + 6) + '" font-size="13" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (D.x + 10) + '" y="' + (D.y + 4) + '" font-size="13" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + E.x.toFixed(1) + '" y="' + (E.y - 8) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">E</text>';
    svg += '<circle cx="' + P.x.toFixed(1) + '" cy="' + P.y.toFixed(1) + '" r="4" fill="#1976d2" />';
    svg += '<text x="' + (P.x + 12).toFixed(1) + '" y="' + (P.y - 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#1976d2">P</text>';
    svg += '<text x="' + M.x + '" y="' + (M.y - 8) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#64748b">真ん中の線</text>';
    svg += '<text x="12" y="20" font-size="12" font-weight="bold" fill="#475569">正方形ABCD（Aを真ん中の線へ折る）</text>';
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 7：1組の三角定規の重なり（スリッパ2連発）
     ---------------------------------------------------------------------- */
  function renderSetSquaresSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showSlipper = Boolean(exp.showSlipper) || rev >= 3;

    const g = params.g;
    const a = g + 45;
    const deg = Math.PI / 180;
    const ar = a * deg;
    const gr = g * deg;

    /* 三角定規① (30-60-90)：A(30°)=(34,186), B(90°)=(286,186), C(60°)=(286, 40.5) */
    const Ax = 34, Ay = 186, Bx = 286, By = 186;
    const Cx = 286, Cy = 186 - 252 * Math.tan(30 * deg);

    /* 三角定規② (45-45-90)：D(45°)がABの下、DEがABをS(150,186)で切る、DFがABをKで切る */
    const Sx = 150, Sy = 186;
    const Dx = Sx - 38 * Math.cos(ar);
    const Dy = Sy + 38 * Math.sin(ar);
    const tK = (Dy - 186) / Math.sin(gr);
    const Kx = Dx + tK * Math.cos(gr);
    const L2 = 158;
    const Ex = Dx + L2 * Math.cos(ar);
    const Ey = Dy - L2 * Math.sin(ar);
    const Fx = Dx + L2 * Math.SQRT2 * Math.cos(gr);
    const Fy = Dy - L2 * Math.SQRT2 * Math.sin(gr);

    /* DEとACの交点T */
    const uT = (Sx - Ax) / (Math.sin(ar) / Math.tan(30 * deg) - Math.cos(ar));
    const Tx = Sx + uT * Math.cos(ar);
    const Ty = Sy - uT * Math.sin(ar);

    let svg = '<svg class="geo-svg" viewBox="0 0 360 248" role="img" aria-label="1組の三角定規の重なり">';
    svg += '<rect x="1" y="1" width="358" height="246" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 三角定規①（薄青）と三角定規②（薄オレンジ） */
    svg += '<polygon points="' + Ax + "," + Ay + " " + Bx + "," + By + " " + Cx + "," + Cy.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.38" stroke="#0f2942" stroke-width="2" />';
    svg += '<polygon points="' + Dx.toFixed(1) + "," + Dy.toFixed(1) + " " + Ex.toFixed(1) + "," + Ey.toFixed(1) + " " + Fx.toFixed(1) + "," + Fy.toFixed(1) + '" fill="#fed7aa" fill-opacity="0.35" stroke="#475569" stroke-width="2" />';

    /* Step 2：スリッパ①（△DSK）を黄色強調 */
    if (rev === 2 && showSlipper) {
      svg += '<polygon points="' + Dx.toFixed(1) + "," + Dy.toFixed(1) + " " + Sx + "," + Sy + " " + Kx.toFixed(1) + "," + Sy + '" fill="#fde047" fill-opacity="0.82" stroke="#b45309" stroke-width="2.2" />';
    }
    /* Step 3〜4：スリッパ②（△AST）を青強調 */
    if (rev >= 3) {
      svg += '<polygon points="' + Ax + "," + Ay + " " + Sx + "," + Sy + " " + Tx.toFixed(1) + "," + Ty.toFixed(1) + '" fill="#93c5fd" fill-opacity="0.58" stroke="#1976d2" stroke-width="2.2" />';
    }

    /* 直角マーク（B） */
    svg += '<rect x="' + (Bx - 12) + '" y="' + (By - 12) + '" width="12" height="12" fill="none" stroke="#0f2942" stroke-width="1.5" />';

    /* 角度ラベル */
    if (rev >= 1) {
      svg += '<text x="' + (Ax + 36) + '" y="' + (Ay - 6) + '" font-size="12" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="' + (Dx + 6).toFixed(1) + '" y="' + (Dy - 12).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#c2410c">45°</text>';
    }
    /* 与えられた角 g（Kの右側） */
    svg += '<text x="' + (Kx + 26).toFixed(1) + '" y="' + (Sy - 6) + '" font-size="12" font-weight="bold" fill="#0f2942">' + g + "°</text>";

    if (rev >= 3) {
      svg += '<text x="' + (Sx + 14) + '" y="' + (Sy - 10) + '" font-size="12" font-weight="bold" fill="#dc2626">' + a + "°</text>";
    }

    /* 求める角 x（∠ATS） */
    svg += '<text x="' + (Tx - 18).toFixed(1) + '" y="' + (Ty + 22).toFixed(1) + '" font-size="14" font-weight="bold" fill="#dc2626">x</text>';

    /* 頂点ラベル */
    svg += '<text x="' + (Ax - 14) + '" y="' + (Ay + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (Bx + 10) + '" y="' + (By + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (Cx + 10) + '" y="' + (Cy + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (Dx - 14).toFixed(1) + '" y="' + (Dy + 6).toFixed(1) + '" font-size="13" font-weight="bold" fill="#c2410c">D</text>';
    svg += '<text x="' + (Sx - 12) + '" y="' + (Sy + 16) + '" font-size="12" font-weight="bold" fill="#475569">S</text>';
    svg += '<text x="' + (Kx + 4).toFixed(1) + '" y="' + (Sy + 16) + '" font-size="12" font-weight="bold" fill="#475569">K</text>';
    svg += '<text x="' + (Tx - 6).toFixed(1) + '" y="' + (Ty - 10).toFixed(1) + '" font-size="12" font-weight="bold" fill="#475569">T</text>';

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">1組の三角定規（30°・60°・90° と 45°・45°・90°）</text>';
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 8：角がすべて120°の六角形（外へ伸ばして正三角形）
     ---------------------------------------------------------------------- */
  function renderHex120LenSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showExtend = Boolean(exp.showExtend) || rev >= 2;

    const s1 = params.s[0], s2 = params.s[1], s3 = params.s[2], s4 = params.s[3], s5 = params.s[4], s6 = params.s[5];
    const L = s2 + s3 + s4; /* 大きな正三角形の1辺 */

    /* 大きな正三角形（上頂点P, 左下Q, 右下R）を viewBox="0 0 360 256" にぴったり配置 */
    const triSide = 212;
    const Px = 180, Py = 26;
    const triH = (triSide * Math.sqrt(3)) / 2; /* 183.6 */
    const Qx = Px - triSide / 2, Qy = Py + triH; /* (74, 209.6) */
    const Rx = Px + triSide / 2, Ry = Py + triH; /* (286, 209.6) */

    function lerp(x1, y1, x2, y2, t) { return { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t }; }

    /* 左辺PQ上に F, A（Pからs6でA? いや、上カット=s6(FA)、左下カット=s2(BC)、右下カット=s4(DE)）：
       - 辺PQ（左上→左下）= s6(PF) + s1(AB? wait):
       Let's match the exact 3 sides of big equilateral triangle PQR:
       - Top cut triangle on FA (side s6): PF = s6 on PQ, PA = s6 on PR? Wait: FA is horizontal at top!
       - Bottom-left cut triangle on BC (side s2): QB = s2 on QP, QC = s2 on QR!
       - Bottom-right cut triangle on DE (side s4): RD = s4 on RQ, RE = s4 on RP!
       Check the 3 sides of PQR:
       - Left side PQ = PF(s6) + AB(s1) + QB(s2) = s6 + s1 + s2 = L! (Wait: top vertex on PQ is A, then B going down! Let's label counter-clockwise: F(top-right on PR), A(top-left on PQ), B(bottom-left on PQ), C(bottom-left on QR), D(bottom-right on QR), E(bottom-right on PR)!)
       Check sides counter-clockwise:
       - A->B on PQ: length s1
       - B->C across corner Q: length s2 (cut-off equilateral triangle QBC has QB=QC=BC=s2!)
       - C->D on QR: length s3
       - D->E across corner R: length s4 (cut-off equilateral triangle RDE has RD=RE=DE=s4!)
       - E->F on RP: length s5
       - F->A across corner P: length s6 (cut-off equilateral triangle PFA has PF=PA=FA=s6!)
       Check sums:
       - Left side PQ = PA(s6) + AB(s1) + QB(s2) = s6 + s1 + s2 = L!
       - Bottom side QR = QC(s2) + CD(s3) + RD(s4) = s2 + s3 + s4 = L!
       - Right side RP = RE(s4) + EF(s5) + PF(s6) = s4 + s5 + s6 = L!
       PERFECT 100% GEOMETRIC MATCH!
    */
    const A = lerp(Px, Py, Qx, Qy, s6 / L);
    const B = lerp(Px, Py, Qx, Qy, (s6 + s1) / L);
    const C = lerp(Qx, Qy, Rx, Ry, s2 / L);
    const D = lerp(Qx, Qy, Rx, Ry, (s2 + s3) / L);
    const E = lerp(Rx, Ry, Px, Py, s4 / L);
    const F = lerp(Rx, Ry, Px, Py, (s4 + s5) / L);

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }
    function midLbl(p1, p2, dx, dy, txt, col) {
      return '<text x="' + ((p1.x + p2.x) / 2 + dx).toFixed(1) + '" y="' + ((p1.y + p2.y) / 2 + dy).toFixed(1) +
        '" text-anchor="middle" font-size="12" font-weight="bold" fill="' + (col || "#0f2942") + '">' + txt + "</text>";
    }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 250" role="img" aria-label="角がすべて120度の六角形">';
    svg += '<rect x="1" y="1" width="358" height="248" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 六角形本体 */
    svg += '<polygon points="' + [A, B, C, D, E, F].map(pt).join(" ") + '" fill="#dbeafe" fill-opacity="0.52" stroke="#0f2942" stroke-width="2.2" />';

    /* 実験ON（または Step 2以降）：3つの角の正三角形が出現！ */
    if (showExtend) {
      svg += '<polygon points="' + Px + "," + Py + " " + pt(A) + " " + pt(F) + '" fill="#fed7aa" fill-opacity="0.72" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
      svg += '<polygon points="' + Qx + "," + Qy.toFixed(1) + " " + pt(B) + " " + pt(C) + '" fill="#fed7aa" fill-opacity="0.72" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
      svg += '<polygon points="' + Rx + "," + Ry.toFixed(1) + " " + pt(D) + " " + pt(E) + '" fill="#fed7aa" fill-opacity="0.72" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';

      /* 下辺QRの3区間を強調 */
      if (rev === 2) {
        svg += '<line x1="' + Qx + '" y1="' + Qy.toFixed(1) + '" x2="' + Rx + '" y2="' + Ry.toFixed(1) + '" stroke="#dc2626" stroke-width="3.2" />';
      }
      if (rev === 3) {
        svg += '<line x1="' + Px + '" y1="' + Py + '" x2="' + Qx + '" y2="' + Qy.toFixed(1) + '" stroke="#dc2626" stroke-width="3.2" />';
      }
      if (rev >= 4) {
        svg += '<line x1="' + Px + '" y1="' + Py + '" x2="' + Rx + '" y2="' + Ry.toFixed(1) + '" stroke="#dc2626" stroke-width="3.2" />';
      }

      /* 延長した正三角形の辺の長さラベル */
      svg += midLbl({ x: Qx, y: Qy }, C, 0, 16, s2 + "cm", "#c2410c");
      svg += midLbl(D, { x: Rx, y: Ry }, 0, 16, s4 + "cm", "#c2410c");
      svg += midLbl({ x: Qx, y: Qy }, B, -22, 2, s2 + "cm", "#c2410c");
      svg += midLbl({ x: Rx, y: Ry }, E, 22, 2, s4 + "cm", "#c2410c");
      if (rev >= 4) {
        svg += midLbl({ x: Px, y: Py }, A, -22, 0, s6 + "cm", "#1d4ed8");
        svg += midLbl({ x: Px, y: Py }, F, 22, 0, s6 + "cm", "#1d4ed8");
      }
      svg += '<text x="' + Px + '" y="' + (Py - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">P</text>';
      svg += '<text x="' + (Qx - 12) + '" y="' + (Qy + 14).toFixed(1) + '" font-size="12" font-weight="bold" fill="#c2410c">Q</text>';
      svg += '<text x="' + (Rx + 10) + '" y="' + (Ry + 14).toFixed(1) + '" font-size="12" font-weight="bold" fill="#c2410c">R</text>';
    }

    /* 元の六角形の辺の長さラベル */
    svg += midLbl(A, B, -22, 0, s1 + "cm", "#0f2942");
    svg += midLbl(B, C, 14, -8, s2 + "cm", "#0f2942");
    svg += midLbl(C, D, 0, 16, s3 + "cm", "#0f2942");
    svg += midLbl(D, E, -14, -8, s4 + "cm", "#0f2942");
    svg += midLbl(E, F, 22, 0, "EF＝？", "#dc2626");
    svg += midLbl(F, A, 0, 14, rev >= 4 ? s6 + "cm" : "FA＝？", rev >= 4 ? "#1d4ed8" : "#64748b");

    /* 頂点ラベル */
    svg += '<text x="' + (A.x - 14).toFixed(1) + '" y="' + (A.y + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (B.x - 14).toFixed(1) + '" y="' + (B.y + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + (C.x - 6).toFixed(1) + '" y="' + (C.y - 6).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">C</text>';
    svg += '<text x="' + (D.x + 6).toFixed(1) + '" y="' + (D.y - 6).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">D</text>';
    svg += '<text x="' + (E.x + 12).toFixed(1) + '" y="' + (E.y + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">E</text>';
    svg += '<text x="' + (F.x + 12).toFixed(1) + '" y="' + (F.y + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#0f172a">F</text>';

    if (rev >= 3) {
      svg += '<text x="180" y="242" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">大きな正三角形の1辺 ＝ ' + L + " cm</text>";
    } else {
      svg += '<text x="12" y="20" font-size="12" font-weight="bold" fill="#475569">6つの角すべて 120°</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     第2章 全8ステージ定義
     ---------------------------------------------------------------------- */
  const CH2_STAGES = [
    {
      id: "stage_ch2_pent_f",
      chapter: "ch2",
      num: 1,
      title: "正五角形と内部の点F（二等辺の連鎖）",
      weaponTag: "Lab 7 ＋ Lab 8",
      briefing: {
        feature: "正五角形は5つの辺の長さがすべて同じ、1つの角は108°です。さらにEFも1辺と同じ長さなので、同じ長さの辺にチョンチョン印をつけると二等辺三角形が2つ浮かび上がります。",
        labIds: ["lab_polygon_angle", "lab_fold_angle"],
        roadmap: [
          "まず正五角形の1つの角（∠AED）が何度かを確かめる",
          "同じ長さの3本（EA＝EF＝ED）に印をつけ、上の二等辺三角形EAFから∠AEFを出す",
          "108°から引き算して下の角∠FEDを出し、二等辺三角形EFDから角アを求める！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const eaf = mode === "navi" ? 68 : pickDifferent([64, 66, 68, 70, 72], prevParam);
        const aef = 180 - 2 * eaf;
        const fed = 108 - aef;
        const ans = (180 - fed) / 2;
        return {
          stageId: "stage_ch2_pent_f",
          paramKey: eaf,
          params: { eaf: eaf },
          problemText: "正五角形ABCDEの内側に、EFの長さが正五角形の1辺と同じになるように点Fをとりました。角EAFが " + eaf + "° のとき、角ア（∠EFD）の大きさを求めなさい。",
          soloPrompt: "角ア（∠EFD）の大きさは何度ですか？",
          finalAnswer: ans,
          unit: "°",
          steps: [
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ 正五角形の1つの角",
              prompt: "まずは下ごしらえ！正五角形の1つの角（∠AED）は何度？",
              subGuide: "内角の和「180° × (5 − 2) ＝ 540°」を5で割って計算しよう。",
              answer: 108,
              unit: "°",
              wrongHint: "540 ÷ 5 ＝ 108°（または外角 360÷5＝72° だから 180−72＝108°）だよ。",
              logText: "① 正五角形の1つの角（∠AED） ＝ 108°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 2,
              experiment: {
                key: "showMarks",
                buttonLabel: "同じ長さの辺にチョンチョン印！",
                doneLabel: "EA＝EF＝ED の3本が同じ長さ！（確認済）",
                note: "EAとEFが同じ長さだから、青い△EAFは「底角がどちらも " + eaf + "° の二等辺三角形」になるね！"
              },
              kicker: "ステップ 2 / 4 ｜ 上の二等辺三角形EAFから ∠AEF",
              prompt: "「同じ長さの辺にチョンチョン印！」を押してみよう。△EAF（EA＝EF）の底角がどちらも " + eaf + "° だから、頂角 ∠AEF は何度？",
              subGuide: "手元の紙で「180 − " + eaf + " × 2」を計算しよう。",
              answer: aef,
              unit: "°",
              wrongHint: "三角形の3つの角の合計180°から、" + eaf + "°を2つ分（" + (2 * eaf) + "°）引こう。",
              logText: "② △EAFの頂角 ∠AEF ＝ 180 − " + eaf + "×2 ＝ " + aef + "°"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 残りの角 ∠FED を出す",
              prompt: "正五角形の1つの角（108°）から、いま求めた ∠AEF（" + aef + "°）を引くと、下の角 ∠FED は何度？",
              subGuide: "手元の紙で「108 − " + aef + "」を計算しよう。",
              answer: fed,
              unit: "°",
              wrongHint: "108 − " + aef + " を計算しよう。",
              logText: "③ 残りの角 ∠FED ＝ 108 − " + aef + " ＝ " + fed + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：下の二等辺三角形EFDから角ア！",
              prompt: "オレンジの△EFDも「EF＝ED」の二等辺三角形！頂角が " + fed + "° のとき、底角の角ア（∠EFD）は何度？",
              subGuide: "手元の紙で「(180 − " + fed + ") ÷ 2」を計算しよう。",
              answer: ans,
              unit: "°",
              wrongHint: "まず 180 − " + fed + " ＝ " + (180 - fed) + "° を出して、2で割ろう。",
              logText: "④ 角ア（∠EFD） ＝ (180 − " + fed + ") ÷ 2 ＝ " + ans + "°"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：正五角形の1つの角は108°。同じ長さの3本「EA＝EF＝ED」にチョンチョン印をつけよう。",
            "ヒント2（二等辺①）：△EAFはEA＝EFの二等辺三角形だから、∠AEF ＝ 180 − " + eaf + "×2 ＝ " + aef + "°。",
            "ヒント3（あらすじ）：∠FED ＝ 108 − " + aef + " ＝ " + fed + "°。△EFDも二等辺三角形だから (180 − " + fed + ") ÷ 2 で角アが出るよ！"
          ],
          summarySteps: [
            "正五角形の1つの角は 108°。EA＝EF＝ED の3本がすべて同じ長さ。",
            "二等辺三角形EAFより、∠AEF ＝ 180 − " + eaf + " × 2 ＝ " + aef + "°。",
            "∠FED ＝ 108 − " + aef + " ＝ " + fed + "°。",
            "二等辺三角形EFDより、角ア ＝ (180 − " + fed + ") ÷ 2 ＝ " + ans + "°。"
          ]
        };
      },
      renderSvg: renderPentF_Svg
    },

    {
      id: "stage_ch2_poly_eq",
      chapter: "ch2",
      num: 2,
      title: "正多角形と正三角形の合体",
      weaponTag: "Lab 7 ＋ Lab 8",
      briefing: {
        feature: "正多角形の辺と正三角形の辺がピッタリ重なっているため、すべての辺が同じ長さになります。すき間にできる二等辺三角形を見つけるのがカギです。",
        labIds: ["lab_polygon_angle", "lab_fold_angle"],
        roadmap: [
          "正多角形の1つの角と、正三角形の1つの角（60°）の引き算で、すき間の角∠BCFを出す",
          "同じ長さの辺（CB＝CF）に印をつけて、オレンジの二等辺三角形CBFの底角∠BFCを求める",
          "最後に「∠BFC ＋ 正三角形の60°」を足して角ア（∠BFD）を出す！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "n5", n: 5, intA: 108 },
          { key: "n9", n: 9, intA: 140 },
          { key: "n10", n: 10, intA: 144 },
          { key: "n12", n: 12, intA: 150 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const n = chosen.n, intA = chosen.intA;
        const diffA = intA - 60;
        const baseA = (180 - diffA) / 2;
        const ans = baseA + 60;
        return {
          stageId: "stage_ch2_poly_eq",
          paramKey: chosen.key,
          params: { n: n, intA: intA },
          problemText: "正" + n + "角形の内側に、辺CDを1辺とする正三角形CDFをかきました。頂点BとFを結ぶとき、角ア（∠BFD）の大きさを求めなさい。",
          soloPrompt: "角ア（∠BFD）の大きさは何度ですか？",
          finalAnswer: ans,
          unit: "°",
          steps: [
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ 正" + n + "角形の1つの角",
              prompt: "まず正" + n + "角形の1つの角（∠BCD）は何度？",
              subGuide: "外角「360° ÷ " + n + "」を出して、180°から引くと速く計算できるよ。",
              answer: intA,
              unit: "°",
              wrongHint: "外角は 360 ÷ " + n + " ＝ " + (360 / n) + "°。だから1つの内角は 180 − " + (360 / n) + " だよ。",
              logText: "① 正" + n + "角形の1つの角（∠BCD） ＝ " + intA + "°"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ すき間の角 ∠BCF を引き算で出す",
              prompt: "∠BCD（" + intA + "°）から、正三角形CDFの角（60°）を引くと、オレンジの三角形の角 ∠BCF は何度？",
              subGuide: "手元の紙で「" + intA + " − 60」を計算しよう。",
              answer: diffA,
              unit: "°",
              wrongHint: intA + " − 60 を計算しよう。",
              logText: "② すき間の角 ∠BCF ＝ " + intA + " − 60 ＝ " + diffA + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 3,
              experiment: {
                key: "showMarks",
                buttonLabel: "同じ長さの辺にチョンチョン印！",
                doneLabel: "CB＝CD＝CF の二等辺三角形が出現！（確認済）",
                note: "CBとCFはどちらも1辺の長さと同じだから、オレンジの△CBFは「頂角 " + diffA + "° の二等辺三角形」だね！"
              },
              kicker: "ステップ 3 / 4 ｜ 二等辺三角形CBFから ∠BFC を出す",
              prompt: "「同じ長さの辺にチョンチョン印！」で確認しよう。頂角が " + diffA + "° の二等辺三角形CBFの底角 ∠BFC は何度？",
              subGuide: "手元の紙で「(180 − " + diffA + ") ÷ 2」を計算しよう。",
              answer: baseA,
              unit: "°",
              wrongHint: "(180 − " + diffA + ") ÷ 2 ＝ " + (180 - diffA) + " ÷ 2 を計算しよう。",
              logText: "③ 二等辺三角形CBFの底角 ∠BFC ＝ (180 − " + diffA + ") ÷ 2 ＝ " + baseA + "°"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：角ア（∠BFD）を足し算で出す！",
              prompt: "角ア（∠BFD）は「∠BFC（" + baseA + "°） ＋ 正三角形の∠CFD（60°）」！合計で何度？",
              subGuide: "手元の紙で「" + baseA + " ＋ 60」を計算しよう。",
              answer: ans,
              unit: "°",
              wrongHint: baseA + " ＋ 60 をたしてみよう。",
              logText: "④ 角ア（∠BFD） ＝ " + baseA + " ＋ 60 ＝ " + ans + "°"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：正" + n + "角形の1つの角は " + intA + "°、正三角形の1つの角は 60°。辺の長さが同じ「CB＝CF」に印をつけよう。",
            "ヒント2（二等辺）：∠BCF ＝ " + intA + " − 60 ＝ " + diffA + "°。△CBFは二等辺三角形だから、∠BFC ＝ (180 − " + diffA + ") ÷ 2 ＝ " + baseA + "°。",
            "ヒント3（あらすじ）：角ア（∠BFD）は、∠BFC（" + baseA + "°）と正三角形の60°をたせば求まるよ！"
          ],
          summarySteps: [
            "正" + n + "角形の1つの角は " + intA + "°、正三角形の1つの角は 60°。",
            "∠BCF ＝ " + intA + " − 60 ＝ " + diffA + "°。",
            "CB＝CF の二等辺三角形より、∠BFC ＝ (180 − " + diffA + ") ÷ 2 ＝ " + baseA + "°。",
            "角ア（∠BFD） ＝ " + baseA + " ＋ 60 ＝ " + ans + "°。"
          ]
        };
      },
      renderSvg: renderPolyEqTriSvg
    },

    {
      id: "stage_ch2_parallel",
      chapter: "ch2",
      num: 3,
      title: "正多角形と平行線（くの字とZ角リレー）",
      weaponTag: "Lab 7 ＋ Lab 8",
      briefing: {
        feature: "平行な2本の直線ア・イのあいだに、正多角形の1つの頂点Eが「くの字」に突き出ています。頂点Eを通る平行な補助線を1本引けば、Z角で一気に角度が運べます。",
        labIds: ["lab_polygon_angle", "lab_fold_angle"],
        roadmap: [
          "まず上の直線ア（一直線180°）から、右側の角を出す",
          "正多角形の1つの角（頂点Eの全体の角）を確認する",
          "頂点Eを通る「平行な補助線」を引いて、Z角のリレーで下の角 x を求める！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "5_115", n: 5, intA: 108, leftA: 115 },
          { key: "6_112", n: 6, intA: 120, leftA: 112 },
          { key: "5_122", n: 5, intA: 108, leftA: 122 },
          { key: "6_125", n: 6, intA: 120, leftA: 125 },
          { key: "8_110", n: 8, intA: 135, leftA: 110 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const n = chosen.n, intA = chosen.intA, leftA = chosen.leftA;
        const rightA = 180 - leftA;
        const ans = intA - rightA;
        return {
          stageId: "stage_ch2_parallel",
          paramKey: chosen.key,
          params: { n: n, intA: intA, leftA: leftA },
          problemText: "平行な2本の直線ア・イのあいだに、正" + n + "角形が図のように置かれています。上の角が " + leftA + "° のとき、角 x の大きさを求めなさい。",
          soloPrompt: "角 x の大きさは何度ですか？",
          finalAnswer: ans,
          unit: "°",
          steps: [
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 1,
              kicker: "ステップ 1 / 4 ｜ 一直線 180° から右側の角を出す",
              prompt: "上の直線アはまっすぐな一直線（180°）だよ。左が " + leftA + "° だから、となりの右側の角（？°）は何度？",
              subGuide: "手元の紙で「180 − " + leftA + "」を計算しよう。",
              answer: rightA,
              unit: "°",
              wrongHint: "180 − " + leftA + " を計算しよう。",
              logText: "① 上の右側の角 ＝ 180 − " + leftA + " ＝ " + rightA + "°"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 正" + n + "角形の1つの角（頂点E）",
              prompt: "くの字に折れ曲がっている頂点Eの角度（正" + n + "角形の1つの角）は何度？",
              subGuide: "外角「360 ÷ " + n + "」を180°から引いて確認しよう。",
              answer: intA,
              unit: "°",
              wrongHint: "360 ÷ " + n + " ＝ " + (360 / n) + "° だから、1つの内角は 180 − " + (360 / n) + " だよ。",
              logText: "② 正" + n + "角形の1つの角（頂点E全体） ＝ " + intA + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 3,
              experiment: {
                key: "showParallel",
                buttonLabel: "頂点Eを通る平行な補助線を引く！",
                doneLabel: "Z角で上側＝" + rightA + "° が運ばれた！（確認済）",
                note: "平行な赤い補助線を引くと、Z角で上の " + rightA + "° がそのまま頂点Eの上側に移るね！残りが下側だよ。"
              },
              kicker: "ステップ 3 / 4 ｜ 平行線でZ角を運び、下側の角を出す",
              prompt: "「頂点Eを通る平行な補助線を引く！」を押してみよう。頂点E全体（" + intA + "°）のうち上側が " + rightA + "° だから、下側の角（？°）は何度？",
              subGuide: "手元の紙で「" + intA + " − " + rightA + "」を計算しよう。",
              answer: ans,
              unit: "°",
              wrongHint: intA + " − " + rightA + " を計算しよう。",
              logText: "③ 頂点Eの下側の角 ＝ " + intA + " − " + rightA + " ＝ " + ans + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：もう一度Z角で x を出す！",
              prompt: "赤い補助線と下の直線イも平行！Z角のルールを使うと、角 x は頂点Eの下側の角と同じになるよ。角 x は何度？",
              subGuide: "Zの形の角は同じ大きさになるよ。",
              answer: ans,
              unit: "°",
              wrongHint: "赤い補助線の下側の角（" + ans + "°）と角 x はZ角でまったく同じ大きさだよ。",
              logText: "④ Z角より、角 x ＝ " + ans + "°"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 8「くの字とZ角」！まず一直線180°から右側の角（180−" + leftA + "＝" + rightA + "°）を出そう。",
            "ヒント2（補助線）：頂点Eを通る平行な補助線を引くと、Z角で上側が " + rightA + "°、下側が角 x と同じになるよ！",
            "ヒント3（あらすじ）：正" + n + "角形の1つの角は " + intA + "°。だから 角 x ＝ " + intA + " − " + rightA + " で求まるよ！"
          ],
          summarySteps: [
            "直線ア（180°）より、右側の角 ＝ 180 − " + leftA + " ＝ " + rightA + "°。",
            "正" + n + "角形の1つの角（頂点E） ＝ " + intA + "°。",
            "頂点Eを通る平行線を引くと、Z角より上側＝" + rightA + "°、下側＝角 x。",
            "よって 角 x ＝ " + intA + " − " + rightA + " ＝ " + ans + "°。"
          ]
        };
      },
      renderSvg: renderPolyParallelSvg
    },

    {
      id: "stage_ch2_iso_chain",
      chapter: "ch2",
      num: 4,
      title: "二等辺三角形の連鎖とスリッパ",
      weaponTag: "Lab 8（スリッパ）",
      briefing: {
        feature: "AB＝BC＝CD＝DE と同じ長さの辺がジグザグに並ぶ定番問題です。外角を出すときに「頂点Aを含む大きな三角形」でスリッパを使うのが最大のコツです（2倍ずつではありません！）。",
        labIds: ["lab_fold_angle"],
        roadmap: [
          "まず一番左の△ABC（AB＝BC）でスリッパを使い、次の角 ∠CBD（2倍）を出す",
          "ひっかけ注意！次の外角 ∠DCE は「大きな△ACD」のスリッパ（角A ＋ 角D）で3倍になることを確かめる",
          "同じルールで「大きな△ADE」のスリッパを使い、角 x（4倍）を求める！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 20 : pickDifferent([16, 18, 20, 21, 22], prevParam);
        const a2 = 2 * a;
        const a3 = 3 * a;
        const ans = 4 * a;
        return {
          stageId: "stage_ch2_iso_chain",
          paramKey: a,
          params: { a: a },
          problemText: "2本の直線のあいだに、AB＝BC＝CD＝DE となるように線を引きました。角Aが " + a + "° のとき、角 x の大きさを求めなさい。",
          soloPrompt: "角 x の大きさは何度ですか？",
          finalAnswer: ans,
          unit: "°",
          steps: [
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 1,
              kicker: "ステップ 1 / 3 ｜ 1つ目のスリッパ（△ABC）",
              prompt: "青い△ABCはAB＝BCの二等辺三角形だから、∠ACBも " + a + "°！スリッパの法則で、外角 ∠CBD は何度？",
              subGuide: "「" + a + "° ＋ " + a + "°」を計算しよう。",
              answer: a2,
              unit: "°",
              wrongHint: "△ABCの2つの内角（" + a + "°と" + a + "°）をたすと外角∠CBDになるよ。",
              logText: "① △ABCのスリッパより、∠CBD ＝ ∠CDB ＝ " + a + "＋" + a + " ＝ " + a2 + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 2,
              experiment: {
                key: "showSlipper",
                buttonLabel: "スリッパの三角形（△ACD）を光らせる！",
                doneLabel: "△ACDの外角 ＝ 角A(" + a + "°)＋角D(" + a2 + "°)！（確認済）",
                note: "超重要ひっかけポイント！∠DCEは△BCDではなく「大きな△ACD」の外角だから、" + a2 + "＋" + a2 + " ではなく「" + a + "＋" + a2 + "」になるよ！"
              },
              kicker: "ステップ 2 / 3 ｜ ひっかけ注意！2つ目のスリッパ（△ACD）",
              prompt: "「スリッパの三角形（△ACD）を光らせる！」を押して確認しよう。黄色の△ACDの外角 ∠DCE は何度？",
              subGuide: "角A（" + a + "°）と角D（" + a2 + "°）を足してみよう。",
              answer: a3,
              unit: "°",
              wrongHint: "2倍の " + (2 * a2) + "° はひっかけ！黄色の△ACDの内角「" + a + "° ＋ " + a2 + "°」をたそう。",
              logText: "② △ACDのスリッパより、∠DCE ＝ ∠DEC ＝ " + a + "＋" + a2 + " ＝ " + a3 + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：3つ目のスリッパ（△ADE）で角 x！",
              prompt: "最後も大きなオレンジの△ADEのスリッパ！角A（" + a + "°）と ∠AED（" + a3 + "°）をたして、外角 x を求めよう！",
              subGuide: "手元の紙で「" + a + " ＋ " + a3 + "」を計算しよう。",
              answer: ans,
              unit: "°",
              wrongHint: "大きな△ADEの2つの内角「" + a + "° ＋ " + a3 + "°」をたしてみよう。",
              logText: "③ △ADEのスリッパより、角 x ＝ " + a + "＋" + a3 + " ＝ " + ans + "°"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 8「スリッパの法則」！角A→2倍→3倍→4倍と、毎回「最初の角A」を足していくのがコツだよ。",
            "ヒント2（△ACDに注意）：∠CBD＝∠CDB＝" + a2 + "°。次の∠DCEは大きな△ACDの外角だから、" + a + "＋" + a2 + "＝" + a3 + "°（4倍ではないよ！）。",
            "ヒント3（あらすじ）：∠DEC＝" + a3 + "°。最後の角 x は大きな△ADEの外角だから、" + a + " ＋ " + a3 + " で求まるよ！"
          ],
          summarySteps: [
            "△ABC（AB＝BC）のスリッパより、∠CBD ＝ ∠CDB ＝ " + a + " ＋ " + a + " ＝ " + a2 + "°。",
            "大きな△ACDのスリッパより、∠DCE ＝ ∠DEC ＝ " + a + " ＋ " + a2 + " ＝ " + a3 + "°。",
            "大きな△ADEのスリッパより、角 x ＝ " + a + " ＋ " + a3 + " ＝ " + ans + "°。"
          ]
        };
      },
      renderSvg: renderIsoChainSvg
    },

    {
      id: "stage_ch2_semi_beam",
      chapter: "ch2",
      num: 5,
      title: "半円の中心ビームと平行線",
      weaponTag: "Lab 4 ＋ Lab 8",
      briefing: {
        feature: "半円のフチ（円周）の上に点Cと点Dがあり、辺CDが直径ABと平行になっています。中心Oから点C・Dへビームを引くと、半径がすべて同じ二等辺三角形が出現します。",
        labIds: ["lab_center_beam", "lab_fold_angle"],
        roadmap: [
          "まず中心Oからフチの点C・Dへ「中心ビーム」を引き、二等辺三角形OACを作る",
          "△OACでスリッパの法則を使い、右側の中心角 ∠COB を求める",
          "ABとCDが平行（左右対称）であることから左側の ∠AOD もわかり、180°から引いて角 x を出す！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 28 : pickDifferent([22, 25, 28, 32, 35], prevParam);
        const cob = 2 * a;
        const ans = 180 - 2 * cob;
        return {
          stageId: "stage_ch2_semi_beam",
          paramKey: a,
          params: { a: a },
          problemText: "中心O、直径ABの半円の円周上に、ABとCDが平行になるように2点C、Dをとりました。角CABが " + a + "° のとき、角 x（∠COD）の大きさを求めなさい。",
          soloPrompt: "角 x（∠COD）の大きさは何度ですか？",
          finalAnswer: ans,
          unit: "°",
          steps: [
            {
              type: "number",
              labId: "lab_center_beam",
              revealDuring: 1,
              experiment: {
                key: "showBeam",
                buttonLabel: "中心OからC・Dへ「中心ビーム」！",
                doneLabel: "OA＝OC＝OD がすべて同じ半径！（確認済）",
                note: "中心OからCへビームを引くと、OA＝OC（どちらも半径）の二等辺三角形OACができるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 中心ビームで ∠OCA を発見",
              prompt: "「中心OからC・Dへ中心ビーム！」を押してみよう。△OACはOA＝OCの二等辺三角形だから、∠OCA は何度？",
              subGuide: "二等辺三角形の2つの底角は同じ大きさだよ。",
              answer: a,
              unit: "°",
              wrongHint: "OA＝OC だから ∠OCA ＝ ∠OAC ＝ " + a + "° だよ。",
              logText: "① 中心ビームより OA＝OC → 二等辺三角形だから ∠OCA ＝ " + a + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ スリッパで ∠COB を求める",
              prompt: "青い△OACにスリッパの法則を使おう！2つの内角（" + a + "° と " + a + "°）をたすと、外角 ∠COB は何度？",
              subGuide: "手元の紙で「" + a + " ＋ " + a + "」を計算しよう。",
              answer: cob,
              unit: "°",
              wrongHint: "△OACの内角 " + a + "° と " + a + "° をたすと、となりの外角 ∠COB になるよ。",
              logText: "② △OACのスリッパより、∠COB ＝ " + a + "＋" + a + " ＝ " + cob + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：一直線 180° から角 x を出す！",
              prompt: "CDは直径ABと平行なので左右ピッタリ対称！左の ∠AOD も " + cob + "° だよ。直径AB（180°）から左右を引いて、角 x を求めよう！",
              subGuide: "手元の紙で「180 − " + cob + " × 2」を計算しよう。",
              answer: ans,
              unit: "°",
              wrongHint: "一直線180°から、" + cob + "° を2つ分（" + (2 * cob) + "°）引き算しよう。",
              logText: "③ 角 x（∠COD） ＝ 180 − " + cob + "×2 ＝ " + ans + "°"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 4「円の中心ビーム」と Lab 8「スリッパ」！まず中心OからCとDへ線を引こう。",
            "ヒント2（中心ビーム）：OA＝OC（半径）だから ∠OCA＝" + a + "°。スリッパより ∠COB＝" + cob + "°。",
            "ヒント3（あらすじ）：AB//CD で左右対称だから ∠AOD も " + cob + "°（またはZ角で∠OCD＝∠ODC＝" + cob + "°）。180 − " + cob + "×2 で角 x が出るよ！"
          ],
          summarySteps: [
            "中心OからC・Dへ中心ビームを引くと、OA＝OC＝OD（すべて半径）。",
            "二等辺三角形OACより ∠OCA ＝ " + a + "°。スリッパより ∠COB ＝ " + a + " ＋ " + a + " ＝ " + cob + "°。",
            "AB // CD で左右対称なので ∠AOD ＝ " + cob + "°。よって 角 x ＝ 180 − " + cob + " × 2 ＝ " + ans + "°。"
          ]
        };
      },
      renderSvg: renderSemiBeamSvg
    },

    {
      id: "stage_ch2_sq_fold21",
      chapter: "ch2",
      num: 6,
      title: "正方形の折り返しと「2：1 → 30°・60°」",
      weaponTag: "Lab 3 ＋ Lab 8",
      briefing: {
        feature: "角度の数字が1つも書いていない正方形の折り返し問題ですが、点Aが「ちょうど真ん中の線」に乗ることで、斜辺と底辺が「2：1」の特別な直角三角形が出現します。",
        labIds: ["lab_deg30", "lab_fold_angle"],
        roadmap: [
          "折り返した辺BPが正方形の1辺（2）、底辺BNがその半分（1）であることを確かめる",
          "2：1の直角三角形△BNPを「鏡写し」して正三角形を作り、∠PBN＝60°を自力で発見する",
          "残りの30°を折り目で半分（15°）にし、直角三角形から求める角 x を計算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "AEB", target: "AEB", targetLabel: "∠AEB", ans: 75, finalDesc: "直角三角形ABE（90°と15°）の残りの角", finalCalc: "90 − 15" },
          { key: "BED", target: "BED", targetLabel: "∠BED", ans: 105, finalDesc: "一直線AD（180°）から ∠AEB（75°）を引いた角", finalCalc: "180 − 75" },
          { key: "PED", target: "PED", targetLabel: "∠PED", ans: 30, finalDesc: "一直線AD（180°）から 折り返しで同じ2つの角（75°×2）を引いた角", finalCalc: "180 − 75 × 2" },
          { key: "ABE", target: "ABE", targetLabel: "∠ABE", ans: 15, finalDesc: "残りの角 ∠ABP（30°）を折り目で半分にした角", finalCalc: "30 ÷ 2" }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];

        return {
          stageId: "stage_ch2_sq_fold21",
          paramKey: chosen.key,
          params: { target: chosen.target },
          problemText: "正方形ABCDの紙を、頂点Aが正方形の「真ん中の線」の上の点Pに重なるように、線BEを折り目にして折り返しました。角 x（" + chosen.targetLabel + "）の大きさを求めなさい。",
          soloPrompt: "角 x（" + chosen.targetLabel + "）の大きさは何度ですか？",
          finalAnswer: chosen.ans,
          unit: "°",
          steps: [
            {
              type: "number",
              labId: "lab_deg30",
              revealDuring: 1,
              experiment: {
                key: "mirror21",
                buttonLabel: "右半分をくっつけて正三角形を作る！",
                doneLabel: "3辺すべて同じ長さの正三角形△BPCが出現！（確認済）",
                note: "BPは正方形の1辺（2）、BNはその半分（1）！右半分とくっつけると「BP＝PC＝BC」の正三角形になるから、∠PBC は 60° だよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 2：1の直角三角形から 60° を発見！",
              prompt: "まず「右半分をくっつけて正三角形を作る！」を押して確かめよう。正三角形△BPCの1つの角にあたる ∠PBC は何度？",
              subGuide: "正三角形の1つの角の大きさを入力しよう。",
              answer: 60,
              unit: "°",
              wrongHint: "正三角形の3つの角はすべて同じ 60° だよ。",
              logText: "① 2：1の直角三角形を鏡写し → 正三角形△BPCより ∠PBC ＝ 60°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 折り返しの法則で ∠ABE を出す",
              prompt: "正方形の角B（90°）から 60° を引くと、残りの ∠ABP は 30°。折り目BEで2つの同じ角に分かれるから、∠ABE は何度？",
              subGuide: "「(90 − 60) ÷ 2」を計算しよう。",
              answer: 15,
              unit: "°",
              wrongHint: "残りの 30° が折り目でぴったり半分になるから、30 ÷ 2 ＝ 15° だよ。",
              logText: "② 折り返しより、∠ABE ＝ ∠PBE ＝ (90 − 60) ÷ 2 ＝ 15°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：角 x（" + chosen.targetLabel + "）を求めよう！",
              prompt: "角 x（" + chosen.targetLabel + "）は、" + chosen.finalDesc + " だよ！何度になる？",
              subGuide: "手元の紙で「" + chosen.finalCalc + "」を計算しよう。",
              answer: chosen.ans,
              unit: "°",
              wrongHint: "直角三角形ABEで ∠A＝90°、∠ABE＝15° だから ∠AEB＝∠PEB＝75° になるよ。" + chosen.finalCalc + " を計算しよう。",
              logText: "③ 角 x（" + chosen.targetLabel + "） ＝ " + chosen.finalCalc + " ＝ " + chosen.ans + "°"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 3「2：1 → 30°・60°の逆発見」と Lab 8「折り返し」！辺BPは正方形の1辺、BNはその半分だよ。",
            "ヒント2（正三角形）：△BNPを右に鏡写しすると正三角形△BPCが出現！だから ∠PBC＝60° → 残り30°を半分にして ∠ABE＝15°。",
            "ヒント3（あらすじ）：直角三角形ABEより ∠AEB＝∠PEB＝75°。ここから " + chosen.targetLabel + "（" + chosen.finalCalc + "）を計算しよう！"
          ],
          summarySteps: [
            "折り返した辺BP＝正方形の1辺、BN＝その半分。右半分とくっつけると正三角形△BPCができ、∠PBC＝60°。",
            "残りの ∠ABP ＝ 90 − 60 ＝ 30°。折り目で半分になり ∠ABE ＝ ∠PBE ＝ 15°。",
            "直角三角形ABEより ∠AEB ＝ ∠PEB ＝ 90 − 15 ＝ 75°。",
            "よって 角 x（" + chosen.targetLabel + "） ＝ " + chosen.finalCalc + " ＝ " + chosen.ans + "°。"
          ]
        };
      },
      renderSvg: renderSqFold21Svg
    },

    {
      id: "stage_ch2_setsquares",
      chapter: "ch2",
      num: 7,
      title: "1組の三角定規の重なり（スリッパ2連発）",
      weaponTag: "Lab 8（スリッパ）",
      briefing: {
        feature: "1組の三角定規（30°・60°・90° と 45°・45°・90°）が重なっています。隠れている45°と30°を書き込み、スリッパの法則を2回つなげるだけで一気に解けます。",
        labIds: ["lab_fold_angle"],
        roadmap: [
          "まず2つの三角定規の角（角D＝45°、角A＝30°）をハッキリ確認する",
          "下の小さい三角形△DSKで「1回目のスリッパ」を使い、途中の外角 ∠BST を出す",
          "左の三角形△ASTで「2回目のスリッパ（逆引き）」を使い、角 x を求める！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const g = mode === "navi" ? 38 : pickDifferent([32, 38, 42, 46, 50], prevParam);
        const a = g + 45;
        const ans = a - 30;
        return {
          stageId: "stage_ch2_setsquares",
          paramKey: g,
          params: { g: g },
          problemText: "1組の三角定規（30°・60°・90° と 45°・45°・90°）を図のように重ねました。重なった部分の角が " + g + "° のとき、角 x の大きさを求めなさい。",
          soloPrompt: "角 x の大きさは何度ですか？",
          finalAnswer: ans,
          unit: "°",
          steps: [
            {
              type: "choice",
              labId: "lab_fold_angle",
              revealDuring: 1,
              kicker: "ステップ 1 / 3 ｜ 三角定規の角度を確認しよう",
              prompt: "下のとがった角Dは直角二等辺三角形（45°・45°・90°）の角、左の角Aは細長い三角定規（30°・60°・90°）の一番細い角だよ。角Dと角Aの組み合わせは？",
              subGuide: "1組の三角定規の角度はいつでも暗記しておこう。",
              choices: [
                { label: "角D ＝ 45°、角A ＝ 30°", ok: true },
                { label: "角D ＝ 30°、角A ＝ 45°", ok: false },
                { label: "角D ＝ 60°、角A ＝ 30°", ok: false }
              ],
              wrongHint: "直角二等辺三角形の鋭角は45°、もう1枚の細い角は30°だよ。",
              logText: "① 三角定規の角：角D ＝ 45°、角A ＝ 30°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 2,
              experiment: {
                key: "showSlipper",
                buttonLabel: "スリッパ①（△DSK）を光らせる！",
                doneLabel: "△DSKの外角 ∠BST ＝ 45° ＋ " + g + "°！（確認済）",
                note: "対頂角で ∠DKS ＝ " + g + "°！黄色の△DSKにスリッパの法則を使うと、外角 ∠BST は「45° ＋ " + g + "°」になるよ！"
              },
              kicker: "ステップ 2 / 3 ｜ 1回目のスリッパ（△DSK）",
              prompt: "「スリッパ①（△DSK）を光らせる！」を押してみよう。黄色の△DSKの2つの角（45°と対頂角 " + g + "°）をたすと、外角 ∠BST は何度？",
              subGuide: "手元の紙で「45 ＋ " + g + "」を計算しよう。",
              answer: a,
              unit: "°",
              wrongHint: "対頂角で ∠DKS ＝ " + g + "° だから、45 ＋ " + g + " を計算しよう。",
              logText: "② △DSKのスリッパより、外角 ∠BST ＝ 45 ＋ " + g + " ＝ " + a + "°"
            },
            {
              type: "number",
              labId: "lab_fold_angle",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：2回目のスリッパ（△AST）で角 x！",
              prompt: "青い△ASTに注目！スリッパの法則より「角A（30°） ＋ 角 x ＝ 外角 ∠BST（" + a + "°）」になるよ。角 x は何度？",
              subGuide: "手元の紙で「" + a + " − 30」を計算しよう。",
              answer: ans,
              unit: "°",
              wrongHint: "30 ＋ x ＝ " + a + " だから、" + a + " − 30 を計算しよう。",
              logText: "③ △ASTのスリッパより、角 x ＝ " + a + " − 30 ＝ " + ans + "°"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：三角定規の角「角D＝45°」「角A＝30°」を書き込み、Lab 8「スリッパの法則」を2回つなげよう！",
            "ヒント2（1回目）：対頂角より ∠DKS＝" + g + "°。△DSKのスリッパで、外角 ∠BST ＝ 45 ＋ " + g + " ＝ " + a + "°。",
            "ヒント3（あらすじ）：青い△ASTのスリッパより「30° ＋ 角 x ＝ " + a + "°」。だから " + a + " − 30 で角 x が出るよ！"
          ],
          summarySteps: [
            "三角定規の角より、角D ＝ 45°、角A ＝ 30°。",
            "対頂角で ∠DKS ＝ " + g + "°。△DSKのスリッパより、外角 ∠BST ＝ 45 ＋ " + g + " ＝ " + a + "°。",
            "△ASTのスリッパより、角 x ＝ " + a + " − 30 ＝ " + ans + "°。"
          ]
        };
      },
      renderSvg: renderSetSquaresSvg
    },

    {
      id: "stage_ch2_hex120",
      chapter: "ch2",
      num: 8,
      title: "角がすべて120°の六角形（外へ伸ばして正三角形）",
      weaponTag: "Lab 7（外に伸ばす）",
      briefing: {
        feature: "6つの角がすべて120°の六角形は、外側の角が60°になります。3つの辺を外へ伸ばすと、角に小さい正三角形が3つでき、全体が1つの「大きな正三角形」に変身します。",
        labIds: ["lab_polygon_angle"],
        roadmap: [
          "辺を外へ伸ばし、角に3つの正三角形と「大きな正三角形PQR」が出現することを確かめる",
          "すべての長さがそろっている下の辺QRから、大きな正三角形の1辺の長さを求める",
          "大きな正三角形は3辺ぜんぶ同じ長さ！左の辺からFA、右の辺からEFを順番に引き算する！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "3_5_4_6", s: [3, 5, 4, 6, 2, 7] },
          { key: "4_3_5_4", s: [4, 3, 5, 4, 3, 5] },
          { key: "2_6_3_5", s: [2, 6, 3, 5, 3, 6] },
          { key: "5_4_3_6", s: [5, 4, 3, 6, 3, 4] },
          { key: "3_4_6_5", s: [3, 4, 6, 5, 2, 8] }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const s = chosen.s;
        const s1 = s[0], s2 = s[1], s3 = s[2], s4 = s[3], s5 = s[4], s6 = s[5];
        const L = s2 + s3 + s4;

        return {
          stageId: "stage_ch2_hex120",
          paramKey: chosen.key,
          params: { s: s },
          problemText: "6つの角がすべて120°の六角形ABCDEFがあります。AB＝" + s1 + "cm、BC＝" + s2 + "cm、CD＝" + s3 + "cm、DE＝" + s4 + "cm のとき、辺EFの長さを求めなさい。",
          soloPrompt: "辺EFの長さは何 cm ですか？",
          finalAnswer: s5,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_polygon_angle",
              revealDuring: 1,
              experiment: {
                key: "showExtend",
                buttonLabel: "辺を外へ伸ばして正三角形を作る！",
                doneLabel: "大きな正三角形PQRが出現！（確認済）",
                note: "外側の角はすべて 180°−120°＝60°！だから角にできた3つのオレンジの三角形も、全体の△PQRもすべて正三角形になるよ！"
              },
              kicker: "ステップ 1 / 4 ｜ 120°の辺を外へ伸ばそう",
              prompt: "「辺を外へ伸ばして正三角形を作る！」を押してみよう。外側の角がすべて 60° になるから、角にできた3つの三角形と全体の△PQRはどんな形？",
              subGuide: "3つの角がすべて60°の三角形を何と呼ぶか選ぼう。",
              choices: [
                { label: "正三角形（3辺すべて同じ長さ）", ok: true },
                { label: "直角二等辺三角形", ok: false },
                { label: "長方形", ok: false }
              ],
              wrongHint: "3つの角がすべて60°なので、すべて「正三角形」だよ。",
              logText: "① 辺を外へ伸ばすと、角の3つも全体の△PQRもすべて正三角形！"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 2,
              kicker: "ステップ 2 / 4 ｜ 大きな正三角形の1辺（下の辺QR）",
              prompt: "赤く光った下の辺QRを見てみよう！左の正三角形の辺（" + s2 + "cm）、CD（" + s3 + "cm）、右の正三角形の辺（" + s4 + "cm）を合わせると、大きな正三角形の1辺は何 cm？",
              subGuide: "手元の紙で「" + s2 + " ＋ " + s3 + " ＋ " + s4 + "」を計算しよう。",
              answer: L,
              unit: "cm",
              wrongHint: s2 + " ＋ " + s3 + " ＋ " + s4 + " をたしてみよう。",
              logText: "② 大きな正三角形の1辺（QR） ＝ " + s2 + "＋" + s3 + "＋" + s4 + " ＝ " + L + " cm"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 3,
              kicker: "ステップ 3 / 4 ｜ 左の辺PQから FA（PA）の長さを出す",
              prompt: "大きな正三角形は3辺ぜんぶ " + L + " cm！赤く光った左の辺PQから、AB（" + s1 + "cm）とQB（" + s2 + "cm）を引くと、上の正三角形の1辺PA（＝FA）は何 cm？",
              subGuide: "手元の紙で「" + L + " − " + s1 + " − " + s2 + "」を計算しよう。",
              answer: s6,
              unit: "cm",
              wrongHint: L + " − (" + s1 + " ＋ " + s2 + ") を計算しよう。",
              logText: "③ 上の正三角形の1辺（FA＝PF） ＝ " + L + " − " + s1 + " − " + s2 + " ＝ " + s6 + " cm"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 4,
              kicker: "ステップ 4 / 4 ｜ ゴール：右の辺PRから 辺EF を出す！",
              prompt: "最後！赤く光った右の辺PR（" + L + " cm）から、上のPF（" + s6 + "cm）と下のRE（" + s4 + "cm）を引くと、辺EFの長さは何 cm？",
              subGuide: "手元の紙で「" + L + " − " + s6 + " − " + s4 + "」を計算しよう。",
              answer: s5,
              unit: "cm",
              wrongHint: L + " − (" + s6 + " ＋ " + s4 + ") を計算しよう。",
              logText: "④ 辺EF ＝ " + L + " − " + s6 + " − " + s4 + " ＝ " + s5 + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 7「120°を外へ伸ばす」！3つの辺を外へ伸ばすと、全体が大きな正三角形PQRになるよ。",
            "ヒント2（1辺の長さ）：下の辺QR ＝ " + s2 + "＋" + s3 + "＋" + s4 + " ＝ " + L + " cm。3辺すべて " + L + " cm だよ！",
            "ヒント3（あらすじ）：左の辺から FA ＝ " + L + "−" + s1 + "−" + s2 + " ＝ " + s6 + " cm。右の辺から EF ＝ " + L + "−" + s6 + "−" + s4 + " で求まるよ！"
          ],
          summarySteps: [
            "辺を外へ伸ばすと外角がすべて60°になり、角に3つの正三角形と全体の大きな正三角形PQRができる。",
            "下の辺QR ＝ " + s2 + " ＋ " + s3 + " ＋ " + s4 + " ＝ " + L + " cm（大きな正三角形の1辺）。",
            "左の辺PQより、FA（＝PF） ＝ " + L + " − " + s1 + " − " + s2 + " ＝ " + s6 + " cm。",
            "右の辺PRより、辺EF ＝ " + L + " − " + s6 + " − " + s4 + " ＝ " + s5 + " cm。"
          ]
        };
      },
      renderSvg: renderHex120LenSvg
    }
  ];

  if (global.ZukeiAreaData && Array.isArray(global.ZukeiAreaData.STAGES)) {
    CH2_STAGES.forEach(function (st) {
      global.ZukeiAreaData.STAGES.push(st);
    });
  }
})(window);
