/* ==========================================================================
   data/area_stages.js
   図解マスター：第1章 面積の分割・等積変形
   - Step 0：面積を解く「3つの武器」スライドデータ
   - 全4ステージ（SVG図解・折り返しアニメーション・ドミノ手順・数値替え生成）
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
     Step 0：面積の難問を解く「3つの武器」（入門3枚スライド）
     ---------------------------------------------------------------------- */
  const INTRO_SLIDES = [
    {
      heading: "武器1：同じ形に分ける「ケーキカット」",
      text: "正六角形や正八角形は、中心から頂点へ補助線を引くと、同じ面積の三角形にきれいに分けられます。全体をいくつ分かで数えて「1個分の面積 × かげの個数」で解くのが王道です。",
      point: "合言葉：正多角形を見たら、まず中心から「ケーキカット」して何等分か数えよう！",
      svg:
        '<svg class="geo-svg" viewBox="0 0 360 190" role="img" aria-label="ケーキカットの図解">' +
        '<rect x="2" y="2" width="356" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />' +
        /* 左：正六角形6等分 */
        '<polygon points="95,30 147,60 147,120 95,150 43,120 43,60" fill="#ffffff" stroke="#0f2942" stroke-width="2" />' +
        '<polygon points="95,90 95,30 147,60" fill="#bfdbfe" stroke="#1976d2" stroke-width="1.5" />' +
        '<line x1="95" y1="30" x2="95" y2="150" stroke="#1976d2" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<line x1="43" y1="60" x2="147" y2="120" stroke="#1976d2" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<line x1="147" y1="60" x2="43" y2="120" stroke="#1976d2" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<text x="95" y="174" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">正六角形 ＝ 6等分（さらに18等分も！）</text>' +
        /* 右：正八角形8等分 */
        '<polygon points="265,30 307,48 325,90 307,132 265,150 223,132 205,90 223,48" fill="#ffffff" stroke="#0f2942" stroke-width="2" />' +
        '<polygon points="265,90 265,30 223,48" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5" />' +
        '<line x1="265" y1="30" x2="265" y2="150" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<line x1="205" y1="90" x2="325" y2="90" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<line x1="223" y1="48" x2="307" y2="132" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<line x1="307" y1="48" x2="223" y2="132" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<text x="265" y="174" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">正八角形 ＝ 8等分</text>' +
        "</svg>"
    },
    {
      heading: "武器2：切って移動する「パタンと引っ越し（等積変形）」",
      text: "曲線（円やおうぎ形）が混ざった変な形は、同じ形のスキマへパタンと折り返したり引っ越しさせると、3.14を使わずにただの三角形や引き算に変身することがよくあります。",
      point: "合言葉：同じおうぎ形や対称の線を見つけたら、パタンと引っ越しできないか疑おう！",
      svg:
        '<svg class="geo-svg" viewBox="0 0 360 190" role="img" aria-label="等積変形の図解">' +
        '<rect x="2" y="2" width="356" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />' +
        /* 左：変形前 */
        '<rect x="34" y="26" width="116" height="116" fill="#ffffff" stroke="#0f2942" stroke-width="2" />' +
        '<path d="M 34 108 L 116 108 A 116 116 0 0 1 34 142 Z" fill="#93c5fd" stroke="#1976d2" stroke-width="1.5" />' +
        '<path d="M 150 26 L 150 142 L 116 108 A 116 116 0 0 0 150 26 Z" fill="#93c5fd" stroke="#1976d2" stroke-width="1.5" />' +
        '<line x1="34" y1="26" x2="150" y2="142" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3" />' +
        '<text x="92" y="168" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">対角線でパタンと折る</text>' +
        /* 矢印 */
        '<path d="M 164 84 L 194 84" stroke="#ea580c" stroke-width="3" />' +
        '<polygon points="196,84 188,78 188,90" fill="#ea580c" />' +
        /* 右：変形後 */
        '<rect x="210" y="26" width="116" height="116" fill="#ffffff" stroke="#0f2942" stroke-width="2" />' +
        '<polygon points="210,26 326,26 326,142" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1" />' +
        '<polygon points="292,26 326,26 326,142 292,108" fill="#fdba74" stroke="#ea580c" stroke-width="2" />' +
        '<polygon points="210,26 292,26 292,108" fill="#ffffff" stroke="#0f2942" stroke-width="1.5" />' +
        '<text x="268" y="168" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">曲線が消えて「三角形−三角形」！</text>' +
        "</svg>"
    },
    {
      heading: "武器3：30°の秘密「正三角形の半分」と全体−白",
      text: "中心角が30°の二等辺三角形（半径×半径）は、高さを引くと「30°・60°・90°」の直角三角形になります。これは正三角形のちょうど半分なので、高さは必ず「半径の半分」になります！",
      point: "合言葉：30°を見たら「高さ ＝ 半径 ÷ 2」！面積を出してから白い部分を引こう。",
      svg:
        '<svg class="geo-svg" viewBox="0 0 360 190" role="img" aria-label="30度の二等辺三角形の図解">' +
        '<rect x="2" y="2" width="356" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />' +
        /* 上半分：30°二等辺三角形 OAP */
        '<polygon points="50,104 250,104 223,4" fill="#dbeafe" stroke="#1976d2" stroke-width="2" />' +
        /* 鏡写しの下半分（正三角形を見せる） */
        '<polygon points="50,104 223,104 223,166" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '<line x1="50" y1="104" x2="223" y2="166" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />' +
        /* 高さライン */
        '<line x1="223" y1="4" x2="223" y2="104" stroke="#dc2626" stroke-width="2.5" />' +
        '<rect x="213" y="94" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.5" />' +
        '<text x="92" y="96" font-size="13" font-weight="bold" fill="#1d4ed8">30°</text>' +
        '<text x="148" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">底辺 ＝ 半径</text>' +
        '<text x="234" y="58" font-size="12" font-weight="bold" fill="#dc2626">高さ ＝ 半径÷2</text>' +
        '<text x="234" y="76" font-size="11" font-weight="bold" fill="#64748b">（正三角形の半分！）</text>' +
        '<text x="180" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">30°の二等辺三角形 ＝ 半径 × (半径÷2) ÷ 2</text>' +
        "</svg>"
    }
  ];

  /* ----------------------------------------------------------------------
     Stage 1：正六角形の「18等分・ケーキカット」
     ---------------------------------------------------------------------- */
  function renderHex18Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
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

    /* 内側の小さい正六角形の頂点（半径 R / sqrt(3) 角度は中間 -120, -180, -240, -300, 0, -60） */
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
    svg += '<polygon points="' + P.map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="0.55" stroke="#334155" stroke-width="1.2" />';

    /* かげ②：外側の細い三角形6個（V[i], V[i+1], P[i]） */
    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      const fillCol = rev >= 2 && i === 0 ? "#fb923c" : "#94a3b8";
      const fillOp = rev >= 2 && i === 0 ? "0.7" : "0.55";
      svg +=
        '<polygon points="' + pt(V[i]) + " " + pt(V[next]) + " " + pt(P[i]) +
        '" fill="' + fillCol + '" fill-opacity="' + fillOp + '" stroke="#334155" stroke-width="1" />';
    }

    /* 六芒星の対角線（ACE と BDF） */
    svg += '<polygon points="' + [V[0], V[2], V[4]].map(pt).join(" ") + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';
    svg += '<polygon points="' + [V[1], V[3], V[5]].map(pt).join(" ") + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';

    /* Step 1以降：中心から内側正六角形へのケーキカット補助線（6等分） */
    if (rev >= 1) {
      for (let i = 0; i < 6; i++) {
        svg +=
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + P[i].x.toFixed(1) + '" y2="' + P[i].y.toFixed(1) +
          '" stroke="#1976d2" stroke-width="2" stroke-dasharray="4 3" />';
      }
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1976d2" />';
    }

    /* Step 2以降：外側の細い三角形（△ABP）と白い正三角形（△APQ）の等積比較ハイライト */
    if (rev >= 2) {
      /* 白い正三角形 △APQ（V[0], P[0], P[5]）を黄色で強調 */
      svg +=
        '<polygon points="' + pt(V[0]) + " " + pt(P[0]) + " " + pt(P[5]) +
        '" fill="#fde047" fill-opacity="0.7" stroke="#b45309" stroke-width="2" />';
      /* 共通の底辺ライン BP = PQ を赤線で強調 */
      svg +=
        '<line x1="' + V[1].x.toFixed(1) + '" y1="' + V[1].y.toFixed(1) +
        '" x2="' + P[5].x.toFixed(1) + '" y2="' + P[5].y.toFixed(1) +
        '" stroke="#dc2626" stroke-width="3" />';
      svg += '<text x="180" y="72" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">1個</text>';
      svg += '<text x="128" y="75" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">同じ1個</text>';
    }

    /* Step 3以降：1個分の面積ラベル */
    if (rev >= 3) {
      const unitArea = params.totalArea / 18;
      svg +=
        '<rect x="114" y="122" width="132" height="28" rx="6" fill="#ffffff" fill-opacity="0.92" stroke="#1976d2" stroke-width="1.5" />' +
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
    const cx = 180;
    const cy = 136;
    const R = 102;
    const deg = Math.PI / 180;

    /* 頂点 A(上)から反時計回り45°刻み */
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
    svg += '<polygon points="' + [V[0], V[1], V[2], V[3]].map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="0.6" stroke="#0f2942" stroke-width="2" />';

    /* Step 1以降：中心Oと8等分ケーキカット＋直径AE */
    if (rev >= 1) {
      for (let i = 0; i < 8; i++) {
        svg +=
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + V[i].x.toFixed(1) + '" y2="' + V[i].y.toFixed(1) +
          '" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />';
      }
      /* 直径AEを青線で強調 */
      svg +=
        '<line x1="' + V[0].x.toFixed(1) + '" y1="' + V[0].y.toFixed(1) +
        '" x2="' + V[4].x.toFixed(1) + '" y2="' + V[4].y.toFixed(1) +
        '" stroke="#1976d2" stroke-width="3" />';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#1976d2" />';
      svg += '<text x="' + (cx + 12) + '" y="' + (cy + 5) + '" font-size="13" font-weight="bold" fill="#1976d2">O</text>';
    }

    /* Step 2以降：△OADと△ODEが底辺OA＝OEで同じ面積（1切れずつ）であることを可視化 */
    if (rev >= 2) {
      svg +=
        '<polygon points="' + pt({ x: cx, y: cy }) + " " + pt(V[0]) + " " + pt(V[3]) +
        '" fill="#fef08a" fill-opacity="0.72" stroke="#d97706" stroke-width="2" />';
      svg +=
        '<polygon points="' + pt({ x: cx, y: cy }) + " " + pt(V[3]) + " " + pt(V[4]) +
        '" fill="#fed7aa" fill-opacity="0.72" stroke="#ea580c" stroke-width="2" />';
      /* OA と OE に同じ長さのチョンチョン印 */
      svg += '<line x1="174" y1="84" x2="186" y2="84" stroke="#dc2626" stroke-width="2.5" />';
      svg += '<line x1="174" y1="188" x2="186" y2="188" stroke="#dc2626" stroke-width="2.5" />';
      svg += '<text x="150" y="132" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">1切れ</text>';
      svg += '<text x="150" y="190" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">1切れ</text>';
    }

    /* Step 3以降：左半分＝4切れ、白△ADE＝2切れの表示 */
    if (rev >= 3) {
      svg +=
        '<rect x="196" y="108" width="144" height="54" rx="8" fill="#eff6ff" stroke="#1976d2" stroke-width="1.5" />' +
        '<text x="268" y="130" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">左半分 ＝ 4切れ</text>' +
        '<text x="268" y="150" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">白 △ADE ＝ 2切れ</text>';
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
     Stage 3：正方形とおうぎ形の「パタンと引っ越し」（SVG折り返しアニメ付き）
     viewBox="-80 -35 360 270" にすることで、原点(0,0)＝頂点Aに完全固定！
     ---------------------------------------------------------------------- */
  function renderSqArcSvg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const moved = state ? Boolean(state.moved) : false;
    const L = 200;
    const e = L / Math.SQRT2; /* 141.421 */
    const eStr = e.toFixed(2);
    const foldTransform = moved ? "rotate(45) scale(1, -1) rotate(-45)" : "rotate(45) scale(1, 1) rotate(-45)";

    let svg = '<svg class="geo-svg" viewBox="-80 -35 360 270" role="img" aria-label="正方形とおうぎ形の等積変形">';
    svg += '<rect x="-79" y="-34" width="358" height="268" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 正方形 ABCD（A=(0,0), D=(200,0), C=(200,200), B=(0,200)） */
    svg += '<rect x="0" y="0" width="200" height="200" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

    /* Step 2以降：変形後のターゲット領域（△AF'E を白く枠づけ） */
    if (rev >= 2) {
      svg += '<polygon points="0,0 ' + eStr + ',0 ' + eStr + "," + eStr + '" fill="#eff6ff" stroke="#1976d2" stroke-width="2" stroke-dasharray="4 3" />';
      svg += '<rect x="' + (e - 10).toFixed(1) + '" y="0" width="10" height="10" fill="none" stroke="#1976d2" stroke-width="1.5" />';
      svg += '<text x="' + eStr + '" y="-8" text-anchor="middle" font-size="12" font-weight="bold" fill="#1976d2">F\'</text>';
    }

    /* 右のかげ（EDC：固定） */
    svg +=
      '<path d="M 200 0 L 200 200 L ' + eStr + " " + eStr + ' A 200 200 0 0 0 200 0 Z" ' +
      'fill="#94a3b8" fill-opacity="0.65" stroke="#0f2942" stroke-width="1.5" />';

    /* 左のかげ（FBE：対角線ACを軸にパタンと折り返す可動パーツ） */
    if (moved) {
      /* 元の位置のうっすら跡 */
      svg +=
        '<path d="M 0 ' + eStr + " L " + eStr + " " + eStr + ' A 200 200 0 0 1 0 200 Z" ' +
        'fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" />';
    }
    svg +=
      '<g id="anim-fold-piece" transform="' + foldTransform + '">' +
      '<path d="M 0 ' + eStr + " L " + eStr + " " + eStr + ' A 200 200 0 0 1 0 200 Z" ' +
      'fill="' + (moved ? "#fb923c" : "#94a3b8") + '" fill-opacity="0.78" stroke="' + (moved ? "#c2410c" : "#0f2942") + '" stroke-width="1.8" />' +
      "</g>";

    /* おうぎ形の弧 BD */
    svg += '<path d="M 200 0 A 200 200 0 0 1 0 200" fill="none" stroke="#0f2942" stroke-width="2" />';

    /* 対角線 AC（Step 1以降は赤い折り目として強調） */
    svg +=
      '<line x1="0" y1="0" x2="200" y2="200" stroke="' + (rev >= 1 ? "#dc2626" : "#0f2942") +
      '" stroke-width="' + (rev >= 1 ? "2.6" : "1.8") + '"' + (rev >= 1 ? ' stroke-dasharray="6 3"' : "") + " />";

    /* 垂線 EF と直角マーク */
    svg += '<line x1="0" y1="' + eStr + '" x2="' + eStr + '" y2="' + eStr + '" stroke="#0f2942" stroke-width="1.6" />';
    svg += '<rect x="0" y="' + (e - 10).toFixed(1) + '" width="10" height="10" fill="none" stroke="#0f2942" stroke-width="1.4" />';

    /* Step 3以降：斜辺AE＝半径＝side と高さ（半分）の補助線 */
    if (rev >= 3) {
      svg +=
        '<line x1="' + eStr + '" y1="0" x2="' + (e / 2).toFixed(1) + '" y2="' + (e / 2).toFixed(1) +
        '" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="3 2" />';
      svg +=
        '<text x="98" y="34" font-size="11" font-weight="bold" fill="#15803d">高さ ' + fmt(params.side / 2) + "cm</text>";
      svg +=
        '<text x="72" y="106" font-size="12" font-weight="bold" fill="#dc2626">AE＝' + params.side + "cm</text>";
    }

    /* 頂点ラベル・長さラベル */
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
     Stage 4：30°の秘密「正三角形の半分」と全体−白（おうぎ形OAB内の四角形APQB）
     ---------------------------------------------------------------------- */
  function renderDeg30Svg(params, state) {
    const rev = state ? state.reveal || 0 : 0;
    const ox = 270;
    const oy = 228;
    const R = 186;
    const deg = Math.PI / 180;

    /* A=上(-90°), P=(-120°), Q=(-150°), B=左(-180°) */
    function polar(aDeg) {
      return { x: ox + R * Math.cos(aDeg * deg), y: oy + R * Math.sin(aDeg * deg) };
    }
    const O = { x: ox, y: oy };
    const A = polar(-90);
    const P = polar(-120);
    const Q = polar(-150);
    const B = polar(-180);

    function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

    let svg = '<svg class="geo-svg" viewBox="0 0 360 264" role="img" aria-label="おうぎ形と四角形APQBの面積図">';
    svg += '<rect x="1" y="1" width="358" height="262" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* おうぎ形OABの背景 */
    svg += '<path d="M ' + ox + " " + oy + " L " + pt(A) + " A " + R + " " + R + " 0 0 0 " + pt(B) + ' Z" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

    /* かげ：四角形APQB */
    svg += '<polygon points="' + [A, P, Q, B].map(pt).join(" ") + '" fill="#94a3b8" fill-opacity="0.55" stroke="#0f2942" stroke-width="2" />';

    /* Step 1以降：中心OからP・Qへ補助線を引いて30°の二等辺三角形3つを表示 */
    if (rev >= 1) {
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + P.x.toFixed(1) + '" y2="' + P.y.toFixed(1) + '" stroke="#1976d2" stroke-width="2.2" stroke-dasharray="5 3" />';
      svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + Q.x.toFixed(1) + '" y2="' + Q.y.toFixed(1) + '" stroke="#1976d2" stroke-width="2.2" stroke-dasharray="5 3" />';
      svg += '<text x="' + (ox - 24) + '" y="' + (oy - 54) + '" font-size="12" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="' + (ox - 54) + '" y="' + (oy - 38) + '" font-size="12" font-weight="bold" fill="#1d4ed8">30°</text>';
      svg += '<text x="' + (ox - 68) + '" y="' + (oy - 12) + '" font-size="12" font-weight="bold" fill="#1d4ed8">30°</text>';
    }

    /* Step 2以降：△OAPの高さ（PからOAへの垂線＝半径の半分）を赤線で可視化 */
    if (rev >= 2) {
      const H = { x: ox, y: P.y };
      svg += '<polygon points="' + [O, A, P].map(pt).join(" ") + '" fill="#dbeafe" fill-opacity="0.65" stroke="#1976d2" stroke-width="2" />';
      svg += '<line x1="' + P.x.toFixed(1) + '" y1="' + P.y.toFixed(1) + '" x2="' + H.x.toFixed(1) + '" y2="' + H.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<rect x="' + (H.x - 10).toFixed(1) + '" y="' + H.y.toFixed(1) + '" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.5" />';
      svg += '<text x="' + ((P.x + H.x) / 2).toFixed(1) + '" y="' + (H.y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">高さ ' + fmt(params.radius / 2) + "cm</text>";
    }

    /* Step 3以降：白い直角三角形△OABを強調 */
    if (rev >= 3) {
      svg += '<polygon points="' + [O, A, B].map(pt).join(" ") + '" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706" stroke-width="2" />';
      svg += '<text x="' + (ox - 64) + '" y="' + (oy - 26) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">白 △OAB</text>';
    }

    /* 直角マーク（角O） */
    svg += '<rect x="' + (ox - 12) + '" y="' + (oy - 12) + '" width="12" height="12" fill="none" stroke="#0f2942" stroke-width="1.6" />';

    /* 弦ABと辺の再描画 */
    svg += '<line x1="' + A.x.toFixed(1) + '" y1="' + A.y.toFixed(1) + '" x2="' + B.x.toFixed(1) + '" y2="' + B.y.toFixed(1) + '" stroke="#0f2942" stroke-width="2" />';

    /* 頂点・長さラベル */
    svg += '<text x="' + (ox + 12) + '" y="' + (oy + 6) + '" font-size="14" font-weight="bold" fill="#0f172a">O</text>';
    svg += '<text x="' + (A.x + 10) + '" y="' + (A.y + 4) + '" font-size="14" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + (P.x - 10) + '" y="' + (P.y - 8) + '" font-size="14" font-weight="bold" fill="#0f172a">P</text>';
    svg += '<text x="' + (Q.x - 14) + '" y="' + (Q.y - 4) + '" font-size="14" font-weight="bold" fill="#0f172a">Q</text>';
    svg += '<text x="' + (B.x - 16) + '" y="' + (B.y + 6) + '" font-size="14" font-weight="bold" fill="#0f172a">B</text>';

    svg += '<text x="' + (ox + 14) + '" y="' + (oy - R / 2).toFixed(1) + '" font-size="13" font-weight="bold" fill="#475569">半径</text>';
    svg += '<text x="' + (ox + 14) + '" y="' + (oy - R / 2 + 16).toFixed(1) + '" font-size="13" font-weight="bold" fill="#475569">' + params.radius + "cm</text>";
    svg += '<text x="' + (ox - R / 2).toFixed(1) + '" y="' + (oy + 22) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#475569">半径 ' + params.radius + " cm</text>";
    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     4ステージ定義（テンプレート＋数値替え生成＋ドミノ手順＋3段階ヒント）
     ---------------------------------------------------------------------- */
  const STAGES = [
    {
      id: "stage_hex18",
      num: 1,
      title: "正六角形の「18等分・ケーキカット」",
      weaponTag: "武器1：ケーキカット",
      desc: "星形に結んだ正六角形を、同じ面積の18個の三角形に分解して数える",
      hasAnim: false,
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
              kicker: "ステップ 1 / 4 ｜ まん中をケーキカット",
              prompt: "まん中の小さい正六角形を中心からケーキカットすると、小さい正三角形が何個分になる？",
              subGuide: "正六角形は中心から6つの正三角形に分けられるよ。",
              choices: [
                { label: "4個分", ok: false },
                { label: "6個分", ok: true },
                { label: "8個分", ok: false }
              ],
              wrongHint: "正六角形は辺が6本。中心と6つの頂点を結ぶと何個に分かれるか数えてみよう。",
              logText: "① まん中の正六角形 ＝ 小さい正三角形 6個分",
              revealAfter: 1
            },
            {
              type: "choice",
              kicker: "ステップ 2 / 4 ｜ 外側もじつは同じ面積！",
              prompt: "外側の細い三角形（オレンジ）と白い正三角形（黄）は底辺と高さが同じだから、面積も同じ1個分！正六角形全体では小さい三角形いくつ分？",
              subGuide: "「まん中6個 ＋ 白いトゲ6個 ＋ 外側6個」をたしてみよう。",
              choices: [
                { label: "12個分", ok: false },
                { label: "18個分", ok: true },
                { label: "24個分", ok: false }
              ],
              wrongHint: "まん中に6個、白いトゲが6個、さらに外側に6個あるよ。6 × 3 を計算しよう。",
              logText: "② 正六角形全体 ＝ 小さい三角形 18個分（まん中6＋白6＋外6）",
              revealAfter: 2
            },
            {
              type: "number",
              kicker: "ステップ 3 / 4 ｜ 1個分の面積を計算（紙で筆算！）",
              prompt: "正六角形全体（" + S + " cm²）が18個分だから、小さい三角形1個分の面積は何 cm²？",
              subGuide: "手元の紙で「" + S + " ÷ 18」を計算して入力しよう。",
              answer: unit,
              unit: "cm²",
              wrongHint: "全体の面積 " + S + " を 18 で割ってみよう（18 × ？ ＝ " + S + "）。",
              logText: "③ 1個分の面積 ＝ " + S + " ÷ 18 ＝ " + fmt(unit) + " cm²",
              revealAfter: 3
            },
            {
              type: "number",
              kicker: "ステップ 4 / 4 ｜ ゴール：かげの合計を求めよう！",
              prompt: "かげの部分は「まん中6個 ＋ 外側6個 ＝ 12個分」です。かげの面積の和は何 cm²？",
              subGuide: "手元の紙で「1個分（" + fmt(unit) + "） × 12」を計算して入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: "1個分が " + fmt(unit) + " cm² で、かげは全部で12個分あるよ。",
              logText: "④ かげの合計 ＝ " + fmt(unit) + " × 12 ＝ " + fmt(ans) + " cm²",
              revealAfter: 4
            }
          ],
          soloHints: [
            "ヒント1（目線）：まずまん中の小さい正六角形を中心から6等分して、小さい正三角形を基準の「1個」にしてみよう。",
            "ヒント2（補助線）：外側の細い三角形（オレンジ）は、となりの白い正三角形（黄）と底辺も高さも同じなので面積も同じ1個分！全体は全部で18個分になるよ。",
            "ヒント3（作戦）：全体（" + S + " cm²）を18等分して1個分を出し、かげの個数（まん中6個＋外側6個＝12個分）をかけよう。"
          ],
          summarySteps: [
            "まん中の正六角形をケーキカットすると、小さい正三角形が6個分。",
            "白いトゲ6個と外側の細い三角形6個もすべて同じ面積なので、全体は 6＋6＋6＝18個分。",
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
      weaponTag: "武器1＋武器2",
      desc: "直径AEで半分に割り、同じ面積の三角形を見抜いて引き算する",
      hasAnim: false,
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
              kicker: "ステップ 1 / 4 ｜ 中心Oから8等分＆直径AEを引く",
              prompt: "中心Oから8等分のケーキカットをして直径AEを引くと、左半分（ABCDE）はケーキ何切れ分？",
              subGuide: "8切れをちょうど半分に分けると何切れになるか考えよう。",
              choices: [
                { label: "3切れ分", ok: false },
                { label: "4切れ分", ok: true },
                { label: "5切れ分", ok: false }
              ],
              wrongHint: "全体が8切れ分なので、直径AEで半分に切ると 8 ÷ 2 ＝ 4切れ分だよ。",
              logText: "① 左半分（ABCDE） ＝ 全体の半分 ＝ 4切れ分（" + fmt(half) + " cm²）",
              revealAfter: 1
            },
            {
              type: "choice",
              kicker: "ステップ 2 / 4 ｜ 隠れた同じ面積を発見！",
              prompt: "左半分の中の白い三角形△ADEに注目！底辺が OA＝OE で同じ長さだから、黄色の△OADはオレンジの△ODEと同じ「1切れ分」になるよ。では白い△ADEは合わせて何切れ分？",
              subGuide: "黄色（1切れ）とオレンジ（1切れ）を合わせてみよう。",
              choices: [
                { label: "1切れ分", ok: false },
                { label: "2切れ分", ok: true },
                { label: "3切れ分", ok: false }
              ],
              wrongHint: "OA＝OE なので △OAD と △ODE は同じ面積（1切れずつ）。合計で2切れ分になるよ。",
              logText: "② 白い△ADE ＝ △OAD(1切れ) ＋ △ODE(1切れ) ＝ 2切れ分",
              revealAfter: 2
            },
            {
              type: "number",
              kicker: "ステップ 3 / 4 ｜ 1切れ分の面積を計算（紙で筆算！）",
              prompt: "正八角形全体（" + S + " cm²）を8等分すると、ケーキ1切れ分の面積は何 cm²？",
              subGuide: "手元の紙で「" + S + " ÷ 8」を計算して入力しよう（小数になってもOK）。",
              answer: slice,
              unit: "cm²",
              wrongHint: "全体の " + S + " を8で割ってみよう（半分にして、もう1回半分、さらに半分！）。",
              logText: "③ 1切れ分の面積 ＝ " + S + " ÷ 8 ＝ " + fmt(slice) + " cm²",
              revealAfter: 3
            },
            {
              type: "number",
              kicker: "ステップ 4 / 4 ｜ ゴール：左半分 − 白い△ADE",
              prompt: "かげの部分（ABCD）は「左半分4切れ − 白2切れ ＝ 2切れ分」！面積は何 cm²？",
              subGuide: "手元の紙で「" + fmt(slice) + " × 2」（または全体 ÷ 4）を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: "1切れ分（" + fmt(slice) + " cm²）の2個分だよ。",
              logText: "④ かげの面積 ＝ " + fmt(slice) + " × 2 ＝ " + fmt(ans) + " cm²",
              revealAfter: 4
            }
          ],
          soloHints: [
            "ヒント1（目線）：正八角形の中心Oを通る「直径AE」を引いて、左半分（ABCDE＝全体の半分）に注目してみよう。",
            "ヒント2（補助線）：中心Oは直径AEのちょうど真ん中（OA＝OE）！だから白い△ADEの中の「△OAD」と「△ODE」は同じ面積（1切れ分ずつ）になるよ。",
            "ヒント3（作戦）：左半分（4切れ分）から白い△ADE（2切れ分）を引くと、かげはちょうど2切れ分（全体の1/4）になるよ。"
          ],
          summarySteps: [
            "正八角形を中心から8等分すると、1切れ分 ＝ " + S + " ÷ 8 ＝ " + fmt(slice) + " cm²。",
            "直径AEを引くと、左半分（ABCDE）は4切れ分。",
            "OA＝OE なので △OAD ＝ △ODE ＝ 1切れ分。よって白い△ADEは 1＋1＝2切れ分。",
            "かげのABCD ＝ 4切れ − 2切れ ＝ 2切れ分 ＝ " + fmt(slice) + " × 2 ＝ " + fmt(ans) + " cm²。"
          ]
        };
      },
      renderSvg: renderOct8Svg
    },

    {
      id: "stage_sq_arc",
      num: 3,
      title: "正方形とおうぎ形の「パタンと引っ越し」",
      weaponTag: "武器2：引っ越し変形",
      desc: "対角線ACで折り返すと曲線（3.14）が完全に消える魔法の問題",
      hasAnim: true,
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
              kicker: "ステップ 1 / 4 ｜ 対称の線（折り目）を見つけよう",
              prompt: "左のかげをピッタリ反対側へ引っ越しさせるには、どの線を折り目にしてパタンと折ればいい？",
              subGuide: "2つのおうぎ形がぴったり重なる線を考えよう。",
              choices: [
                { label: "対角線 AC", ok: true },
                { label: "横の線 EF", ok: false },
                { label: "辺 BC", ok: false }
              ],
              wrongHint: "正方形の対角線 AC は、おうぎ形をちょうど左右（45°ずつ）に真っ二つにする線だよ。",
              logText: "① 対角線ACでパタンと折り返すと、2つのかげが合体して曲線（3.14）が消える！",
              revealAfter: 2,
              triggerFold: true
            },
            {
              type: "number",
              kicker: "ステップ 2 / 4 ｜ 右上半分（△ADC）の面積を計算",
              prompt: "合体したかげが入っている直角三角形△ADC（正方形の半分）の面積は何 cm²？",
              subGuide: "手元の紙で「" + a + " × " + a + " ÷ 2」を計算しよう。",
              answer: triHalf,
              unit: "cm²",
              wrongHint: "底辺 " + a + " cm、高さ " + a + " cm の直角三角形だよ（" + a + " × " + a + " ÷ 2）。",
              logText: "② △ADC（正方形の半分） ＝ " + a + " × " + a + " ÷ 2 ＝ " + fmt(triHalf) + " cm²",
              revealAfter: 3,
              triggerFold: true
            },
            {
              type: "number",
              kicker: "ステップ 3 / 4 ｜ 白い直角二等辺三角形（△AF'E）の面積",
              prompt: "白い△AF'Eは、斜辺AEが「おうぎ形の半径 ＝ " + a + " cm」の直角二等辺三角形！斜辺が底辺のとき高さはその半分（" + fmt(a / 2) + " cm）だから、面積は何 cm²？",
              subGuide: "手元の紙で「底辺 " + a + " × 高さ " + fmt(a / 2) + " ÷ 2」を計算しよう。",
              answer: triSmall,
              unit: "cm²",
              wrongHint: "AEはおうぎ形の半径なので " + a + " cm。直角二等辺三角形の高さは斜辺の半分（" + fmt(a / 2) + " cm）だよ。",
              logText: "③ 白い△AF'E ＝ " + a + " × " + fmt(a / 2) + " ÷ 2 ＝ " + fmt(triSmall) + " cm²",
              revealAfter: 3,
              triggerFold: true
            },
            {
              type: "number",
              kicker: "ステップ 4 / 4 ｜ ゴール：△ADC − 白い△AF'E",
              prompt: "「△ADC（" + fmt(triHalf) + "） − 白い△AF'E（" + fmt(triSmall) + "）」を計算して、かげの合計を求めよう！",
              subGuide: "手元の紙で引き算して入力しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: fmt(triHalf) + " − " + fmt(triSmall) + " を計算しよう。",
              logText: "④ かげの合計 ＝ " + fmt(triHalf) + " − " + fmt(triSmall) + " ＝ " + fmt(ans) + " cm²",
              revealAfter: 4,
              triggerFold: true
            }
          ],
          soloHints: [
            "ヒント1（目線）：3.14は使わずに解けるよ！対角線ACを折り目にして、左のかげを反対側へパタンと折り返してみよう。",
            "ヒント2（補助線・動き）：折り返して合体させると、かげの合計は「△ADC（正方形の半分） − 白い直角二等辺三角形（△AF'E）」になるよ！",
            "ヒント3（作戦）：AEはおうぎ形の半径と同じ " + a + " cm。直角二等辺三角形△AF'Eは底辺 " + a + " cm・高さ " + fmt(a / 2) + " cm で面積を出して、△ADCから引こう。"
          ],
          summarySteps: [
            "対角線ACで左のかげを折り返すと、2つのかげが合体し「△ADC − 白い△AF'E」になる。",
            "△ADC（正方形の半分） ＝ " + a + " × " + a + " ÷ 2 ＝ " + fmt(triHalf) + " cm²。",
            "AEは半径 " + a + " cm なので、直角二等辺三角形△AF'E ＝ " + a + " × " + fmt(a / 2) + " ÷ 2 ＝ " + fmt(triSmall) + " cm²。",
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
      weaponTag: "武器3：30°の半分",
      desc: "90°を3等分した30°の三角形3つから、白い直角三角形を引く定番問題",
      hasAnim: false,
      buildInstance: function (mode, prevParam) {
        const r = mode === "navi" ? 12 : pickDifferent([6, 8, 10, 12, 16], prevParam);
        const tri30 = (r * (r / 2)) / 2;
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
              kicker: "ステップ 1 / 4 ｜ 中心Oから補助線OP・OQを引く",
              prompt: "中心OからPとQへ補助線を引くと、同じ形の二等辺三角形が3つできるよ。中心の角（∠AOP・∠POQ・∠QOB）はそれぞれ何度？",
              subGuide: "90°を3等分してみよう。",
              choices: [
                { label: "15°", ok: false },
                { label: "30°", ok: true },
                { label: "45°", ok: false }
              ],
              wrongHint: "中心角90°を3等分するので、90 ÷ 3 を計算しよう。",
              logText: "① 補助線OP・OQを引くと、中心角 30° の二等辺三角形が3つできる！",
              revealAfter: 1
            },
            {
              type: "number",
              kicker: "ステップ 2 / 4 ｜ 30°の三角形1個分の面積（紙で筆算！）",
              prompt: "30°の二等辺三角形（△OAP）1個分の面積は何 cm²？【30°の直角三角形は正三角形の半分だから、高さ ＝ 半径の半分（" + fmt(r / 2) + " cm）！】",
              subGuide: "手元の紙で「底辺 " + r + " × 高さ " + fmt(r / 2) + " ÷ 2」を計算しよう。",
              answer: tri30,
              unit: "cm²",
              wrongHint: "底辺は半径 " + r + " cm、高さは半径の半分の " + fmt(r / 2) + " cm だよ（" + r + " × " + fmt(r / 2) + " ÷ 2）。",
              logText: "② 30°の三角形1個分 ＝ " + r + " × " + fmt(r / 2) + " ÷ 2 ＝ " + fmt(tri30) + " cm²（3つで " + fmt(sum3) + " cm²）",
              revealAfter: 2
            },
            {
              type: "number",
              kicker: "ステップ 3 / 4 ｜ 白い直角三角形（△OAB）の面積",
              prompt: "あとで引き算する白い直角三角形△OAB（底辺 " + r + " cm、高さ " + r + " cm）の面積は何 cm²？",
              subGuide: "手元の紙で「" + r + " × " + r + " ÷ 2」を計算しよう。",
              answer: whiteOAB,
              unit: "cm²",
              wrongHint: "OA＝" + r + " cm、OB＝" + r + " cm、角O＝90° だから " + r + " × " + r + " ÷ 2 だよ。",
              logText: "③ 白い△OAB ＝ " + r + " × " + r + " ÷ 2 ＝ " + fmt(whiteOAB) + " cm²",
              revealAfter: 3
            },
            {
              type: "number",
              kicker: "ステップ 4 / 4 ｜ ゴール：全体（3つ分） − 白い△OAB",
              prompt: "3つの三角形の合計（" + fmt(sum3) + " cm²）から、白い△OAB（" + fmt(whiteOAB) + " cm²）を引くと、四角形APQBの面積は何 cm²？",
              subGuide: "手元の紙で「" + fmt(sum3) + " − " + fmt(whiteOAB) + "」を計算しよう。",
              answer: ans,
              unit: "cm²",
              wrongHint: "30°の三角形3つ分の " + fmt(sum3) + " から、白い△OABの " + fmt(whiteOAB) + " を引こう。",
              logText: "④ 四角形APQB ＝ " + fmt(sum3) + " − " + fmt(whiteOAB) + " ＝ " + fmt(ans) + " cm²",
              revealAfter: 4
            }
          ],
          soloHints: [
            "ヒント1（目線）：中心OからPとQへ補助線を引いてみよう。中心角90°が3等分されるので、30°の二等辺三角形が3つできるよ。",
            "ヒント2（補助線）：30°の二等辺三角形（△OAP）は、PからOAへ垂線を引くと「正三角形の半分」になるから、高さは必ず半径の半分（" + fmt(r / 2) + " cm）！",
            "ヒント3（作戦）：「30°の三角形 × 3個」の合計から、白い直角三角形△OAB（" + r + " × " + r + " ÷ 2）を引き算しよう。"
          ],
          summarySteps: [
            "中心OからP・Qへ補助線を引くと、中心角30°の同じ二等辺三角形が3つできる。",
            "30°の三角形1個分 ＝ 底辺" + r + " × 高さ" + fmt(r / 2) + " ÷ 2 ＝ " + fmt(tri30) + " cm²。3つ合計 ＝ " + fmt(sum3) + " cm²。",
            "白い直角三角形△OAB ＝ " + r + " × " + r + " ÷ 2 ＝ " + fmt(whiteOAB) + " cm²。",
            "四角形APQB ＝ " + fmt(sum3) + " − " + fmt(whiteOAB) + " ＝ " + fmt(ans) + " cm²。"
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
    INTRO_SLIDES: INTRO_SLIDES,
    STAGES: STAGES,
    getStageById: getStageById
  };
})(window);
