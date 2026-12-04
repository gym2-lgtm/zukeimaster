/* ==========================================================================
   data/ch5_rolling.js
   図解マスター：第5章 図形の転がり・点の移動（全6ステージ）
   - Stage 1（問28）：正三角形の直線上1回転（120°×2＝240°）
   - Stage 2（問29）：長方形の直線上転がり（対角線＋たて＋よこ の90°まとめ）
   - Stage 3（問30）：おうぎ形の直線上転がり（90°弧→直進→90°弧）
   - Stage 4（問31）：正方形の外側を1周転がる円（中心Oの軌跡）
   - Stage 5（問32）：正三角形の外側を1周転がる円（120°×3＝円1個分）
   - Stage 6（問33）：正方形の「内側」を1周転がる円（角のひっかけ：1辺−直径）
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
     Stage 1：正三角形の直線上1回転（120°×2＝240°）
     ---------------------------------------------------------------------- */
  function renderRollTriSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showPath = Boolean(exp.rollTri) || rev >= 2;
    const a = params.a;

    const L = 76;
    const h = (L * Math.sqrt(3)) / 2; /* 65.8 */
    const y0 = 166;
    const bx = 34, cx = bx + L, dx = cx + L, ex = dx + L, fx = ex + L;
    const ax0 = bx + L / 2, ay0 = y0 - h;
    const axEnd = ex + L / 2, ayEnd = y0 - h;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="正三角形の直線上1回転">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 地面の直線 */
    svg += '<line x1="16" y1="' + y0 + '" x2="344" y2="' + y0 + '" stroke="#0f2942" stroke-width="2.2" />';

    /* 最初の正三角形（左端・青） */
    svg += '<polygon points="' + ax0.toFixed(1) + "," + ay0.toFixed(1) + " " + bx + "," + y0 + " " + cx + "," + y0 + '" fill="#dbeafe" fill-opacity="0.72" stroke="#1976d2" stroke-width="2" />';

    /* 途中の正三角形（点線） */
    svg += '<polygon points="' + (cx + L / 2).toFixed(1) + "," + ay0.toFixed(1) + " " + cx + "," + y0 + " " + dx + "," + y0 + '" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3" />';
    svg += '<polygon points="' + (dx + L / 2).toFixed(1) + "," + ay0.toFixed(1) + " " + dx + "," + y0 + " " + ex + "," + y0 + '" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3" />';
    /* 1回転後の正三角形（右端・薄青） */
    svg += '<polygon points="' + axEnd.toFixed(1) + "," + ayEnd.toFixed(1) + " " + ex + "," + y0 + " " + fx + "," + y0 + '" fill="#dbeafe" fill-opacity="0.4" stroke="#1976d2" stroke-width="1.8" stroke-dasharray="4 2" />';

    if (showPath) {
      /* 1回目の弧（支点C、半径L、120°）：A0 → D(A1) */
      svg += '<path d="M ' + ax0.toFixed(1) + " " + ay0.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + dx + " " + y0 + '" fill="none" stroke="#dc2626" stroke-width="3.6" />';
      /* 3回目の弧（支点E、半径L、120°）：D(A1) → AEnd */
      svg += '<path d="M ' + dx + " " + y0 + " A " + L + " " + L + " 0 0 1 " + axEnd.toFixed(1) + " " + ayEnd.toFixed(1) + '" fill="none" stroke="#ea580c" stroke-width="3.6" />';

      /* コンパスの針（支点C と 支点E） */
      svg += '<circle cx="' + cx + '" cy="' + y0 + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
      svg += '<circle cx="' + ex + '" cy="' + y0 + '" r="5" fill="#ea580c" stroke="#ffffff" stroke-width="1.5" />';
      svg += '<text x="' + cx + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">針①(120°)</text>';
      svg += '<text x="' + dx + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#64748b">A静止</text>';
      svg += '<text x="' + ex + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#ea580c">針②(120°)</text>';
      svg += '<text x="180" y="24" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">120° ＋ 120° ＝ 240°（円周の 3分の2！）</text>';
    } else {
      svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">1辺 ' + a + " cm の正三角形が直線上を1回転 →</text>";
    }

    svg += '<circle cx="' + ax0.toFixed(1) + '" cy="' + ay0.toFixed(1) + '" r="4.5" fill="#1976d2" />';
    svg += '<text x="' + ax0.toFixed(1) + '" y="' + (ay0 - 9).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8">A</text>';
    svg += '<text x="' + (bx - 4) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">B</text>';
    svg += '<text x="' + axEnd.toFixed(1) + '" y="' + (ayEnd - 9).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">A\'</text>';
    svg += '<text x="180" y="210" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">1辺 ＝ ' + a + " cm</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 2：長方形の直線上転がり（対角線＋たて＋よこ の90°×3）
     ---------------------------------------------------------------------- */
  function renderRollRectSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showPath = Boolean(exp.rollRect) || rev >= 2;
    const hVal = params.h, wVal = params.w, dVal = params.d;

    /* スケール調整して1回転（幅 w + h + w + h）が360pxに収まるように */
    const scale = 276 / (2 * (wVal + hVal));
    const W = wVal * scale;
    const H = hVal * scale;
    const D = dVal * scale;
    const y0 = 172;
    const x0 = 38;

    /* 初期：A(x0, y0-H), B(x0, y0), C(x0+W, y0), D(x0+W, y0-H) */
    const A0 = [x0, y0 - H];
    const C1 = [x0 + W, y0];            /* 1回目の支点C */
    const A1 = [x0 + W + H, y0 - W];    /* 1回目終了後のA（半径D, 90°） */
    const D2 = [x0 + W + H, y0];        /* 2回目の支点D */
    const A2 = [x0 + W + H + W, y0];    /* 2回目終了後のA（半径W, 90°）→ 地面に着地！ */
    const B3 = [x0 + W + H + W, y0];    /* 3回目はA自身が支点なのでAは静止！ */
    const B4 = [x0 + 2 * W + H, y0];    /* 4回目の支点B */
    const A4 = [x0 + 2 * W + H, y0 - H];/* 4回目終了後のA（半径H, 90°）→ 元の高さに戻る！ */

    /* 検算：A0からC1までの距離 = hypot(W, H) = D。A1からC1 = hypot(H, W) = D。
       A1からD2 = W。A2からD2 = W。A2は地面に降りる。
       3回目（支点A2）：長方形がA2を支点に立ち上がる → Aは動かない！
       4回目（支点B4 = x0 + 2W + H）：いや、3回目終了時、長方形は幅Wが地面ではなく高さHが地面(A2〜B4)！
       そう！x0+W+H(D2) から x0+W+H+W(A2) までは幅Wが地面。3回目でA2を支点に倒すと、A2から左→右へ高さH分が地面になり、次の支点B4は x0+W+H+W+H！
       よって4回目のAの半径は H、着地点A4 = (x0+W+H+W+H, y0-H)！ 完璧！！ */
    const xB4 = x0 + 2 * W + 2 * H;
    const A4_ok = [xB4, y0 - H];

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="長方形の直線上転がり">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<line x1="16" y1="' + y0 + '" x2="344" y2="' + y0 + '" stroke="#0f2942" stroke-width="2.2" />';

    /* 初期長方形 */
    svg += '<rect x="' + x0 + '" y="' + (y0 - H).toFixed(1) + '" width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.72" stroke="#1976d2" stroke-width="2" />';
    /* 途中長方形（点線） */
    svg += '<rect x="' + (x0 + W).toFixed(1) + '" y="' + (y0 - W).toFixed(1) + '" width="' + H.toFixed(1) + '" height="' + W.toFixed(1) + '" fill="none" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3" />';
    svg += '<rect x="' + (x0 + W + H).toFixed(1) + '" y="' + (y0 - H).toFixed(1) + '" width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" fill="none" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3" />';
    svg += '<rect x="' + (x0 + 2 * W + H).toFixed(1) + '" y="' + (y0 - W).toFixed(1) + '" width="' + H.toFixed(1) + '" height="' + W.toFixed(1) + '" fill="none" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3" />';

    if (showPath) {
      /* 1回目（赤：半径D、90°） */
      svg += '<line x1="' + A0[0] + '" y1="' + A0[1].toFixed(1) + '" x2="' + C1[0].toFixed(1) + '" y2="' + C1[1] + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2" />';
      svg += '<path d="M ' + A0[0] + " " + A0[1].toFixed(1) + " A " + D.toFixed(1) + " " + D.toFixed(1) + " 0 0 1 " + A1[0].toFixed(1) + " " + A1[1].toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3.4" />';
      /* 2回目（オレンジ：半径W、90°） */
      svg += '<path d="M ' + A1[0].toFixed(1) + " " + A1[1].toFixed(1) + " A " + W.toFixed(1) + " " + W.toFixed(1) + " 0 0 1 " + A2[0].toFixed(1) + " " + A2[1] + '" fill="none" stroke="#ea580c" stroke-width="3.4" />';
      /* 4回目（青：半径H、90°） ※3回目はA2が支点で静止！ */
      svg += '<path d="M ' + A2[0].toFixed(1) + " " + A2[1] + " A " + H.toFixed(1) + " " + H.toFixed(1) + " 0 0 1 " + A4_ok[0].toFixed(1) + " " + A4_ok[1].toFixed(1) + '" fill="none" stroke="#1976d2" stroke-width="3.4" />';

      svg += '<circle cx="' + C1[0].toFixed(1) + '" cy="' + y0 + '" r="4.5" fill="#dc2626" />';
      svg += '<circle cx="' + D2[0].toFixed(1) + '" cy="' + y0 + '" r="4.5" fill="#ea580c" />';
      svg += '<circle cx="' + xB4.toFixed(1) + '" cy="' + y0 + '" r="4.5" fill="#1976d2" />';

      svg += '<text x="' + (C1[0] + 6).toFixed(1) + '" y="46" font-size="11.5" font-weight="bold" fill="#dc2626">①半径 ' + dVal + "cm</text>";
      svg += '<text x="' + (A2[0] - 8).toFixed(1) + '" y="' + (y0 - W - 10).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#ea580c">②半径 ' + wVal + "cm</text>";
      svg += '<text x="' + (xB4 - 16).toFixed(1) + '" y="' + (y0 - H - 12).toFixed(1) + '" font-size="11.5" font-weight="bold" fill="#1976d2">③半径 ' + hVal + "cm</text>";
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">すべて 90°（÷4）！半径は 対角線・よこ・たて の3本</text>';
    } else {
      svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">たて ' + hVal + "cm・よこ " + wVal + "cm・対角線 " + dVal + "cm の長方形</text>";
    }

    svg += '<circle cx="' + A0[0] + '" cy="' + A0[1].toFixed(1) + '" r="4.5" fill="#1976d2" />';
    svg += '<text x="' + (A0[0] - 12) + '" y="' + (A0[1] + 4).toFixed(1) + '" font-size="13" font-weight="bold" fill="#1d4ed8">A</text>';
    svg += '<text x="180" y="206" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">1回転すると、頂点Aは 90° の弧を 3 回えがく</text>';
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 3：おうぎ形の直線上転がり（90°弧→平行直進→90°弧）
     ---------------------------------------------------------------------- */
  function renderRollSectorSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showPath = Boolean(exp.rollSector) || rev >= 2;
    const r = params.r;

    const R = 56;
    const arcLenPx = (R * Math.PI) / 2; /* 88.0 */
    const y0 = 170;
    const x1 = 80;                /* 最初の支点A（左） */
    const x2 = x1 + arcLenPx;     /* 直進終了の支点B（右）= 168 */
    const O0 = [x1 - R, y0];      /* 最初：中心Oが地面の左端にある */
    const O1 = [x1, y0 - R];      /* 1回目（90°回転）後：中心Oが真上へ */
    const O2 = [x2, y0 - R];      /* 2回目（弧が転がる直進）後：中心Oが右へ平行移動 */
    const O3 = [x2 + R, y0];      /* 3回目（90°回転）後：中心Oが地面に着地 */

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="おうぎ形の直線上転がり">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
    svg += '<line x1="12" y1="' + y0 + '" x2="348" y2="' + y0 + '" stroke="#0f2942" stroke-width="2.2" />';

    /* 初期おうぎ形（左：O0=(24,170), A=(80,170), B=(24,114)） */
    svg += '<path d="M ' + O0[0] + " " + y0 + " L " + x1 + " " + y0 + " A " + R + " " + R + " 0 0 0 " + O0[0] + " " + (y0 - R) + ' Z" fill="#dbeafe" fill-opacity="0.72" stroke="#1976d2" stroke-width="2" />';
    /* 中間おうぎ形（立ち上がった瞬間：点線） */
    svg += '<path d="M ' + O1[0] + " " + O1[1] + " L " + x1 + " " + y0 + " A " + R + " " + R + " 0 0 0 " + (x1 + R) + " " + O1[1] + ' Z" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3" />';
    /* 終了おうぎ形（右端：点線） */
    svg += '<path d="M ' + O3[0].toFixed(1) + " " + y0 + " L " + x2.toFixed(1) + " " + y0 + " A " + R + " " + R + " 0 0 1 " + O3[0].toFixed(1) + " " + (y0 - R) + ' Z" fill="#dbeafe" fill-opacity="0.35" stroke="#1976d2" stroke-width="1.6" stroke-dasharray="4 2" />';

    if (showPath) {
      /* ①左90°弧（赤） */
      svg += '<path d="M ' + O0[0] + " " + y0 + " A " + R + " " + R + " 0 0 1 " + O1[0] + " " + O1[1] + '" fill="none" stroke="#dc2626" stroke-width="3.6" />';
      /* ②真ん中の平行直進（青：長さ＝弧ABと同じ！） */
      svg += '<line x1="' + O1[0] + '" y1="' + O1[1] + '" x2="' + O2[0].toFixed(1) + '" y2="' + O2[1] + '" stroke="#1976d2" stroke-width="3.8" />';
      /* ③右90°弧（赤） */
      svg += '<path d="M ' + O2[0].toFixed(1) + " " + O2[1] + " A " + R + " " + R + " 0 0 1 " + O3[0].toFixed(1) + " " + y0 + '" fill="none" stroke="#dc2626" stroke-width="3.6" />';

      svg += '<circle cx="' + x1 + '" cy="' + y0 + '" r="4.5" fill="#dc2626" />';
      svg += '<circle cx="' + x2.toFixed(1) + '" cy="' + y0 + '" r="4.5" fill="#dc2626" />';
      svg += '<text x="' + (x1 - 36) + '" y="' + (y0 - R - 8) + '" font-size="11.5" font-weight="bold" fill="#dc2626">①90°弧</text>';
      svg += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="' + (y0 - R - 10) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">②直進(＝90°弧)</text>';
      svg += '<text x="' + (x2 + 24).toFixed(1) + '" y="' + (y0 - R - 8) + '" font-size="11.5" font-weight="bold" fill="#dc2626">③90°弧</text>';
      svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">①②③すべて同じ「半径 ' + r + 'cm・90°弧」が 3 本分！</text>';
    } else {
      svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">半径 ' + r + " cm・中心角90°のおうぎ形が直線上を1回転</text>";
    }

    svg += '<circle cx="' + O0[0] + '" cy="' + y0 + '" r="4.5" fill="#1976d2" />';
    svg += '<text x="' + O0[0] + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">O</text>';
    svg += '<text x="' + O3[0].toFixed(1) + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">O\'</text>';
    svg += '<text x="180" y="210" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">半径 ＝ ' + r + " cm</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 4：正方形の外側を1周転がる円（中心Oの軌跡）
     ---------------------------------------------------------------------- */
  function renderRollSqOutSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const sorted = Boolean(exp.sortSqOut) || rev >= 2;
    const a = params.a, rVal = params.r;

    const cx = 108, cy = 114, L = 86, R = 28;
    const x1 = cx - L / 2, y1 = cy - L / 2, x2 = cx + L / 2, y2 = cy + L / 2;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="正方形の外側を転がる円">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 内側の正方形 */
    svg += '<rect x="' + x1 + '" y="' + y1 + '" width="' + L + '" height="' + L + '" fill="#e2e8f0" stroke="#0f2942" stroke-width="2" />';
    svg += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">1辺 ' + a + "cm</text>";

    /* 転がる円の見本（左上） */
    svg += '<circle cx="' + (x1 + 22) + '" cy="' + (y1 - R) + '" r="' + R + '" fill="#dbeafe" fill-opacity="0.5" stroke="#1976d2" stroke-width="1.5" />';

    const sCol = sorted ? "#1976d2" : "#0f2942";
    const cCol = sorted ? "#dc2626" : "#0f2942";

    /* 青：直線4本（長さa×4） */
    svg += '<line x1="' + x1 + '" y1="' + (y1 - R) + '" x2="' + x2 + '" y2="' + (y1 - R) + '" stroke="' + sCol + '" stroke-width="3.4" />';
    svg += '<line x1="' + (x2 + R) + '" y1="' + y1 + '" x2="' + (x2 + R) + '" y2="' + y2 + '" stroke="' + sCol + '" stroke-width="3.4" />';
    svg += '<line x1="' + x2 + '" y1="' + (y2 + R) + '" x2="' + x1 + '" y2="' + (y2 + R) + '" stroke="' + sCol + '" stroke-width="3.4" />';
    svg += '<line x1="' + (x1 - R) + '" y1="' + y2 + '" x2="' + (x1 - R) + '" y2="' + y1 + '" stroke="' + sCol + '" stroke-width="3.4" />';

    /* 赤：4つの角の90°弧（半径r） */
    svg += '<path d="M ' + (x1 - R) + " " + y1 + " A " + R + " " + R + " 0 0 1 " + x1 + " " + (y1 - R) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + x2 + " " + (y1 - R) + " A " + R + " " + R + " 0 0 1 " + (x2 + R) + " " + y1 + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + (x2 + R) + " " + y2 + " A " + R + " " + R + " 0 0 1 " + x2 + " " + (y2 + R) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + x1 + " " + (y2 + R) + " A " + R + " " + R + " 0 0 1 " + (x1 - R) + " " + y2 + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';

    svg += '<text x="' + cx + '" y="210" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">転がる円の半径 ＝ ' + rVal + " cm</text>";

    /* 右側ボックス */
    svg += '<rect x="204" y="26" width="144" height="170" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (sorted) {
      svg += '<text x="276" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青（直線）' + a + "cm × 4本</text>";
      svg += '<circle cx="276" cy="108" r="28" fill="#fef2f2" stroke="#dc2626" stroke-width="3.2" />';
      svg += '<line x1="276" y1="80" x2="276" y2="136" stroke="#f87171" stroke-width="1.2" stroke-dasharray="3 2" />';
      svg += '<line x1="248" y1="108" x2="304" y2="108" stroke="#f87171" stroke-width="1.2" stroke-dasharray="3 2" />';
      svg += '<text x="276" y="158" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">赤4つ ＝ 半径' + rVal + "cmの円1個</text>";
      svg += '<text x="276" y="178" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">（90°×4 ＝ 360°）</text>';
    } else {
      svg += '<text x="276" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">中心Oの軌跡を</text>';
      svg += '<text x="276" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青（直線）と赤（角）に</text>';
      svg += '<text x="276" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">仕分けしよう！</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 5：正三角形の外側を1周転がる円（120°×3＝円1個分）
     ---------------------------------------------------------------------- */
  function renderRollTriOutSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const sorted = Boolean(exp.sortTriOut) || rev >= 2;
    const a = params.a, rVal = params.r;

    const L = 98, R = 28;
    const h = (L * Math.sqrt(3)) / 2; /* 84.9 */
    const cx = 108, yBot = 156;
    const V1 = { x: cx, y: yBot - h };
    const V2 = { x: cx - L / 2, y: yBot };
    const V3 = { x: cx + L / 2, y: yBot };
    const deg = Math.PI / 180;
    function ptOn(v, angDeg) {
      return { x: v.x + R * Math.cos(angDeg * deg), y: v.y + R * Math.sin(angDeg * deg) };
    }
    const p1L = ptOn(V1, -150), p1R = ptOn(V1, -30);
    const p2L = ptOn(V2, -150), p2B = ptOn(V2, 90);
    const p3R = ptOn(V3, -30),  p3B = ptOn(V3, 90);

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="正三角形の外側を転がる円">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 内側の正三角形 */
    svg += '<polygon points="' + V1.x.toFixed(1) + "," + V1.y.toFixed(1) + " " + V2.x.toFixed(1) + "," + V2.y + " " + V3.x.toFixed(1) + "," + V3.y + '" fill="#e2e8f0" stroke="#0f2942" stroke-width="2" />';
    svg += '<text x="' + cx + '" y="' + (yBot - 22) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">1辺 ' + a + "cm</text>";

    const sCol = sorted ? "#1976d2" : "#0f2942";
    const cCol = sorted ? "#dc2626" : "#0f2942";

    /* 青：直線3本 */
    svg += '<line x1="' + p1L.x.toFixed(1) + '" y1="' + p1L.y.toFixed(1) + '" x2="' + p2L.x.toFixed(1) + '" y2="' + p2L.y.toFixed(1) + '" stroke="' + sCol + '" stroke-width="3.4" />';
    svg += '<line x1="' + p1R.x.toFixed(1) + '" y1="' + p1R.y.toFixed(1) + '" x2="' + p3R.x.toFixed(1) + '" y2="' + p3R.y.toFixed(1) + '" stroke="' + sCol + '" stroke-width="3.4" />';
    svg += '<line x1="' + p2B.x.toFixed(1) + '" y1="' + p2B.y.toFixed(1) + '" x2="' + p3B.x.toFixed(1) + '" y2="' + p3B.y.toFixed(1) + '" stroke="' + sCol + '" stroke-width="3.4" />';

    /* 赤：角の120°弧×3 */
    svg += '<path d="M ' + p1L.x.toFixed(1) + " " + p1L.y.toFixed(1) + " A " + R + " " + R + " 0 0 1 " + p1R.x.toFixed(1) + " " + p1R.y.toFixed(1) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + p3R.x.toFixed(1) + " " + p3R.y.toFixed(1) + " A " + R + " " + R + " 0 0 1 " + p3B.x.toFixed(1) + " " + p3B.y.toFixed(1) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';
    svg += '<path d="M ' + p2B.x.toFixed(1) + " " + p2B.y.toFixed(1) + " A " + R + " " + R + " 0 0 1 " + p2L.x.toFixed(1) + " " + p2L.y.toFixed(1) + '" fill="none" stroke="' + cCol + '" stroke-width="3.6" />';

    svg += '<text x="' + cx + '" y="210" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">転がる円の半径 ＝ ' + rVal + " cm</text>";

    /* 右側ボックス */
    svg += '<rect x="204" y="26" width="144" height="170" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (sorted) {
      svg += '<text x="276" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青（直線）' + a + "cm × 3本</text>";
      svg += '<circle cx="276" cy="108" r="28" fill="#fef2f2" stroke="#dc2626" stroke-width="3.2" />';
      for (let i = 0; i < 3; i++) {
        const ang = (-90 + i * 120) * deg;
        svg += '<line x1="276" y1="108" x2="' + (276 + 28 * Math.cos(ang)).toFixed(1) + '" y2="' + (108 + 28 * Math.sin(ang)).toFixed(1) + '" stroke="#f87171" stroke-width="1.2" stroke-dasharray="3 2" />';
      }
      svg += '<text x="276" y="158" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">赤3つ ＝ 半径' + rVal + "cmの円1個</text>";
      svg += '<text x="276" y="178" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">（120°×3 ＝ 360°）</text>';
    } else {
      svg += '<text x="276" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">正三角形でも</text>';
      svg += '<text x="276" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">角のカーブを集めると？</text>';
      svg += '<text x="276" y="132" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">仕分けして確かめよう！</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 6：正方形の「内側」を1周転がる円（角のひっかけ：1辺 − 直径）
     ---------------------------------------------------------------------- */
  function renderRollSqInSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showInner = Boolean(exp.rollSqIn) || rev >= 2;
    const a = params.a, rVal = params.r;
    const innerSide = a - 2 * rVal;

    const cx = 112, cy = 116, L = 148;
    const R = Math.max(18, Math.min(34, (L * rVal) / a));
    const x1 = cx - L / 2, y1 = cy - L / 2;
    const ix1 = x1 + R, iy1 = y1 + R, iL = L - 2 * R;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="正方形の内側を転がる円">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 外側の正方形枠 */
    svg += '<rect x="' + x1 + '" y="' + y1 + '" width="' + L + '" height="' + L + '" fill="#f8fafc" stroke="#0f2942" stroke-width="2.4" />';

    /* 左上・右上にぴったりくっついた円を表示（角まで行けないことを実感！） */
    svg += '<circle cx="' + ix1.toFixed(1) + '" cy="' + iy1.toFixed(1) + '" r="' + R.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.65" stroke="#1976d2" stroke-width="1.8" />';
    if (showInner) {
      svg += '<circle cx="' + (ix1 + iL).toFixed(1) + '" cy="' + iy1.toFixed(1) + '" r="' + R.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.45" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3 2" />';
      /* 中心Oが描く内側の正方形（赤太線：曲線ゼロ！） */
      svg += '<rect x="' + ix1.toFixed(1) + '" y="' + iy1.toFixed(1) + '" width="' + iL.toFixed(1) + '" height="' + iL.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3.2" />';
      /* 両端の半径r（壁までのスキマ）を青で示す */
      svg += '<line x1="' + x1 + '" y1="' + iy1.toFixed(1) + '" x2="' + ix1.toFixed(1) + '" y2="' + iy1.toFixed(1) + '" stroke="#1976d2" stroke-width="2.6" />';
      svg += '<line x1="' + (ix1 + iL).toFixed(1) + '" y1="' + iy1.toFixed(1) + '" x2="' + (x1 + L) + '" y2="' + iy1.toFixed(1) + '" stroke="#1976d2" stroke-width="2.6" />';
      svg += '<text x="' + (x1 + R / 2).toFixed(1) + '" y="' + (iy1 - 6).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">' + rVal + "</text>";
      svg += '<text x="' + (x1 + L - R / 2).toFixed(1) + '" y="' + (iy1 - 6).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">' + rVal + "</text>";
      svg += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">1辺 ' + innerSide + "cm</text>";
    }
    svg += '<circle cx="' + ix1.toFixed(1) + '" cy="' + iy1.toFixed(1) + '" r="3.8" fill="#dc2626" />';
    svg += '<text x="' + cx + '" y="' + (y1 + L + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">外枠の1辺 ' + a + "cm（円の半径 " + rVal + "cm）</text>";

    /* 右側ボックス */
    svg += '<rect x="206" y="26" width="142" height="170" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
    if (showInner) {
      svg += '<text x="277" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">曲線はゼロ！</text>';
      svg += '<text x="277" y="76" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">中心Oの軌跡は</text>';
      svg += '<text x="277" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">小さい正方形だけ！</text>';
      svg += '<line x1="218" y1="110" x2="336" y2="110" stroke="#e2e8f0" stroke-width="1.5" />';
      svg += '<text x="277" y="132" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">両端から半径を引く</text>';
      svg += '<text x="277" y="154" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">' + a + " − " + rVal + " − " + rVal + " ＝ " + innerSide + "cm</text>";
      svg += '<text x="277" y="178" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">3.14 は使わないよ！</text>';
    } else {
      svg += '<text x="277" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">内側を転がると…</text>';
      svg += '<text x="277" y="102" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">中心Oは角のすみまで</text>';
      svg += '<text x="277" y="122" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">行けないよ！</text>';
      svg += '<text x="277" y="156" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">軌跡を赤線で描こう！</text>';
    }
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     第5章 全6ステージ定義
     ---------------------------------------------------------------------- */
  const CH5_STAGES = [
    {
      id: "stage_ch5_roll_tri",
      chapter: "ch5",
      num: 1,
      title: "正三角形の直線上1回転（120°×2＝240°）",
      weaponTag: "Lab 10 ＋ Lab 9",
      briefing: {
        feature: "正三角形が直線の上をすべらずに1回転します。地面についた頂点が「コンパスの針」になり、頂点Aは2回だけ円弧を描いて動きます（自分が針になるときは静止します）。",
        labIds: ["lab_rolling", "lab_perimeter_sort"],
        roadmap: [
          "1回転のあいだに頂点Aが動く2回の「コンパスの針」「半径」「回る角度（120°）」を確かめる",
          "2回の回転を合体して「120°＋120°＝240°（円周の3分の2）」にまとめる",
          "「直径 × 2 ÷ 3 × 3.14」を1回だけ筆算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const a = mode === "navi" ? 3 : pickDifferent([3, 6, 9, 12, 15], prevParam);
        const prePi = (4 * a) / 3;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch5_roll_tri",
          paramKey: a,
          params: { a: a },
          problemText: "1辺の長さが " + a + " cm の正三角形ABCを、直線の上ですべらないように矢印の向きに1回転させました。頂点Aが動いたあとの線の長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "頂点Aが動いたあとの線の長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_rolling",
              revealDuring: 1,
              experiment: {
                key: "rollTri",
                buttonLabel: "コンパスの針とAの軌跡を表示する！",
                doneLabel: "120°が2回 ＝ 合計240°（円周の3分の2）！（確認済）",
                note: "1回目は点Cが針で120°、2回目はA自身が針なので動かず、3回目は点Eが針で120°！合計 240° 動くよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 1回転で頂点Aは合計何度回る？",
              prompt: "「コンパスの針とAの軌跡を表示する！」を押してみよう。120°の弧を2回えがくから、合計240°は円1周（360°）のどれくらい？",
              subGuide: "240 / 360 を約分して考えよう。",
              choices: [
                { label: "3分の1（120°）", ok: false },
                { label: "3分の2（240°）", ok: true },
                { label: "ちょうど1周（360°）", ok: false }
              ],
              wrongHint: "120°＋120°＝240°。120°が円1周の3分の1だから、240°は「3分の2」だよ。",
              logText: "① 頂点Aの軌跡 ＝ 半径 " + a + " cm・120°の弧×2 ＝ 240°（円周の3分の2）"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ ×3.14 の前の数を出そう",
              prompt: "半径 " + a + " cm（直径 " + (2 * a) + " cm）の円周の「3分の2」！まず ×3.14 の前（" + (2 * a) + " × 2 ÷ 3）はいくつ？",
              subGuide: "手元の紙で「直径 " + (2 * a) + " × 2 ÷ 3」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: (2 * a) + " ÷ 3 ＝ " + ((2 * a) / 3) + "。その2倍だから " + prePi + " だよ。",
              logText: "② 3.14の前 ＝ 直径 " + (2 * a) + " × 2 ÷ 3 ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、頂点Aが動いた線の長さを求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 動いた線の長さ ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 10「コンパスの針」！正三角形が1回転するとき、頂点Aは「120°回転 → 静止 → 120°回転」と動くよ。",
            "ヒント2（合体）：半径 " + a + " cm（直径 " + (2 * a) + " cm）の120°の弧が2回 ＝ 240°（円周の3分の2）！",
            "ヒント3（あらすじ）：直径 " + (2 * a) + " × 2 ÷ 3 × 3.14 ＝ " + prePi + " × 3.14 を計算しよう。"
          ],
          summarySteps: [
            "1回転のあいだ、頂点Aは半径 " + a + " cm・120°の弧を2回えがく（自分が支点のときは静止）。",
            "合計 120° × 2 ＝ 240°（円1周の3分の2）。",
            "動いた長さ ＝ 直径 " + (2 * a) + " × 2 ÷ 3 × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderRollTriSvg
    },

    {
      id: "stage_ch5_roll_rect",
      chapter: "ch5",
      num: 2,
      title: "長方形の直線上転がり（対角線＋たて＋よこ）",
      weaponTag: "Lab 10 ＋ Lab 9",
      briefing: {
        feature: "長方形が直線上を1回転するとき、頂点Aは「90°の弧を3回」えがきます。1回目の半径が「対角線」になることを見抜けば、あとは3つの半径をまとめて1回だけ×3.14で解けます。",
        labIds: ["lab_rolling", "lab_perimeter_sort"],
        roadmap: [
          "頂点Aがえがく3本の90°弧の半径が「対角線・よこ・たて」の3つであることを確かめる",
          "3本とも同じ中心角90°（÷4）なので、先に「3つの半径の合計」を出して1つにまとめる",
          "「半径合計 × 2 ÷ 4 × 3.14」を1回だけ筆算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "3_4_5",   h: 3, w: 4, d: 5 },
          { key: "6_8_10",  h: 6, w: 8, d: 10 },
          { key: "9_12_15", h: 9, w: 12, d: 15 },
          { key: "5_12_13", h: 5, w: 12, d: 13 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const h = chosen.h, w = chosen.w, d = chosen.d;
        const sumR = d + w + h;
        const prePi = sumR / 2;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch5_roll_rect",
          paramKey: chosen.key,
          params: { h: h, w: w, d: d },
          problemText: "たて " + h + " cm、よこ " + w + " cm、対角線の長さが " + d + " cm の長方形ABCDを、直線の上ですべらないように1回転させました。頂点Aが動いたあとの線の長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "頂点Aが動いたあとの線の長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_rolling",
              revealDuring: 1,
              experiment: {
                key: "rollRect",
                buttonLabel: "3回の回転と半径（対角線・よこ・たて）を見る！",
                doneLabel: "90°の弧が3本（半径 " + d + "cm・" + w + "cm・" + h + "cm）！（確認済）",
                note: "1回目は対角線(" + d + "cm)、2回目はよこ(" + w + "cm)、3回目はAが静止、4回目はたて(" + h + "cm)が半径になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 3本の半径を先に合計しよう！",
              prompt: "「3回の回転と半径を見る！」を押してみよう。3本とも90°（÷4）だから、先に3つの半径（" + d + " ＋ " + w + " ＋ " + h + "）を合計するといくつ？",
              subGuide: "「対角線 ＋ よこ ＋ たて」を足し算しよう。",
              answer: sumR,
              unit: "cm",
              wrongHint: d + " ＋ " + w + " ＋ " + h + " を足してみよう。",
              logText: "① すべて90°（÷4）！半径の合計 ＝ " + d + "＋" + w + "＋" + h + " ＝ " + sumR + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ ×3.14 の前（半径合計 × 2 ÷ 4）を出す",
              prompt: "90°の弧 ＝「半径 × 2 ÷ 4 × 3.14 ＝ 半径 ÷ 2 × 3.14」！半径の合計 " + sumR + " cm を2で割ると、×3.14 の前の数はいくつ？",
              subGuide: "「× 2 ÷ 4」は「÷ 2」と同じだから一瞬で出せるよ！",
              answer: prePi,
              unit: "",
              wrongHint: sumR + " ÷ 2 を計算しよう。",
              logText: "② 3.14の前 ＝ " + sumR + " × 2 ÷ 4 ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、頂点Aが動いた線の長さを求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 動いた線の長さ ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 10「コンパスの針」と Lab 9「3.14まとめワザ」！頂点Aはすべて90°（÷4）の弧を3回えがくよ。",
            "ヒント2（3つの半径）：半径は「対角線 " + d + "cm」「よこ " + w + "cm」「たて " + h + "cm」の3本！合計すると " + sumR + " cm！",
            "ヒント3（あらすじ）：まとめて「" + sumR + " × 2 ÷ 4 × 3.14 ＝ " + prePi + " × 3.14」を1回だけ筆算しよう！"
          ],
          summarySteps: [
            "1回転のあいだ、頂点Aは中心角90°（÷4）の弧を3回えがく（半径は対角線 " + d + "cm、よこ " + w + "cm、たて " + h + "cm）。",
            "半径の合計 ＝ " + d + " ＋ " + w + " ＋ " + h + " ＝ " + sumR + " cm。",
            "×3.14 でまとめると、" + sumR + " × 2 ÷ 4 × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderRollRectSvg
    },

    {
      id: "stage_ch5_roll_sector",
      chapter: "ch5",
      num: 3,
      title: "おうぎ形の直線上転がり（90°弧→直進→90°弧）",
      weaponTag: "Lab 10 ＋ Lab 9",
      briefing: {
        feature: "中心角90°のおうぎ形が直線上を転がるとき、中心Oは「①90°回転 → ②平行に直進 → ③90°回転」の3段階で動きます。②の直進の長さが「おうぎ形の弧の長さ」と同じになるのが最大のポイントです。",
        labIds: ["lab_rolling", "lab_perimeter_sort"],
        roadmap: [
          "中心Oの動きを「①左90°弧」「②真ん中の直進」「③右90°弧」の3区間に分けて見る",
          "②の直進の長さ＝地面を転がった「弧AB（90°弧）」と同じ！つまり①②③すべて同じ90°弧が3本分！",
          "「直径 × 3 ÷ 4 × 3.14」を1回だけ筆算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 4 : pickDifferent([4, 6, 8, 10, 12], prevParam);
        const prePi = (3 * r) / 2;
        const ans = Math.round(prePi * 3.14 * 100) / 100;

        return {
          stageId: "stage_ch5_roll_sector",
          paramKey: r,
          params: { r: r },
          problemText: "半径が " + r + " cm、中心角が90°のおうぎ形OABを、直線の上ですべらないように1回転させました。中心Oが動いたあとの線の長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "中心Oが動いたあとの線の長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_rolling",
              revealDuring: 1,
              experiment: {
                key: "rollSector",
                buttonLabel: "中心Oの3段階の動き（弧→直進→弧）を見る！",
                doneLabel: "同じ90°弧がぜんぶで3本分（270°分）！（確認済）",
                note: "①は半径" + r + "cmの90°弧、②の青い直進はおうぎ形の弧AB（90°弧）と同じ長さ、③も90°弧！ぜんぶで90°弧が3本分になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ ①②③を合わせると90°弧が何本分？",
              prompt: "「中心Oの3段階の動きを見る！」を押してみよう。①（90°弧）＋ ②（弧ABと同じ直進）＋ ③（90°弧）を合わせると、半径 " + r + " cm の90°弧が全部で何本分？",
              subGuide: "②の青い直線も「90°弧1本分」と同じ長さだよ。",
              choices: [
                { label: "2本分（180°分）", ok: false },
                { label: "3本分（270°分）", ok: true },
                { label: "4本分（360°分）", ok: false }
              ],
              wrongHint: "①で1本、②の直進で1本、③で1本 → 合わせてちょうど「3本分（270°分）」だよ。",
              logText: "① 中心Oの軌跡 ＝ 半径 " + r + " cm の90°弧が 3本分（円周の4分の3）！"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ ×3.14 の前の数を出そう",
              prompt: "半径 " + r + " cm（直径 " + (2 * r) + " cm）の円周の「4分の3」！まず ×3.14 の前（" + (2 * r) + " × 3 ÷ 4）はいくつ？",
              subGuide: "手元の紙で「直径 " + (2 * r) + " × 3 ÷ 4」を計算しよう。",
              answer: prePi,
              unit: "",
              wrongHint: (2 * r) + " × 3 ＝ " + (6 * r) + "。それを 4 で割ろう。",
              logText: "② 3.14の前 ＝ 直径 " + (2 * r) + " × 3 ÷ 4 ＝ " + prePi
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：最後に1回だけ ×3.14！",
              prompt: "手元の紙で「" + prePi + " × 3.14」を筆算して、中心Oが動いた線の長さを求めよう！",
              subGuide: "小数点の位置に気をつけて入力しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: prePi + " × 3.14 をもう一度紙で筆算してみよう。",
              logText: "③ 動いた線の長さ ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 10「コンパスの針」！中心Oは「①90°回転 → ②平行に直進 → ③90°回転」の3段階で動くよ。",
            "ヒント2（3本分）：②の直進の長さは、地面を転がった弧AB（90°弧）と同じ！だから①②③合わせて「半径 " + r + " cm の90°弧が3本分（円周の4分の3）」！",
            "ヒント3（あらすじ）：直径 " + (2 * r) + " × 3 ÷ 4 × 3.14 ＝ " + prePi + " × 3.14 を計算しよう。"
          ],
          summarySteps: [
            "中心Oは「①90°回転 → ②弧ABと同じ長さの直進 → ③90°回転」の3段階で動く。",
            "3つ合わせると、半径 " + r + " cm の90°弧がちょうど3本分（円周の4分の3）。",
            "動いた長さ ＝ 直径 " + (2 * r) + " × 3 ÷ 4 × 3.14 ＝ " + prePi + " × 3.14 ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderRollSectorSvg
    },

    {
      id: "stage_ch5_roll_sq_out",
      chapter: "ch5",
      num: 4,
      title: "正方形の外側を1周転がる円（中心Oの軌跡）",
      weaponTag: "Lab 10 ＋ Lab 9",
      briefing: {
        feature: "正方形の外側を円が1周転がるとき、中心Oは「辺の上ではまっすぐ直進」「角では頂点をコンパスの針にして90°回転」します。かんづめのひもかけとまったく同じ仕分けで解けます。",
        labIds: ["lab_rolling", "lab_perimeter_sort"],
        roadmap: [
          "中心Oの軌跡を「青（直線4本）」と「赤（4つの角の90°弧）」に仕分けする",
          "青の直線合計（1辺×4）と、赤の曲線合計（半径rの円ちょうど1個分＝直径×3.14）を別々に出す",
          "最後に青と赤を足し算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "10_2", a: 10, r: 2 },
          { key: "8_3",  a: 8,  r: 3 },
          { key: "12_4", a: 12, r: 4 },
          { key: "6_2",  a: 6,  r: 2 },
          { key: "10_5", a: 10, r: 5 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const a = chosen.a, r = chosen.r;
        const straight = a * 4;
        const d = 2 * r;
        const curve = Math.round(d * 3.14 * 100) / 100;
        const ans = Math.round((straight + curve) * 100) / 100;

        return {
          stageId: "stage_ch5_roll_sq_out",
          paramKey: chosen.key,
          params: { a: a, r: r },
          problemText: "1辺が " + a + " cm の正方形の外側を、半径 " + r + " cm の円が辺にそってすべらずに1周転がります。円の中心Oが動いたあとの線の長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "円の中心Oが動いたあとの線の長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "sortSqOut",
                buttonLabel: "中心Oの軌跡を青（直線）と赤（角）に仕分け！",
                doneLabel: "青（" + a + "cm×4本）＋ 赤（半径" + r + "cmの円1個分）！（確認済）",
                note: "正方形の4辺に沿ってまっすぐ動く青い直線が4本！4つの角の赤い90°弧は、集めるとちょうど半径 " + r + " cm の円1個分になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 青の「直線チーム」の合計を出す",
              prompt: "「中心Oの軌跡を青と赤に仕分け！」を押してみよう。1辺 " + a + " cm の青い直線が4本あるから、直線の合計は何 cm？",
              subGuide: "「" + a + " × 4」を計算しよう。",
              answer: straight,
              unit: "cm",
              wrongHint: a + " × 4 を計算しよう。",
              logText: "① 青（直線4本） ＝ " + a + " × 4 ＝ " + straight + " cm"
            },
            {
              type: "number",
              labId: "lab_rolling",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 赤の「4つの角（円1個分）」を出す",
              prompt: "4つの角の赤いカーブを集めると「半径 " + r + " cm（直径 " + d + " cm）の円ちょうど1個分」！曲線の合計（" + d + " × 3.14）は何 cm？",
              subGuide: "手元の紙で「直径 " + d + " × 3.14」を筆算しよう（半径と直径に注意！）。",
              answer: curve,
              unit: "cm",
              wrongHint: "半径が " + r + " cm だから、直径は " + d + " cm！ " + d + " × 3.14 を計算しよう。",
              logText: "② 赤（円1個分） ＝ 直径 " + d + " × 3.14 ＝ " + fmt(curve) + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：直線 ＋ 曲線を合計しよう！",
              prompt: "青の直線（" + straight + " cm）と赤の曲線（" + fmt(curve) + " cm）をたすと、中心Oが動いた長さは何 cm？",
              subGuide: "「" + straight + " ＋ " + fmt(curve) + "」を計算しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: straight + " ＋ " + fmt(curve) + " を計算しよう。",
              logText: "③ 動いた長さ ＝ " + straight + " ＋ " + fmt(curve) + " ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 10「角を回る円」と Lab 9「直線と曲線の仕分け」！青（直線4本）と赤（角4つ）に分けよう。",
            "ヒント2（仕分け）：青の直線 ＝ " + a + " × 4 ＝ " + straight + " cm。赤の角4つは合わせて半径 " + r + " cm（直径 " + d + " cm）の円ちょうど1個分！",
            "ヒント3（あらすじ）：" + straight + " ＋ " + d + " × 3.14 ＝ " + straight + " ＋ " + fmt(curve) + " を計算しよう。"
          ],
          summarySteps: [
            "青（直線）：正方形の4辺と同じ長さなので、" + a + " × 4 ＝ " + straight + " cm。",
            "赤（4つの角）：90°×4＝360°で半径 " + r + " cm（直径 " + d + " cm）の円1個分 ＝ " + d + " × 3.14 ＝ " + fmt(curve) + " cm。",
            "中心Oが動いた長さ ＝ " + straight + " ＋ " + fmt(curve) + " ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderRollSqOutSvg
    },

    {
      id: "stage_ch5_roll_tri_out",
      chapter: "ch5",
      num: 5,
      title: "正三角形の外側を1周転がる円（120°×3＝円1個分）",
      weaponTag: "Lab 10 ＋ Lab 7",
      briefing: {
        feature: "正三角形の外側を円が1周転がるとき、角を回る角度は120°（外角）になります。3つの角を合わせると120°×3＝360°になり、どんな多角形の外側でも角の曲線は必ず円1個分になります。",
        labIds: ["lab_rolling", "lab_polygon_angle"],
        roadmap: [
          "中心Oの軌跡を「青（直線3本）」と「赤（3つの角の120°弧）」に仕分けする",
          "青の直線合計（1辺×3）と、赤の曲線合計（120°×3＝円1個分＝直径×3.14）を出す",
          "最後に青と赤を足し算してゴール！"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "10_3", a: 10, r: 3 },
          { key: "8_2",  a: 8,  r: 2 },
          { key: "12_5", a: 12, r: 5 },
          { key: "6_4",  a: 6,  r: 4 },
          { key: "15_3", a: 15, r: 3 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const a = chosen.a, r = chosen.r;
        const straight = a * 3;
        const d = 2 * r;
        const curve = Math.round(d * 3.14 * 100) / 100;
        const ans = Math.round((straight + curve) * 100) / 100;

        return {
          stageId: "stage_ch5_roll_tri_out",
          paramKey: chosen.key,
          params: { a: a, r: r },
          problemText: "1辺が " + a + " cm の正三角形の外側を、半径 " + r + " cm の円が辺にそってすべらずに1周転がります。円の中心Oが動いたあとの線の長さを求めなさい。（円周率は 3.14 とします）",
          soloPrompt: "円の中心Oが動いたあとの線の長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 1,
              experiment: {
                key: "sortTriOut",
                buttonLabel: "青（直線3本）と赤（120°×3）に仕分け！",
                doneLabel: "青（" + a + "cm×3本）＋ 赤（半径" + r + "cmの円1個分）！（確認済）",
                note: "正三角形の外角は120°！角の赤いカーブ3つを集めると、やっぱり120°×3＝360°（円ちょうど1個分）になるよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 青の「直線チーム」の合計を出す",
              prompt: "「青（直線3本）と赤（120°×3）に仕分け！」を押してみよう。1辺 " + a + " cm の青い直線が3本あるから、直線の合計は何 cm？",
              subGuide: "「" + a + " × 3」を計算しよう。",
              answer: straight,
              unit: "cm",
              wrongHint: a + " × 3 を計算しよう。",
              logText: "① 青（直線3本） ＝ " + a + " × 3 ＝ " + straight + " cm"
            },
            {
              type: "number",
              labId: "lab_polygon_angle",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ 赤の「3つの角（円1個分）」を出す",
              prompt: "3つの角の赤いカーブを集めると「半径 " + r + " cm（直径 " + d + " cm）の円ちょうど1個分」！曲線の合計（" + d + " × 3.14）は何 cm？",
              subGuide: "手元の紙で「直径 " + d + " × 3.14」を筆算しよう。",
              answer: curve,
              unit: "cm",
              wrongHint: "半径が " + r + " cm だから、直径は " + d + " cm！ " + d + " × 3.14 を計算しよう。",
              logText: "② 赤（円1個分） ＝ 直径 " + d + " × 3.14 ＝ " + fmt(curve) + " cm"
            },
            {
              type: "number",
              labId: "lab_perimeter_sort",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：直線 ＋ 曲線を合計しよう！",
              prompt: "青の直線（" + straight + " cm）と赤の曲線（" + fmt(curve) + " cm）をたすと、中心Oが動いた長さは何 cm？",
              subGuide: "「" + straight + " ＋ " + fmt(curve) + "」を計算しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: straight + " ＋ " + fmt(curve) + " を計算しよう。",
              logText: "③ 動いた長さ ＝ " + straight + " ＋ " + fmt(curve) + " ＝ " + fmt(ans) + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：Lab 10「角を回る円」と Lab 7「外角の和＝360°」！どんな多角形でも角の曲線は合計で円1個分だよ。",
            "ヒント2（仕分け）：青の直線 ＝ " + a + " × 3 ＝ " + straight + " cm。赤の曲線 ＝ 直径 " + d + " × 3.14 ＝ " + fmt(curve) + " cm。",
            "ヒント3（あらすじ）：" + straight + " ＋ " + fmt(curve) + " を足し算して答えを出そう。"
          ],
          summarySteps: [
            "青（直線）：正三角形の3辺と同じ長さなので、" + a + " × 3 ＝ " + straight + " cm。",
            "赤（3つの角）：120°×3＝360°で半径 " + r + " cm（直径 " + d + " cm）の円1個分 ＝ " + d + " × 3.14 ＝ " + fmt(curve) + " cm。",
            "中心Oが動いた長さ ＝ " + straight + " ＋ " + fmt(curve) + " ＝ " + fmt(ans) + " cm。"
          ]
        };
      },
      renderSvg: renderRollTriOutSvg
    },

    {
      id: "stage_ch5_roll_sq_in",
      chapter: "ch5",
      num: 6,
      title: "正方形の「内側」を1周転がる円（角のひっかけ！）",
      weaponTag: "Lab 10（内側転がり）",
      briefing: {
        feature: "正方形の「内側」を円が1周転がる超定番のひっかけ問題です。外側と違って、角では壁にぶつかってそのまま直角に曲がるため「曲線はゼロ」になり、中心Oは小さい正方形だけを描きます。",
        labIds: ["lab_rolling"],
        roadmap: [
          "円が角の壁にぶつかる様子を見て、中心Oの軌跡が「曲線なしの小さい正方形」になることを確かめる",
          "小さい正方形の1辺は、外枠の1辺から「両端の半径2つ分（＝直径）」を引いた長さ！",
          "「小さい1辺 × 4」を計算してゴール（3.14は使いません！）"
        ]
      },
      buildInstance: function (mode, prevParam) {
        const presets = [
          { key: "12_2", a: 12, r: 2 },
          { key: "10_2", a: 10, r: 2 },
          { key: "14_3", a: 14, r: 3 },
          { key: "16_2", a: 16, r: 2 },
          { key: "20_4", a: 20, r: 4 }
        ];
        const chosen = mode === "navi"
          ? presets[0]
          : presets.find(function (p) { return p.key === pickDifferent(presets.map(function (x) { return x.key; }), prevParam); }) || presets[0];
        const a = chosen.a, r = chosen.r;
        const innerSide = a - 2 * r;
        const ans = innerSide * 4;

        return {
          stageId: "stage_ch5_roll_sq_in",
          paramKey: chosen.key,
          params: { a: a, r: r },
          problemText: "1辺が " + a + " cm の正方形の内側を、半径 " + r + " cm の円が辺にそってすべらずに1周転がります。円の中心Oが動いたあとの線の長さを求めなさい。",
          soloPrompt: "円の中心Oが動いたあとの線の長さは何 cm ですか？",
          finalAnswer: ans,
          unit: "cm",
          steps: [
            {
              type: "choice",
              labId: "lab_rolling",
              revealDuring: 1,
              experiment: {
                key: "rollSqIn",
                buttonLabel: "中心Oが動く軌跡を赤線で描いてみる！",
                doneLabel: "曲線ゼロ！小さい正方形だけになった！（確認済）",
                note: "内側を転がると、角で壁にぶつかった瞬間に向きを変えるから、中心Oの軌跡にはカーブ（3.14）が一切出てこないよ！"
              },
              kicker: "ステップ 1 / 3 ｜ 内側を転がるときの中心Oの形",
              prompt: "「中心Oが動く軌跡を赤線で描いてみる！」を押して確認しよう。内側を1周転がったとき、中心Oが描く形はどれ？",
              subGuide: "赤い線の形をよく見て選ぼう。",
              choices: [
                { label: "角が丸い正方形（3.14を使う）", ok: false },
                { label: "小さい正方形だけ（3.14は使わない）", ok: true },
                { label: "円 1個分", ok: false }
              ],
              wrongHint: "角で壁に当たって直角に曲がるため、曲線はなく「小さい正方形だけ」になるよ。",
              logText: "① 内側転がりの中心Oの軌跡 ＝ 曲線ゼロの「小さい正方形」！"
            },
            {
              type: "number",
              labId: "lab_rolling",
              revealDuring: 2,
              kicker: "ステップ 2 / 3 ｜ ひっかけ注意！小さい正方形の1辺は？",
              prompt: "外枠の1辺（" + a + " cm）から、左右の壁までのスキマ（半径 " + r + " cm が2つ分）を引くと、赤い小さい正方形の1辺は何 cm？",
              subGuide: "「" + a + " − " + r + " − " + r + "」を計算しよう（片側だけ引かないように注意！）。",
              answer: innerSide,
              unit: "cm",
              wrongHint: "左の壁から " + r + " cm、右の壁からも " + r + " cm 引くので、" + a + " − " + (2 * r) + " ＝ " + innerSide + " cm だよ。",
              logText: "② 小さい正方形の1辺 ＝ " + a + " − " + r + "×2 ＝ " + innerSide + " cm"
            },
            {
              type: "number",
              labId: "lab_rolling",
              revealDuring: 3,
              kicker: "ステップ 3 / 3 ｜ ゴール：小さい正方形の1周を出そう！",
              prompt: "1辺 " + innerSide + " cm の赤い正方形を1周するから、中心Oが動いた長さ（" + innerSide + " × 4）は何 cm？",
              subGuide: "「" + innerSide + " × 4」を計算しよう。",
              answer: ans,
              unit: "cm",
              wrongHint: innerSide + " × 4 を計算しよう。",
              logText: "③ 動いた長さ ＝ " + innerSide + " × 4 ＝ " + ans + " cm"
            }
          ],
          soloHints: [
            "ヒント1（使う知識）：内側を転がるときは角で壁にぶつかって直角に曲がるよ！だから曲線（3.14）は一切出てこないんだ。",
            "ヒント2（両端を引く）：中心Oが動く小さい正方形の1辺は、外枠から「左右の半径2つ分」を引いた " + a + " − " + r + " − " + r + " ＝ " + innerSide + " cm！",
            "ヒント3（あらすじ）：小さい正方形の1周 ＝ " + innerSide + " × 4 を計算しよう！"
          ],
          summarySteps: [
            "正方形の内側を転がるとき、中心Oは角で直角に曲がるため「曲線なしの小さい正方形」を描く。",
            "小さい正方形の1辺 ＝ 外枠 " + a + " − 両端の半径(" + r + "×2) ＝ " + innerSide + " cm。",
            "中心Oが動いた長さ ＝ " + innerSide + " × 4 ＝ " + ans + " cm。"
          ]
        };
      },
      renderSvg: renderRollSqInSvg
    }
  ];

  if (global.ZukeiAreaData && Array.isArray(global.ZukeiAreaData.STAGES)) {
    CH5_STAGES.forEach(function (st) {
      global.ZukeiAreaData.STAGES.push(st);
    });
  }
})(window);
