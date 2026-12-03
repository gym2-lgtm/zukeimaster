/* ==========================================================================
   data/area_stages.js
   図解マスター：第1章 面積の分割・等積変形（v2）
   - 全4ステージ：作戦ブリーフィング（特徴・使う知識・あらすじ）
   - 質問と同時に図が光る revealDuring 設計
   - 根拠を子ども自身が確かめるミニ実験ギミック内蔵（三平方の定理不使用）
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
     Stage 1：正六角形の「18等分・ケーキカット」
     ---------------------------------------------------------------------- */
  function renderHex18Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showHeight = Boolean(exp.showHeight) || rev >= 3;

    const cx = 180;
    const cy = 136;
    const R = 104;
    const deg = Math.PI / 180;

    /* 頂点 A(上)〜F(右上) 反時計回り: -90, -150, -210, -270, -330, -30 */
    const angles = [-90, -150, -210, -270, -330, -30];
    const V = angles.map(function (a) {
      return { x: cx + R * Math.cos(a * deg), y: cy + R * Math.sin(a * deg) };
    });
    const labels = ["A", "B", "C", "D", "E", "F"];

    /* 内側の小さい正六角形の頂点（V[1](B)とV[5](F)と同じ y=84 上に P[0], P[5] が乗る） */
    const rIn = R / Math.sqrt(3);
    const inAngles = [-120, -180, -240, -300, 0, -60];
    const P = inAngles.map(function (a) {
      return { x: cx + rIn * Math.cos(a * deg), y: cy + rIn * Math.sin(a * deg) };
    });

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 272" role="img" aria-label="正六角形の星形分割図">';
    svg += '<rect x="1" y="1" width="358" height="270" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 外側の大六角形 */
    svg += '<polygon points="' + V.map(pt).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* かげ①：内側の正六角形 */
    svg += '<polygon points="' + P.map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="' + (rev === 2 ? "0.28" : "0.52") + '" stroke="#334155" stroke-width="1.2" />';

    /* かげ②：外側の細い三角形6個 */
    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      const isFocus = rev >= 2 && i === 0;
      const fillCol = isFocus ? "#fb923c" : "#94a3b8";
      const fillOp = isFocus ? "0.78" : (rev === 2 ? "0.25" : "0.52");
      svg +=
        '<polygon points="' + pt(V[i]) + " " + pt(V[next]) + " " + pt(P[i]) +
        '" fill="' + fillCol + '" fill-opacity="' + fillOp + '" stroke="#334155" stroke-width="1" />';
    }

    /* 六芒星の対角線（ACE と BDF） */
    svg += '<polygon points="' + [V[0], V[2], V[4]].map(pt).join(" ") + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';
    svg += '<polygon points="' + [V[1], V[3], V[5]].map(pt).join(" ") + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';

    /* rev >= 1：中心から内側正六角形へのケーキカット補助線（6等分） */
    if (rev >= 1) {
      for (let i = 0; i < 6; i++) {
        svg +=
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + P[i].x.toFixed(1) + '" y2="' + P[i].y.toFixed(1) +
          '" stroke="#1976d2" stroke-width="2" stroke-dasharray="4 3" />';
      }
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1976d2" />';
    }

    /* rev >= 2：黄色の白い正三角形とオレンジの細い三角形を最初から強調 */
    if (rev >= 2) {
      svg +=
        '<polygon points="' + pt(V[0]) + " " + pt(P[0]) + " " + pt(P[5]) +
        '" fill="#fde047" fill-opacity="0.78" stroke="#b45309" stroke-width="2" />';
      /* 外側のオレンジ三角形の枠を強調 */
      svg +=
        '<polygon points="' + pt(V[0]) + " " + pt(V[1]) + " " + pt(P[0]) +
        '" fill="none" stroke="#c2410c" stroke-width="2.2" />';
    }

    /* 実験ボタン押下（または Step 3以降）：同じ長さの底辺＋共通の高さの垂線を表示 */
    if (rev >= 2 && showHeight) {
      const yLine = P[0].y; /* 84.0 */
      /* 同じ長さの底辺 B-P[0] と P[0]-P[5] を赤線で強調＋チョンチョン印 */
      svg += '<line x1="' + V[1].x.toFixed(1) + '" y1="' + yLine.toFixed(1) + '" x2="' + P[5].x.toFixed(1) + '" y2="' + yLine.toFixed(1) + '" stroke="#dc2626" stroke-width="3.2" />';
      const mid1 = (V[1].x + P[0].x) / 2;
      const mid2 = (P[0].x + P[5].x) / 2;
      svg += '<line x1="' + mid1.toFixed(1) + '" y1="' + (yLine - 6).toFixed(1) + '" x2="' + mid1.toFixed(1) + '" y2="' + (yLine + 6).toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" />';
      svg += '<line x1="' + mid2.toFixed(1) + '" y1="' + (yLine - 6).toFixed(1) + '" x2="' + mid2.toFixed(1) + '" y2="' + (yLine + 6).toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" />';

      /* 頂点Aから底辺の延長線へ青い高さの垂線 */
      svg += '<line x1="' + cx + '" y1="' + V[0].y.toFixed(1) + '" x2="' + cx + '" y2="' + yLine.toFixed(1) + '" stroke="#1976d2" stroke-width="2.6" stroke-dasharray="4 2" />';
      svg += '<rect x="' + (cx - 8) + '" y="' + (yLine - 8).toFixed(1) + '" width="8" height="8" fill="none" stroke="#1976d2" stroke-width="1.6" />';

      svg += '<text x="' + (cx + 28) + '" y="62" font-size="11" font-weight="bold" fill="#1d4ed8">共通の高さ</text>';
      svg += '<text x="' + mid1.toFixed(1) + '" y="' + (yLine + 16).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">底辺同じ</text>';
      svg += '<text x="' + mid2.toFixed(1) + '" y="' + (yLine + 16).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">底辺同じ</text>';
    }

    /* rev >= 4：1個分の面積ラベル */
    if (rev >= 4) {
      const unitArea = params.totalArea / 18;
      svg +=
        '<rect x="112" y="122" width="136" height="28" rx="6" fill="#ffffff" fill-opacity="0.95" stroke="#1976d2" stroke-width="1.8" />' +
        '<text x="180" y="140" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">1個 ＝ ' + fmt(unitArea) + " cm²</text>";
    }

    /* 頂点ラベル */
    for (let i = 0; i < 6; i++) {
      const lx = cx + (R + 15) * Math.cos(angles[i] * deg);
      const ly = cy + (R + 15) * Math.sin(angles[i] * deg) + 5;
      svg += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">' + labels[i] + "</text>";
    }

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">正六角形全体 ＝ ' + params.totalArea + " cm²</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 2：正八角形の「直径カット＆等積変形」
     ---------------------------------------------------------------------- */
  function renderOct8Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showHeight = Boolean(exp.showHeight) || rev >= 3;

    const cx = 180;
    const cy = 136;
    const R = 102;
    const deg = Math.PI / 180;

    const angles = [-90, -135, -180, -225, -270, -315, 0, -45];
    const labels = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const V = angles.map(function (a) {
      return { x: cx + R * Math.cos(a * deg), y: cy + R * Math.sin(a * deg) };
    });

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 272" role="img" aria-label="正八角形の面積図">';
    svg += '<rect x="1" y="1" width="358" height="270" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 正八角形全体 */
    svg += '<polygon points="' + V.map(pt).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* かげ：四角形ABCD */
    svg += '<polygon points="' + [V[0], V[1], V[2], V[3]].map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="0.58" stroke="#0f2942" stroke-width="2" />';

    /* rev >= 1：中心Oから8等分ケーキカット＋直径AE */
    if (rev >= 1) {
      for (let i = 0; i < 8; i++) {
        svg +=
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + V[i].x.toFixed(1) + '" y2="' + V[i].y.toFixed(1) +
          '" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />';
      }
      svg +=
        '<line x1="' + V[0].x.toFixed(1) + '" y1="' + V[0].y.toFixed(1) +
        '" x2="' + V[4].x.toFixed(1) + '" y2="' + V[4].y.toFixed(1) +
        '" stroke="#1976d2" stroke-width="3" />';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#1976d2" />';
      svg += '<text x="' + (cx + 12) + '" y="' + (cy + 5) + '" font-size="13" font-weight="bold" fill="#1976d2">O</text>';
    }

    /* rev >= 2：△OAD（黄）と△ODE（オレンジ）を最初から強調＋OA＝OEの赤印 */
    if (rev >= 2) {
      svg +=
        '<polygon points="' + pt({ x: cx, y: cy }) + " " + pt(V[0]) + " " + pt(V[3]) +
        '" fill="#fde047" fill-opacity="0.72" stroke="#b45309" stroke-width="2" />';
      svg +=
        '<polygon points="' + pt({ x: cx, y: cy }) + " " + pt(V[3]) + " " + pt(V[4]) +
        '" fill="#fb923c" fill-opacity="0.72" stroke="#c2410c" stroke-width="2" />';
      /* OA と OE の同じ長さ印（赤チョンチョン） */
      svg += '<line x1="' + cx + '" y1="' + V[0].y.toFixed(1) + '" x2="' + cx + '" y2="' + V[4].y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<line x1="173" y1="84" x2="187" y2="84" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<line x1="173" y1="188" x2="187" y2="188" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<text x="150" y="132" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">黄</text>';
      svg += '<text x="152" y="190" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">1切れ</text>';
    }

    /* 実験ボタン押下（または Step 3以降）：点Dから直径AEへ共通の高さの垂線を表示 */
    if (rev >= 2 && showHeight) {
      const dy = V[3].y; /* 208.1 */
      svg += '<line x1="' + V[3].x.toFixed(1) + '" y1="' + dy.toFixed(1) + '" x2="' + cx + '" y2="' + dy.toFixed(1) + '" stroke="#1976d2" stroke-width="2.6" stroke-dasharray="4 2" />';
      svg += '<rect x="' + (cx - 9) + '" y="' + (dy - 9).toFixed(1) + '" width="9" height="9" fill="none" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="' + ((V[3].x + cx) / 2).toFixed(1) + '" y="' + (dy + 15).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">共通の高さ</text>';
      svg += '<text x="200" y="88" font-size="11" font-weight="bold" fill="#dc2626">OA ＝ OE</text>';
      svg += '<text x="200" y="104" font-size="11" font-weight="bold" fill="#dc2626">→ 黄も1切れ！</text>';
    }

    /* rev >= 4：1切れ分の面積＆引き算整理ラベル */
    if (rev >= 4) {
      const slice = params.totalArea / 8;
      svg +=
        '<rect x="196" y="114" width="148" height="58" rx="8" fill="#eff6ff" stroke="#1976d2" stroke-width="1.6" />' +
        '<text x="270" y="134" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">1切れ ＝ ' + fmt(slice) + " cm²</text>" +
        '<text x="270" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">左4切れ − 白2切れ</text>';
    }

    /* 頂点ラベル */
    for (let i = 0; i < 8; i++) {
      const lx = cx + (R + 15) * Math.cos(angles[i] * deg);
      const ly = cy + (R + 15) * Math.sin(angles[i] * deg) + 5;
      svg += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">' + labels[i] + "</text>";
    }

    svg += '<text x="12" y="22" font-size="12" font-weight="bold" fill="#475569">正八角形全体 ＝ ' + params.totalArea + " cm²</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     Stage 3：正方形とおうぎ形の「パタンと引っ越し」＋「4枚合体で正方形」
     ---------------------------------------------------------------------- */
  function renderSqArcSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const moved = state ? Boolean(state.moved) : false;
    const exp = (state && state.expFlags) || {};

    /* Step 4の実験「同じ三角形を4枚合体させてみる」ON時：元の図 → 4枚合体正方形の2面図解 */
    if (rev === 4 && exp.combine4) {
      const a = params.side;
      let svg4 = '<svg class="geo-svg" viewBox="0 0 360 220" role="img" aria-label="直角二等辺三角形の4枚合体図">';
      svg4 += '<rect x="1" y="1" width="358" height="218" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

      /* 左：折り返し後の正方形ABCDと白い△AF'E（青強調） */
      const L1 = 120;
      const e1 = L1 / Math.SQRT2; /* 84.85 */
      const ox = 20, oy = 38;
      svg4 += '<rect x="' + ox + '" y="' + oy + '" width="' + L1 + '" height="' + L1 + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />';
      svg4 += '<polygon points="' + ox + "," + oy + " " + (ox + L1) + "," + oy + " " + (ox + L1) + "," + (oy + L1) + '" fill="#fed7aa" fill-opacity="0.7" stroke="#ea580c" stroke-width="1.5" />';
      svg4 += '<polygon points="' + ox + "," + oy + " " + (ox + e1).toFixed(1) + "," + oy + " " + (ox + e1).toFixed(1) + "," + (oy + e1).toFixed(1) + '" fill="#93c5fd" stroke="#1976d2" stroke-width="2.2" />';
      svg4 += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + e1).toFixed(1) + '" y2="' + (oy + e1).toFixed(1) + '" stroke="#dc2626" stroke-width="3" />';
      svg4 += '<text x="' + (ox + 34) + '" y="' + (oy + 52) + '" font-size="11" font-weight="bold" fill="#dc2626">AE=' + a + "cm</text>";
      svg4 += '<text x="' + (ox + L1 / 2) + '" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">白い △AF\'E（1枚）</text>';

      /* 中央矢印 */
      svg4 += '<path d="M 152 98 L 184 98" stroke="#ea580c" stroke-width="3" />';
      svg4 += '<polygon points="188,98 179,92 179,104" fill="#ea580c" />';
      svg4 += '<text x="170" y="86" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">4枚合体！</text>';

      /* 右：4枚合体してできた「1辺＝AE(a cm) の正方形」 */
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

    const L = 200;
    const e = L / Math.SQRT2; /* 141.421 */
    const eStr = e.toFixed(2);
    const foldTransform = moved ? "rotate(45) scale(1, -1) rotate(-45)" : "rotate(45) scale(1, 1) rotate(-45)";

    let svg = '<svg class="geo-svg" viewBox="-80 -35 360 270" role="img" aria-label="正方形とおうぎ形の等積変形">';
    svg += '<rect x="-79" y="-34" width="358" height="268" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 正方形 ABCD（A=(0,0), D=(200,0), C=(200,200), B=(0,200)） */
    svg += '<rect x="0" y="0" width="200" height="200" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

    /* rev === 2：右上半分 △ADC を薄く強調 */
    if (rev === 2) {
      svg += '<polygon points="0,0 200,0 200,200" fill="#dbeafe" fill-opacity="0.45" stroke="#1976d2" stroke-width="2.2" />';
    }

    /* rev >= 3：白い直角二等辺三角形 △AF'E を明確に枠づけ */
    if (rev >= 3) {
      svg += '<polygon points="0,0 ' + eStr + ',0 ' + eStr + "," + eStr + '" fill="#eff6ff" stroke="#1976d2" stroke-width="2.2" />';
      svg += '<rect x="' + (e - 10).toFixed(1) + '" y="0" width="10" height="10" fill="none" stroke="#1976d2" stroke-width="1.6" />';
      svg += '<text x="' + eStr + '" y="-8" text-anchor="middle" font-size="12" font-weight="bold" fill="#1976d2">F\'</text>';
    }

    /* 右のかげ（EDC：固定） */
    svg +=
      '<path d="M 200 0 L 200 200 L ' + eStr + " " + eStr + ' A 200 200 0 0 0 200 0 Z" ' +
      'fill="#94a3b8" fill-opacity="0.62" stroke="#0f2942" stroke-width="1.5" />';

    /* 左のかげ（FBE：対角線ACを軸に折り返す可動パーツ） */
    if (moved) {
      svg +=
        '<path d="M 0 ' + eStr + " L " + eStr + " " + eStr + ' A 200 200 0 0 1 0 200 Z" ' +
        'fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" />';
    }
    svg +=
      '<g id="anim-fold-piece" transform="' + foldTransform + '">' +
      '<path d="M 0 ' + eStr + " L " + eStr + " " + eStr + ' A 200 200 0 0 1 0 200 Z" ' +
      'fill="' + (moved ? "#fb923c" : "#94a3b8") + '" fill-opacity="0.78" stroke="' + (moved ? "#c2410c" : "#0f2942") + '" stroke-width="1.8" />' +
      "</g>";

    /* おうぎ形の弧 BD（Step 3では赤い中心ビーム演出でAE＝AD＝半径を可視化） */
    svg += '<path d="M 200 0 A 200 200 0 0 1 0 200" fill="none" stroke="' + (rev === 3 ? "#ea580c" : "#0f2942") + '" stroke-width="' + (rev === 3 ? "2.6" : "2") + '" />';

    /* 対角線 AC */
    svg +=
      '<line x1="0" y1="0" x2="200" y2="200" stroke="' + (rev >= 1 ? "#dc2626" : "#0f2942") +
      '" stroke-width="' + (rev >= 1 ? "2.4" : "1.8") + '"' + (rev >= 1 ? ' stroke-dasharray="6 3"' : "") + " />";

    /* Step 3：辺ADと辺AEが同じおうぎ形の「半径」であることを赤い太線と丸印で強調 */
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

    /* 垂線 EF と直角マーク */
    svg += '<line x1="0" y1="' + eStr + '" x2="' + eStr + '" y2="' + eStr + '" stroke="#0f2942" stroke-width="1.6" />';
    svg += '<rect x="0" y="' + (e - 10).toFixed(1) + '" width="10" height="10" fill="none" stroke="#0f2942" stroke-width="1.4" />';

    /* 頂点・長さラベル */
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

  /* ----------------------------------------------------------------------
     Stage 4：30°の秘密「正三角形の半分」と全体−白（鏡写し実験内蔵）
     ---------------------------------------------------------------------- */
  function renderDeg30Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const exp = (state && state.expFlags) || {};
    const showMirror = Boolean(exp.mirror30) || rev >= 3;

    /* 鏡写しP'が右側にしっかり収まる座標設計（ox=236, R=176 → P'x=324 < 360） */
    const ox = 236;
    const oy = 232;
    const R = 176;
    const deg = Math.PI / 180;

    function polar(aDeg) {
      return { x: ox + R * Math.cos(aDeg * deg), y: oy + R * Math.sin(aDeg * deg) };
    }
    const O = { x: ox, y: oy };
    const A = polar(-90);  /* (236, 56) */
    const P = polar(-120); /* (148, 79.6) */
    const Q = polar(-150); /* (83.6, 144) */
    const B = polar(-180); /* (60, 232) */
    const P2 = polar(-60); /* (324, 79.6) 鏡写しの点P' */
    const H = { x: ox, y: P.y };

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 264" role="img" aria-label="おうぎ形と四角形APQBの面積図">';
    svg += '<rect x="1" y="1" width="358" height="262" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* おうぎ形OAB */
    svg += '<path d="M ' + ox + " " + oy + " L " + pt(A) + " A " + R + " " + R + " 0 0 0 " + pt(B) + ' Z" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* かげ：四角形APQB */
    svg += '<polygon points="' + [A, P, Q, B].map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="' + (rev === 2 ? "0.28" : "0.52") + '" stroke="#0f2942" stroke-width="1.8" />';

    /* rev >= 1：中心ビーム OP・OQ を最初から表示 */
    if (rev >= 1) {
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + P.x.toFixed(1) + '" y2="' + P.y.toFixed(1) + '" stroke="#1976d2" stroke-width="2.2" stroke-dasharray="5 3" />';
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + Q.x.toFixed(1) + '" y2="' + Q.y.toFixed(1) + '" stroke="#1976d2" stroke-width="2.2" stroke-dasharray="5 3" />';
      if (rev === 1) {
        svg += '<text x="' + (ox - 24) + '" y="' + (oy - 56) + '" font-size="12" font-weight="bold" fill="#1d4ed8">？°</text>';
        svg += '<text x="' + (ox - 54) + '" y="' + (oy - 38) + '" font-size="12" font-weight="bold" fill="#1d4ed8">？°</text>';
        svg += '<text x="' + (ox - 68) + '" y="' + (oy - 12) + '" font-size="12" font-weight="bold" fill="#1d4ed8">？°</text>';
      } else {
        svg += '<text x="' + (ox - 26) + '" y="' + (oy - 56) + '" font-size="12" font-weight="bold" fill="#1d4ed8">30°</text>';
        svg += '<text x="' + (ox - 56) + '" y="' + (oy - 38) + '" font-size="12" font-weight="bold" fill="#1d4ed8">30°</text>';
        svg += '<text x="' + (ox - 68) + '" y="' + (oy - 12) + '" font-size="12" font-weight="bold" fill="#1d4ed8">30°</text>';
      }
    }

    /* rev === 2 または rev === 3：△OAP を青強調＋高さPH（赤）を表示 */
    if (rev >= 2 && rev <= 3) {
      svg += '<polygon points="' + [O, A, P].map(pt).join(" ") + '" fill="#93c5fd" fill-opacity="0.55" stroke="#1976d2" stroke-width="2.2" />';
      svg += '<line x1="' + P.x.toFixed(1) + '" y1="' + P.y.toFixed(1) + '" x2="' + H.x.toFixed(1) + '" y2="' + H.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<rect x="' + (H.x - 9).toFixed(1) + '" y="' + H.y.toFixed(1) + '" width="9" height="9" fill="none" stroke="#dc2626" stroke-width="1.6" />';
      svg += '<text x="' + (H.x - 10).toFixed(1) + '" y="' + (H.y - 6).toFixed(1) + '" font-size="11" font-weight="bold" fill="#dc2626">H</text>';

      /* 鏡写し実験ON（Step 2の実験ボタン または Step 3）：右側に正三角形OPP'が出現！ */
      if (showMirror) {
        svg += '<polygon points="' + [O, H, P2].map(pt).join(" ") + '" fill="#fed7aa" fill-opacity="0.6" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3" />';
        /* 正三角形OPP'の枠を赤で強調 */
        svg += '<polygon points="' + [O, P, P2].map(pt).join(" ") + '" fill="none" stroke="#dc2626" stroke-width="2.4" />';
        svg += '<text x="' + (ox + 12) + '" y="' + (oy - 56) + '" font-size="12" font-weight="bold" fill="#c2410c">30°</text>';
        svg += '<text x="' + (P2.x + 8).toFixed(1) + '" y="' + (P2.y + 4).toFixed(1) + '" font-size="12" font-weight="bold" fill="#c2410c">P\'</text>';
        svg += '<text x="' + (ox + 48) + '" y="' + (H.y - 12).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">正三角形の1辺＝' + params.radius + "cm</text>";
        svg += '<text x="' + ((P.x + H.x) / 2).toFixed(1) + '" y="' + (H.y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">' + (rev === 2 ? "半分＝？cm" : "高さ " + fmt(params.radius / 2) + "cm") + "</text>";
      } else {
        svg += '<text x="' + ((P.x + H.x) / 2).toFixed(1) + '" y="' + (H.y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">高さ ？cm</text>';
      }
    }

    /* rev >= 4：白い直角三角形△OABを黄色強調 */
    if (rev >= 4) {
      svg += '<polygon points="' + [O, A, B].map(pt).join(" ") + '" fill="#fde047" fill-opacity="0.62" stroke="#b45309" stroke-width="2.2" />';
      svg += '<text x="' + (ox - 58) + '" y="' + (oy - 28) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">白 △OAB</text>';
    }

    /* 直角マーク（角O）と弦AB */
    svg += '<rect x="' + (ox - 12) + '" y="' + (oy - 12) + '" width="12" height="12" fill="none" stroke="#0f2942" stroke-width="1.6" />';
    svg += '<line x1="' + A.x.toFixed(1) + '" y1="' + A.y.toFixed(1) + '" x2="' + B.x.toFixed(1) + '" y2="' + B.y.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';

    /* 頂点・長さラベル */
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
     4ステージ定義（作戦ブリーフィング ＋ 根拠発見型エスコート ＋ 自力ヒント）
     ---------------------------------------------------------------------- */
  const STAGES = [
    {
      id: "stage_hex18",
      num: 1,
      title: "正六角形の「18等分・ケーキカット」",
      weaponTag: "Lab 5 ＋ Lab 1",
      desc: "星形に結んだ正六角形を、底辺と高さを確かめながら18等分して数える",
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
          problemText:
            "面積が " + S + " cm² の正六角形ABCDEFがあります。AとC、CとE、EとA、BとD、DとF、FとBを結びます。かげをつけた部分の面積の和を求めなさい。",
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
      num: 2,
      title: "正八角形の「直径カット＆等積変形」",
      weaponTag: "Lab 5 ＋ Lab 1 ＋ Lab 6",
      desc: "直径AEで半分に割り、底辺OA＝OEと共通の高さから白い面積を見抜く",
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
          problemText:
            "面積が " + S + " cm² の正八角形ABCDEFGHがあります。かげをつけた部分（四角形ABCD）の面積を求めなさい。",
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
      num: 3,
      title: "正方形とおうぎ形の「パタンと引っ越し」",
      weaponTag: "Lab 6 ＋ Lab 4 ＋ Lab 2",
      desc: "対角線で折り返して曲線を消し、4枚合体ワザで白い三角形を攻略する",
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
          problemText:
            "1辺の長さが " + a + " cm の正方形ABCDの中に、Aを中心とするおうぎ形が入っています。かげをつけた部分の面積の和を求めなさい。",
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
      num: 4,
      title: "30°の秘密「正三角形の半分」と全体−白",
      weaponTag: "Lab 4 ＋ Lab 3 ＋ Lab 6",
      desc: "中心ビームで30°の三角形を3つ作り、鏡写しで高さを発見して引き算する",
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
          problemText:
            "半径が " + r + " cm、中心角が90°のおうぎ形OABがあります。P、QはAからBまでの円周部分を3等分する点です。四角形APQBの面積を求めなさい。",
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
  ];

  function getStageById(id) {
    return STAGES.find(function (s) { return s.id === id; }) || STAGES[0];
  }

  global.ZukeiAreaData = {
    STAGES: STAGES,
    getStageById: getStageById
  };
})(window);
