/* ==========================================================================
   data/labs_grade5.js
   図解マスター：図形実験室 タブ③ 5年応用（Lab 11〜15）
   - Lab 11：共通部分と「半径×半径」
   - Lab 12：回転合同（90°・60°）
   - Lab 13：マス目の斜め線と「風車」
   - Lab 14：底辺比と面積比
   - Lab 15：ピラミッドと砂時計
   ========================================================================== */

(function (global) {
  "use strict";

  global.ZukeiLabModules = global.ZukeiLabModules || [];

  const LABS_GRADE5 = [
    /* ------------------------------------------------------------------
       Lab 11：共通部分と「半径×半径」
       ------------------------------------------------------------------ */
    {
      id: "lab_common_r2",
      group: "grade5",
      num: 11,
      title: "共通部分と「半径×半径」",
      shortTitle: "共通部分・半径×半径",
      intro: "2つの図形の面積の差を求めるとき、あいだの共通部分「ウ」を両方にくっつけても差はまったく変わりません。また、円の半径そのものがわからない問題でも、中に入った正方形の面積から「半径×半径」をそのまま取り出して計算できます。",
      cues: [
        "「アとイの面積の差を求めよ」「アとイの面積が等しい」とあるとき",
        "円の中に正方形がぴったり入っていて、円の半径がわからないとき",
        "重なり合った2つの図形（長方形とおうぎ形など）があるとき"
      ],
      rule: "合言葉：面積の差は「共通部分ウを合体」！ 半径がわからなくても「半径×半径」のカタマリを正方形から取り出そう！",
      defaultState: { mode: "common", active: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "common";
        const active = Boolean(st.active);

        let svg = '<svg class="geo-svg" viewBox="0 0 360 200" role="img" aria-label="共通部分と半径かける半径の実験">';
        svg += '<rect x="1" y="1" width="358" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        if (mode === "common") {
          /* 長方形（幅150, 高さ96）とおうぎ形（半径116）が左下(34,158)で重なる */
          const ox = 34, oy = 158, rw = 152, rh = 86, R = 114;
          /* 共通部分ウを含む全体 */
          svg += '<rect x="' + ox + '" y="' + (oy - rh) + '" width="' + rw + '" height="' + rh + '" fill="' + (active ? "#bfdbfe" : "#f8fafc") + '" fill-opacity="' + (active ? "0.65" : "1") + '" stroke="#1976d2" stroke-width="2" />';
          svg += '<path d="M ' + ox + " " + oy + " L " + ox + " " + (oy - R) + " A " + R + " " + R + " 0 0 1 " + (ox + R) + " " + oy + ' Z" fill="' + (active ? "#fed7aa" : "#f8fafc") + '" fill-opacity="' + (active ? "0.65" : "0.85") + '" stroke="#ea580c" stroke-width="2" />';

          /* ア・イ・ウのラベル */
          svg += '<text x="64" y="64" text-anchor="middle" font-size="13" font-weight="bold" fill="#c2410c">ア</text>';
          svg += '<text x="164" y="116" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8">イ</text>';
          svg += '<text x="96" y="128" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f2942">' + (active ? "ウ（合体！）" : "ウ") + "</text>";

          /* 右側に式ボックス */
          svg += '<rect x="204" y="28" width="142" height="142" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          if (active) {
            svg += '<text x="275" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">ア＋ウ ＝ おうぎ形</text>';
            svg += '<text x="275" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">イ＋ウ ＝ 長方形</text>';
            svg += '<line x1="216" y1="92" x2="334" y2="92" stroke="#e2e8f0" stroke-width="1.5" />';
            svg += '<text x="275" y="114" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">どちらもウを足したから</text>';
            svg += '<text x="275" y="136" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">ア − イ ＝</text>';
            svg += '<text x="275" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">おうぎ形 − 長方形！</text>';
          } else {
            svg += '<text x="275" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">アとイの面積の差</text>';
            svg += '<text x="275" y="100" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">アもイも変な形で</text>';
            svg += '<text x="275" y="120" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">そのまま計算できない…</text>';
            svg += '<text x="275" y="148" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">ウを合体してみよう！</text>';
          }
        } else {
          /* ② 正方形（1辺4cm→面積16cm²）と外接円：4等分で 半径×半径＝8 を取り出す */
          const cx = 104, cy = 100, R = 70;
          const d = R / Math.SQRT2; /* 49.5 */
          svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fef2f2" fill-opacity="0.5" stroke="#dc2626" stroke-width="2" />';
          /* ひし形向き（対角線が縦横）にすると半径が直感的に見える */
          svg += '<polygon points="' + cx + "," + (cy - R) + " " + (cx + R) + "," + cy + " " + cx + "," + (cy + R) + " " + (cx - R) + "," + cy + '" fill="#dbeafe" fill-opacity="0.7" stroke="#0f2942" stroke-width="2" />';

          if (active) {
            svg += '<polygon points="' + cx + "," + cy + " " + cx + "," + (cy - R) + " " + (cx + R) + "," + cy + '" fill="#fdba74" fill-opacity="0.85" stroke="#ea580c" stroke-width="2" />';
            svg += '<line x1="' + cx + '" y1="' + (cy - R) + '" x2="' + cx + '" y2="' + (cy + R) + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3" />';
            svg += '<line x1="' + (cx - R) + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3" />';
            svg += '<rect x="' + cx + '" y="' + (cy - 10) + '" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.5" />';
            svg += '<text x="' + (cx - 14) + '" y="' + (cy - 28) + '" font-size="11" font-weight="bold" fill="#dc2626">半径</text>';
            svg += '<text x="' + (cx + 34) + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">半径</text>';
          } else {
            svg += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">1辺 4cm（16cm²）</text>';
          }

          /* 右側ボックス */
          svg += '<rect x="194" y="24" width="152" height="152" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          if (active) {
            svg += '<text x="270" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">正方形 16cm² を4等分！</text>';
            svg += '<text x="270" y="72" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">オレンジ1枚 ＝ 4 cm²</text>';
            svg += '<text x="270" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">＝ 半径 × 半径 ÷ 2</text>';
            svg += '<line x1="206" y1="106" x2="334" y2="106" stroke="#e2e8f0" stroke-width="1.5" />';
            svg += '<text x="270" y="128" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">半径 × 半径 ＝ 8！</text>';
            svg += '<text x="270" y="152" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">円の面積 ＝ 8 × 3.14</text>';
          } else {
            svg += '<text x="270" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">半径がわからない円</text>';
            svg += '<text x="270" y="94" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">正方形の1辺は 4cm</text>';
            svg += '<text x="270" y="114" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">（面積は 16 cm²）</text>';
            svg += '<text x="270" y="144" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">対角線で4等分しよう！</text>';
          }
        }
        svg += "</svg>";

        const btnLabel = mode === "common"
          ? (active ? "もとに戻す" : "共通部分「ウ」を両方へ合体！")
          : (active ? "もとに戻す" : "対角線で4等分して「半径×半径」を見る！");

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "common" ? "is-active" : "") + '" data-exp-set="mode:common">① 共通部分「ウ」</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "r2" ? "is-active" : "") + '" data-exp-set="mode:r2">② 半径×半径のまま</button>' +
          "</div>" +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn is-active" data-exp-set="active:' + (active ? "0" : "1") + '">' + btnLabel + "</button>" +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "円の中の正方形から「半径×半径」を見つける対角線を1本引こう",
        hint: "円の中心を通るように、反対側どうしの頂点（AとC、またはBとD）を結んでみよう。",
        okMsg: "大正解！対角線を引くと「直径×半径÷2」＝「半径×半径」が正方形の半分として一発で取り出せるよ。",
        nodes: [
          { id: "A", label: "A", x: 180, y: 30, labelDy: -10 },
          { id: "B", label: "B", x: 108, y: 102, labelDx: -16 },
          { id: "C", label: "C", x: 180, y: 174, labelDy: 20 },
          { id: "D", label: "D", x: 252, y: 102, labelDx: 16 }
        ],
        targetPairs: [["A", "C"], ["B", "D"]],
        renderBg: function (solved) {
          let s = '<circle cx="180" cy="102" r="72" fill="#fef2f2" fill-opacity="0.45" stroke="#dc2626" stroke-width="2" />';
          s += '<polygon points="180,30 252,102 180,174 108,102" fill="#dbeafe" fill-opacity="0.65" stroke="#0f2942" stroke-width="2" />';
          if (solved) {
            s += '<circle cx="180" cy="102" r="4" fill="#dc2626" />';
            s += '<text x="296" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">半径が2本！</text>';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 12：回転合同（90°・60°）
       ------------------------------------------------------------------ */
    {
      id: "lab_rotation",
      group: "grade5",
      num: 12,
      title: "回転合同（90°・60°）",
      shortTitle: "回転合同（90°・60°）",
      intro: "同じ長さの辺が90°（正方形）や60°（正三角形）でくっついていると、片方の三角形をそのままクルッと回転させて、もう片方へぴったり重ねることができます。これを使うと、面積も角度も一気に簡単な形へ変身します。",
      cues: [
        "合同な2つの正方形が、中心Oで重なっているとき（90°回転）",
        "大きさの違う2つの正三角形が、1つの頂点Cを共有して並んでいるとき（60°回転）",
        "同じ長さの2辺が直角や60°で集まっているとき"
      ],
      rule: "合言葉：90°や60°で集まる同じ長さの辺を見たら「クルッと回転」！ ピタッと重なる合同ペアを見つけよう！",
      defaultState: { mode: "rot90", deg: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "rot90";
        const rawDeg = typeof st.deg === "number" ? st.deg : 0;

        let svg = '<svg class="geo-svg" viewBox="0 0 360 202" role="img" aria-label="回転合同の実験">';
        svg += '<rect x="1" y="1" width="358" height="200" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        let metrics = "";
        const maxDeg = mode === "rot90" ? 90 : 60;
        const curDeg = Math.min(maxDeg, rawDeg);

        if (mode === "rot90") {
          /* 左の正方形（中心O=(108,100), 1辺128 → 52..164, 36..164） */
          const ox = 108, oy = 100, h = 64;
          /* 正方形1 */
          svg += '<rect x="' + (ox - h) + '" y="' + (oy - h) + '" width="' + (h * 2) + '" height="' + (h * 2) + '" fill="#f8fafc" stroke="#0f2942" stroke-width="2" />';
          /* 中心Oから右下の角C(172,164)と右上の角D(172,36)への基準対角線 */
          svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + h) + '" y2="' + (oy - h) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
          svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + h) + '" y2="' + (oy + h) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
          svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox - h) + '" y2="' + (oy + h) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';

          /* 正方形2（Oを中心に斜めに25°回転した角P・Q） */
          /* Oから右辺上の点P(172, 130)と下辺上の点Q(78, 164)：O->Pは(64,30)、90°時計回りすると(-30,64) → Q=(78,164)！ */
          const px = ox + h, py = oy + 30;
          const qx = ox - 30, qy = oy + h;

          /* 重なり部分のうち、右下△O C Q 側（固定） */
          svg += '<polygon points="' + ox + "," + oy + " " + (ox + h) + "," + (oy + h) + " " + qx + "," + qy + '" fill="#dbeafe" fill-opacity="0.7" stroke="#1976d2" stroke-width="1.8" />';
          /* 回転させる三角形：△O D' P（右辺の残り △O P C の上ではなく、はみ出た△O P C を90°回転して左下へ！） */
          /* 実際には：固定領域＝△O C P (右下上側)、回転領域＝△O Q B側ではなく、重なり四角形 O-P-C-Q = △O-P-C + △O-C-Q */
          /* △O-P-Cの代わりに、△O-P-D(上側)と△O-Q-C(左側)が合同！ → △O-D-P? いや、O=(0,0), 右下C=(h,h), 左下B=(-h,h), 右上D=(h,-h) */
          /* P=(h, 30) は辺DC上、Q=(-30, h) は辺BC上。このとき90°回転すると (x,y)->(-y,x) で D(h,-h)->C(h,h), P(h,30)->(-30,h)=Q！ */
          /* つまり △O P C を90°回すと (-30,h)=Q, (-h,h)=B → △O Q B と合同！ */
          /* 逆に △O B Q（左下）を -90°回転、または △O C P（右）を +90°回転すると △O B Q にぴったり重なり、元の四角形 O-P-C-Q がちょうど △O-C-B（正方形の1/4）に変身！ */
          svg += '<polygon points="' + ox + "," + oy + " " + (ox - h) + "," + (oy + h) + " " + qx + "," + qy + '" fill="#fef3c7" fill-opacity="0.5" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 2" />';
          svg += '<g transform="rotate(' + curDeg + " " + ox + " " + oy + ')">' +
            '<polygon points="' + ox + "," + oy + " " + px + "," + py + " " + (ox + h) + "," + (oy + h) + '" fill="#fb923c" fill-opacity="0.82" stroke="#c2410c" stroke-width="2" />' +
            "</g>";
          svg += '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
          svg += '<text x="' + (ox - 14) + '" y="' + (oy - 8) + '" font-size="13" font-weight="bold" fill="#dc2626">O</text>';

          /* 右側に解説カード */
          svg += '<rect x="196" y="30" width="150" height="140" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          svg += '<text x="271" y="56" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">中心Oで90°回転！</text>';
          if (curDeg >= 88) {
            svg += '<text x="271" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">ぴったり重なった！</text>';
            svg += '<text x="271" y="116" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e40af">重なり ＝ 正方形の 1/4</text>';
            svg += '<text x="271" y="138" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e40af">2辺の和 ＝ ちょうど1辺！</text>';
          } else {
            svg += '<text x="271" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">いま ' + curDeg + "° 回転中</text>";
            svg += '<text x="271" y="122" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">90°まで回して</text>';
            svg += '<text x="271" y="142" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">重なるか確かめよう！</text>';
          }

          metrics =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">回転の中心<strong>中心 O</strong></div>' +
            '<div class="lab-metric-pill is-highlight">回転角<strong>' + curDeg + "° / 90°</strong></div>" +
            '<div class="lab-metric-pill">変身後<strong>' + (curDeg >= 88 ? "正方形の1/4！" : "回してみよう") + "</strong></div>" +
            "</div>";
        } else {
          /* ②正三角形の60°回転合同（△ABCと△DCE：Cを中心に△BCDを時計回り60°回転→△ACEに一致！） */
          const deg = Math.PI / 180;
          const cx = 148, cy = 166;
          const L1 = 84, L2 = 122;
          const B = { x: cx - L1, y: cy };
          const A = { x: cx - L1 / 2, y: cy - L1 * Math.sqrt(3) / 2 };
          const E = { x: cx + L2, y: cy };
          const D = { x: cx + L2 / 2, y: cy - L2 * Math.sqrt(3) / 2 };

          /* 2つの正三角形 */
          svg += '<polygon points="' + B.x + "," + B.y + " " + cx + "," + cy + " " + A.x.toFixed(1) + "," + A.y.toFixed(1) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" />';
          svg += '<polygon points="' + cx + "," + cy + " " + E.x + "," + E.y + " " + D.x.toFixed(1) + "," + D.y.toFixed(1) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" />';

          /* ターゲット △ACE（青点線） */
          svg += '<polygon points="' + A.x.toFixed(1) + "," + A.y.toFixed(1) + " " + cx + "," + cy + " " + E.x + "," + E.y + '" fill="#dbeafe" fill-opacity="0.45" stroke="#1976d2" stroke-width="2" stroke-dasharray="4 3" />';

          /* 回転させる △BCD（オレンジ）: Cを中心に時計回り curDeg° 回転すると △ACE に完全一致！ */
          svg += '<g transform="rotate(' + curDeg + " " + cx + " " + cy + ')">' +
            '<polygon points="' + B.x + "," + B.y + " " + cx + "," + cy + " " + D.x.toFixed(1) + "," + D.y.toFixed(1) + '" fill="#fb923c" fill-opacity="0.72" stroke="#c2410c" stroke-width="2.2" />' +
            "</g>";

          svg += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
          svg += '<text x="' + (B.x - 12) + '" y="' + (B.y + 4) + '" font-size="12" font-weight="bold" fill="#0f172a">B</text>';
          svg += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">C（回転の中心）</text>';
          svg += '<text x="' + (E.x + 12) + '" y="' + (E.y + 4) + '" font-size="12" font-weight="bold" fill="#0f172a">E</text>';
          svg += '<text x="' + (A.x - 10).toFixed(1) + '" y="' + (A.y - 6).toFixed(1) + '" font-size="12" font-weight="bold" fill="#0f172a">A</text>';
          svg += '<text x="' + D.x.toFixed(1) + '" y="' + (D.y - 8).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">D</text>';
          svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="' + (curDeg >= 58 ? "#dc2626" : "#1e40af") + '">' +
            (curDeg >= 58 ? "60°回転で △BCD と △ACE が完全一致（交わる角も60°！）" : "点Cを中心に △BCD を60°回してみよう！") + "</text>";

          metrics =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">回転の中心<strong>頂点 C</strong></div>' +
            '<div class="lab-metric-pill is-highlight">回転角<strong>' + curDeg + "° / 60°</strong></div>" +
            '<div class="lab-metric-pill">BDとAEの交角<strong>' + (curDeg >= 58 ? "60° / 120°" : "？°") + "</strong></div>" +
            "</div>";
        }
        svg += "</svg>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          metrics +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "rot90" ? "is-active" : "") + '" data-exp-set="mode:rot90">① 正方形（90°回転）</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "rot60" ? "is-active" : "") + '" data-exp-set="mode:rot60">② 正三角形（60°回転）</button>' +
          "</div>" +
          '<label class="lab-slider-wrap"><span>回転させる</span>' +
          '<input type="range" class="lab-slider" data-exp-slider="deg" min="0" max="' + maxDeg + '" value="' + curDeg + '" />' +
          "</label>" +
          "</div>"
        );
      },
      mission: {
        prompt: "90°回転で重なる合同な三角形を見つけるため、中心Oと右下の角Cを結ぼう",
        hint: "正方形の中心Oと、右下の角Cを結ぶ対角線の半分を引いてみよう。",
        okMsg: "バッチリ！中心Oから角へ線を引くと、90°回転で重なる合同な三角形ペアが一気に見えるよ。",
        nodes: [
          { id: "O", label: "O（中心）", x: 180, y: 102, labelDx: -14, labelDy: -12 },
          { id: "C", label: "C", x: 244, y: 166, labelDx: 14, labelDy: 14 },
          { id: "P", label: "P", x: 244, y: 132, labelDx: 14 },
          { id: "Q", label: "Q", x: 150, y: 166, labelDy: 20 }
        ],
        targetPair: ["O", "C"],
        renderBg: function (solved) {
          let s = '<rect x="116" y="38" width="128" height="128" fill="#f8fafc" stroke="#0f2942" stroke-width="2" />';
          s += '<polygon points="180,102 244,132 244,166 150,166" fill="#fed7aa" fill-opacity="0.7" stroke="#ea580c" stroke-width="1.8" />';
          if (solved) {
            s += '<line x1="180" y1="102" x2="116" y2="166" stroke="#1976d2" stroke-width="2" stroke-dasharray="4 3" />';
            s += '<text x="294" y="114" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">90°回転で一致！</text>';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 13：マス目の斜め線と「風車」
       ------------------------------------------------------------------ */
    {
      id: "lab_grid_pinwheel",
      group: "grade5",
      num: 13,
      title: "マス目の斜め線と「風車」",
      shortTitle: "マス目の斜め線・風車",
      intro: "マス目の斜めの線は長さを測れなくても、同じ直角三角形を4枚「風車」のように並べて大きな正方形を作ると、三平方の定理を使わずに面積が求まります。また、マス目を横に足すと45°の直角二等辺三角形が見つかります。",
      cues: [
        "正方形を並べたマス目の中に斜めの線が引かれているとき",
        "斜めに傾いた正方形の面積を求めるとき",
        "マス目の中の2本の斜め線が交わる角度（45°など）を求めるとき"
      ],
      rule: "合言葉：斜めの線を見たら「直角三角形で囲む（風車）」か「マス目を足して45°」を作ろう！",
      defaultState: { mode: "pinwheel", active: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "pinwheel";
        const active = Boolean(st.active);

        let svg = '<svg class="geo-svg" viewBox="0 0 360 202" role="img" aria-label="マス目の斜め線と風車の実験">';
        svg += '<rect x="1" y="1" width="358" height="200" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        if (mode === "pinwheel") {
          /* 1:2の直角三角形4枚（風車）で 1辺10cm(斜辺) の大正方形＝中央1マス＋三角形4枚＝5マス！ */
          /* 外側の斜め大正方形（1辺=134）をマス目風車として描画：外枠 (34,26)〜(184,176) 1辺150、3:1で分割(50と100) */
          const x0 = 34, y0 = 26, S = 150, a = 50, b = 100;
          const p1 = [x0 + a, y0], p2 = [x0 + S, y0 + a], p3 = [x0 + b, y0 + S], p4 = [x0, y0 + b];

          /* 元の斜め正方形 */
          svg += '<polygon points="' + p1[0] + "," + p1[1] + " " + p2[0] + "," + p2[1] + " " + p3[0] + "," + p3[1] + " " + p4[0] + "," + p4[1] + '" fill="#dbeafe" fill-opacity="0.72" stroke="#1976d2" stroke-width="2.4" />';

          if (active) {
            /* 4隅の同じ直角三角形（1:2の風車）をオレンジで囲む！ */
            svg += '<polygon points="' + x0 + "," + y0 + " " + p1[0] + "," + p1[1] + " " + p4[0] + "," + p4[1] + '" fill="#fed7aa" fill-opacity="0.78" stroke="#ea580c" stroke-width="1.8" />';
            svg += '<polygon points="' + (x0 + S) + "," + y0 + " " + p2[0] + "," + p2[1] + " " + p1[0] + "," + p1[1] + '" fill="#fed7aa" fill-opacity="0.78" stroke="#ea580c" stroke-width="1.8" />';
            svg += '<polygon points="' + (x0 + S) + "," + (y0 + S) + " " + p3[0] + "," + p3[1] + " " + p2[0] + "," + p2[1] + '" fill="#fed7aa" fill-opacity="0.78" stroke="#ea580c" stroke-width="1.8" />';
            svg += '<polygon points="' + x0 + "," + (y0 + S) + " " + p4[0] + "," + p4[1] + " " + p3[0] + "," + p3[1] + '" fill="#fed7aa" fill-opacity="0.78" stroke="#ea580c" stroke-width="1.8" />';
            svg += '<rect x="' + x0 + '" y="' + y0 + '" width="' + S + '" height="' + S + '" fill="none" stroke="#0f2942" stroke-width="2.2" />';
            svg += '<text x="' + (x0 + a / 2) + '" y="' + (y0 - 6) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">2cm</text>';
            svg += '<text x="' + (x0 + a + b / 2) + '" y="' + (y0 - 6) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">4cm</text>';
          } else {
            svg += '<text x="' + (x0 + S / 2) + '" y="' + (y0 + S / 2 + 5) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">斜めの正方形</text>';
          }

          /* 右側カード */
          svg += '<rect x="200" y="28" width="146" height="144" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          if (active) {
            svg += '<text x="273" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">大正方形 − 風車4枚！</text>';
            svg += '<text x="273" y="76" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">大正方形 ＝ 6×6 ＝ 36</text>';
            svg += '<text x="273" y="98" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">三角形1枚 ＝ 2×4÷2 ＝ 4</text>';
            svg += '<line x1="212" y1="110" x2="334" y2="110" stroke="#e2e8f0" stroke-width="1.5" />';
            svg += '<text x="273" y="132" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1d4ed8">36 − 4×4 ＝ 20 cm²</text>';
            svg += '<text x="273" y="156" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">斜めの長さ不要で解ける！</text>';
          } else {
            svg += '<text x="273" y="72" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">斜めの1辺が</text>';
            svg += '<text x="273" y="94" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">わからない正方形</text>';
            svg += '<text x="273" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">外から風車で囲もう！</text>';
          }
        } else {
          /* ② 正方形3マスの交角45°（算数星人第3問タイプ）：下にマス目を足すと直角二等辺三角形！ */
          const gx = 36, gy = 34, cell = 56;
          /* 上段3マス（元の図） */
          for (let i = 0; i < 3; i++) {
            svg += '<rect x="' + (gx + i * cell) + '" y="' + gy + '" width="' + cell + '" height="' + cell + '" fill="#ffffff" stroke="#0f2942" stroke-width="1.8" />';
          }
          /* 斜め線1：(0,1)->(3,0)、斜め線2：(1,0)->(3,1) */
          svg += '<line x1="' + gx + '" y1="' + (gy + cell) + '" x2="' + (gx + 3 * cell) + '" y2="' + gy + '" stroke="#1976d2" stroke-width="2.4" />';
          svg += '<line x1="' + (gx + cell) + '" y1="' + gy + '" x2="' + (gx + 3 * cell) + '" y2="' + (gy + cell) + '" stroke="#0f2942" stroke-width="2.2" />';

          if (active) {
            /* 下段にマス目を足し、線2を平行移動して (0,1)->(2,2) と結ぶと (0,1)-(3,0)-(2,2)?
               厳密：ベクトル(3,-1) と (2,1) のなす角：内積 6-1=5, 外積 3+2=5 → ちょうど45°！
               点P=(0,1), 点Q=(3,0), 点R=(2,2) とすると、PQ=(3,-1), PR=(2,1), RQ=(1,-2)。
               PR・RQ = 2-2 = 0 かつ |PR| = |RQ| = sqrt(5)！よって △PRQ は角R＝90°の直角二等辺三角形で、角P＝45°！ */
            for (let i = 0; i < 3; i++) {
              svg += '<rect x="' + (gx + i * cell) + '" y="' + (gy + cell) + '" width="' + cell + '" height="' + cell + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />';
            }
            const P = [gx, gy + cell];
            const Q = [gx + 3 * cell, gy];
            const R = [gx + 2 * cell, gy + 2 * cell];
            svg += '<polygon points="' + P[0] + "," + P[1] + " " + Q[0] + "," + Q[1] + " " + R[0] + "," + R[1] + '" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2.4" />';
            svg += '<text x="' + (P[0] + 40) + '" y="' + (P[1] + 4) + '" font-size="13" font-weight="bold" fill="#dc2626">45°！</text>';
            svg += '<text x="' + (R[0] - 4) + '" y="' + (R[1] - 12) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">90°</text>';
          } else {
            svg += '<text x="' + (gx + cell * 1.4) + '" y="' + (gy + 32) + '" font-size="13" font-weight="bold" fill="#dc2626">x ＝ ？°</text>';
          }

          /* 右側カード */
          svg += '<rect x="218" y="34" width="128" height="128" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          if (active) {
            svg += '<text x="282" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">下にマス目を足す！</text>';
            svg += '<text x="282" y="86" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">1×2 の直角三角形が</text>';
            svg += '<text x="282" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">90°でくっついて</text>';
            svg += '<text x="282" y="130" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">直角二等辺三角形！</text>';
            svg += '<text x="282" y="150" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">だから x ＝ 45°！</text>';
          } else {
            svg += '<text x="282" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">3マスの斜め線</text>';
            svg += '<text x="282" y="102" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">角度が書いてないのに</text>';
            svg += '<text x="282" y="122" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">x がわかる秘密は？</text>';
          }
        }
        svg += "</svg>";

        const btnLabel = mode === "pinwheel"
          ? (active ? "もとに戻す" : "直角三角形4枚（風車）で囲む！")
          : (active ? "もとに戻す" : "下にマス目を足して45°を発見！");

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "pinwheel" ? "is-active" : "") + '" data-exp-set="mode:pinwheel">① 風車で囲む</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "grid45" ? "is-active" : "") + '" data-exp-set="mode:grid45">② マス目を足して45°</button>' +
          "</div>" +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn is-active" data-exp-set="active:' + (active ? "0" : "1") + '">' + btnLabel + "</button>" +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "斜め線ABを斜辺とする直角三角形を作るため、左上の角Pから点Bへ線を引こう",
        hint: "左上のマス目の角Pと、左下の点Bをまっすぐ結んで外枠を作ってみよう。",
        okMsg: "大正解！斜めの線を外側からまっすぐ囲んで直角三角形（風車）を作れば、三平方の定理なしで面積が出せるよ。",
        nodes: [
          { id: "P", label: "P（外枠の角）", x: 112, y: 36, labelDy: -10 },
          { id: "A", label: "A", x: 162, y: 36, labelDy: -10 },
          { id: "B", label: "B", x: 112, y: 126, labelDx: -16 },
          { id: "C", label: "C", x: 202, y: 176, labelDy: 18 },
          { id: "D", label: "D", x: 252, y: 86, labelDx: 16 }
        ],
        targetPair: ["P", "B"],
        renderBg: function (solved) {
          let s = '<polygon points="162,36 252,86 202,176 112,126" fill="#dbeafe" fill-opacity="0.65" stroke="#1976d2" stroke-width="2.2" />';
          s += '<line x1="112" y1="36" x2="162" y2="36" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3" />';
          if (solved) {
            s += '<polygon points="112,36 162,36 112,126" fill="#fed7aa" fill-opacity="0.7" />';
            s += '<rect x="112" y="36" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6" />';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 14：底辺比と面積比
       ------------------------------------------------------------------ */
    {
      id: "lab_base_ratio",
      group: "grade5",
      num: 14,
      title: "底辺比と面積比",
      shortTitle: "底辺比と面積比",
      intro: "高さが同じ2つの三角形は、底辺の長さの比がそのまま面積の比になります（底辺が2：3なら面積も2：3）。また、台形に対角線を2本引くと、等積変形の仕組みで左右の三角形の面積はいつでも同じになります。",
      cues: [
        "三角形の底辺が「2cmと3cm」「1：4」のように区切られているとき",
        "全体の面積から、細かく区切られた三角形の面積を求めるとき",
        "台形に対角線が2本引かれているとき（左右の羽は同じ面積！）"
      ],
      rule: "合言葉：高さが同じなら「底辺比 ＝ 面積比」！ 台形の対角線は「左右の羽がいつも同じ面積」！",
      defaultState: { mode: "ratio", leftPart: 2, showWings: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "ratio";
        const leftPart = Number(st.leftPart) || 2;
        const rightPart = 6 - leftPart;
        const showWings = Boolean(st.showWings);

        let svg = '<svg class="geo-svg" viewBox="0 0 360 198" role="img" aria-label="底辺比と面積比の実験">';
        svg += '<rect x="1" y="1" width="358" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        let metrics = "";
        if (mode === "ratio") {
          /* 底辺合計6（長さ240px: 60..300）、全体面積30cm² */
          const bx = 60, cx = 300, by = 152, ax = 154, ay = 36;
          const px = bx + (240 * leftPart) / 6;
          const leftArea = leftPart * 5;
          const rightArea = rightPart * 5;

          svg += '<polygon points="' + ax + "," + ay + " " + bx + "," + by + " " + px + "," + by + '" fill="#93c5fd" fill-opacity="0.7" stroke="#1976d2" stroke-width="2" />';
          svg += '<polygon points="' + ax + "," + ay + " " + px + "," + by + " " + cx + "," + by + '" fill="#fdba74" fill-opacity="0.7" stroke="#ea580c" stroke-width="2" />';
          /* 目盛り点 */
          for (let i = 1; i < 6; i++) {
            const mx = bx + (240 * i) / 6;
            svg += '<line x1="' + mx + '" y1="' + (by - 4) + '" x2="' + mx + '" y2="' + (by + 4) + '" stroke="#475569" stroke-width="1.5" />';
          }
          svg += '<circle cx="' + px + '" cy="' + by + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
          svg += '<text x="' + ((bx + px) / 2) + '" y="' + (by + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">底辺 ' + leftPart + "</text>";
          svg += '<text x="' + ((px + cx) / 2) + '" y="' + (by + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">底辺 ' + rightPart + "</text>";
          svg += '<text x="' + ((bx + px + ax) / 3).toFixed(1) + '" y="126" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">' + leftArea + "cm²</text>";
          svg += '<text x="' + ((px + cx + ax) / 3).toFixed(1) + '" y="126" text-anchor="middle" font-size="13" font-weight="bold" fill="#9a3412">' + rightArea + "cm²</text>";
          svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">全体 30 cm²（高さが同じだから、底辺比がそのまま面積比！）</text>';

          metrics =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">底辺の比<strong>' + leftPart + " ： " + rightPart + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">左の面積<strong>' + leftArea + " cm²</strong></div>" +
            '<div class="lab-metric-pill is-highlight">右の面積<strong>' + rightArea + " cm²</strong></div>" +
            "</div>";
        } else {
          /* ② 台形の対角線（左右の羽が常に等しい） */
          /* 上底(110,44)-(230,44), 下底(62,154)-(298,154), 対角線交点O */
          const A = [110, 44], D = [230, 44], B = [62, 154], C = [298, 154];
          /* 交点 t = 120 / (120+236) = 120/356 = 0.337 */
          const t = 120 / 356;
          const O = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t];

          svg += '<polygon points="' + A + " " + D + " " + C + " " + B + '" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
          if (showWings) {
            /* 左右の羽 △ABO と △DCO を同じオレンジで強調！ */
            svg += '<polygon points="' + A + " " + B + " " + O[0].toFixed(1) + "," + O[1].toFixed(1) + '" fill="#fb923c" fill-opacity="0.78" stroke="#c2410c" stroke-width="2" />';
            svg += '<polygon points="' + D + " " + C + " " + O[0].toFixed(1) + "," + O[1].toFixed(1) + '" fill="#fb923c" fill-opacity="0.78" stroke="#c2410c" stroke-width="2" />';
            svg += '<polygon points="' + B + " " + C + " " + O[0].toFixed(1) + "," + O[1].toFixed(1) + '" fill="#dbeafe" fill-opacity="0.55" />';
            svg += '<text x="118" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="#9a3412">左の羽</text>';
            svg += '<text x="234" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="#9a3412">右の羽</text>';
            svg += '<text x="180" y="138" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e40af">共通の△OBCを引く！</text>';
            svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">△ABC ＝ △DBC（等積変形）→ 左右の羽は必ず同じ面積！</text>';
          } else {
            svg += '<text x="180" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">台形に対角線を2本引いて、左右の三角形を比べよう</text>';
          }
          svg += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="#0f2942" stroke-width="1.8" />';
          svg += '<line x1="' + D[0] + '" y1="' + D[1] + '" x2="' + B[0] + '" y2="' + B[1] + '" stroke="#0f2942" stroke-width="1.8" />';

          metrics =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">上下の辺<strong>平行</strong></div>' +
            '<div class="lab-metric-pill is-highlight">左右の羽<strong>' + (showWings ? "いつも同じ！" : "？") + "</strong></div>" +
            '<div class="lab-metric-pill">理由<strong>等積変形</strong></div>' +
            "</div>";
        }
        svg += "</svg>";

        const ctrl = mode === "ratio"
          ? '<label class="lab-slider-wrap"><span>区切りを動かす</span>' +
            '<input type="range" class="lab-slider" data-exp-slider="leftPart" min="1" max="5" step="1" value="' + leftPart + '" />' +
            "</label>"
          : '<div class="lab-control-row"><button type="button" class="lab-action-btn is-active" data-exp-set="showWings:' + (showWings ? "0" : "1") + '">' +
            (showWings ? "もとに戻す" : "左右の羽を光らせる！") + "</button></div>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          metrics +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "ratio" ? "is-active" : "") + '" data-exp-set="mode:ratio">① 底辺比スライダー</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "trapezoid" ? "is-active" : "") + '" data-exp-set="mode:trapezoid">② 台形の左右の羽</button>' +
          "</div>" + ctrl + "</div>"
        );
      },
      mission: {
        prompt: "底辺が 1：2 に区切られた点Pを使って面積を分ける線を引こう",
        hint: "てっぺんの頂点Aと、底辺BC上の区切り点Pを結んでみよう。",
        okMsg: "大正解！頂点Aと点Pを結ぶと、左と右の面積がそのまま底辺比どおり 1：2 に分かれるよ。",
        nodes: [
          { id: "A", label: "A", x: 162, y: 34, labelDy: -10 },
          { id: "B", label: "B", x: 66, y: 158, labelDx: -14 },
          { id: "P", label: "P（1：2）", x: 146, y: 158, labelDy: 22 },
          { id: "C", label: "C", x: 306, y: 158, labelDx: 14 }
        ],
        targetPair: ["A", "P"],
        renderBg: function (solved) {
          let s = '<polygon points="162,34 66,158 306,158" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
          if (solved) {
            s += '<polygon points="162,34 66,158 146,158" fill="#93c5fd" fill-opacity="0.65" />';
            s += '<polygon points="162,34 146,158 306,158" fill="#fed7aa" fill-opacity="0.65" />';
            s += '<text x="122" y="136" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">面積 1</text>';
            s += '<text x="214" y="136" text-anchor="middle" font-size="12" font-weight="bold" fill="#9a3412">面積 2</text>';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 15：ピラミッドと砂時計（相似と面積比）
       ------------------------------------------------------------------ */
    {
      id: "lab_similarity",
      group: "grade5",
      num: 15,
      title: "ピラミッドと砂時計",
      shortTitle: "ピラミッドと砂時計",
      intro: "平行な2本の線があると、形がまったく同じで大きさだけ違う「ピラミッド型」や「砂時計型」ができます。辺の長さが2倍・3倍になると、中に入る小さい三角形の個数（面積）は「2×2＝4倍」「3×3＝9倍」に増えます。",
      cues: [
        "平行四辺形・長方形・台形の中に斜めの線や交点があるとき",
        "三角形の中に、底辺と平行な線が引かれているとき",
        "同じ形の正三角形が横に並んでいるとき"
      ],
      rule: "合言葉：平行線を見たら「ピラミッド（A型）」と「砂時計（X型）」を探せ！ 辺が2倍なら面積は2×2＝4倍！",
      defaultState: { mode: "pyramid", scale: 2 },
      renderExperiment: function (st) {
        const mode = st.mode || "pyramid";
        const scale = Number(st.scale) || 2; /* 2 or 3 */

        let svg = '<svg class="geo-svg" viewBox="0 0 360 202" role="img" aria-label="ピラミッドと砂時計の実験">';
        svg += '<rect x="1" y="1" width="358" height="200" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        let metrics = "";
        if (mode === "pyramid") {
          /* ピラミッド型：小さい正三角形が scale^2 個（4個 or 9個）ぴったり敷き詰められる！ */
          const ax = 114, ay = 26, H = 144, W = 162;
          const bx = ax - W / 2, by = ay + H;
          const cx = ax + W / 2, cy = ay + H;

          /* 外枠大三角形 */
          svg += '<polygon points="' + ax + "," + ay + " " + bx + "," + by + " " + cx + "," + cy + '" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';

          /* 敷き詰めグリッド線（小学生でも「4個」「9個」を目で数えられる！） */
          for (let r = 1; r < scale; r++) {
            const y = ay + (H * r) / scale;
            const lx = ax - ((W / 2) * r) / scale;
            const rx = ax + ((W / 2) * r) / scale;
            svg += '<line x1="' + lx.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + (r === 1 ? "#dc2626" : "#94a3b8") + '" stroke-width="' + (r === 1 ? "2.4" : "1.3") + '" />';
            /* 斜めグリッド線（左下がり＆右下がり） */
            const bxR = bx + (W * r) / scale;
            svg += '<line x1="' + rx.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + bxR.toFixed(1) + '" y2="' + by + '" stroke="#cbd5e1" stroke-width="1.2" />';
            const bxL = cx - (W * r) / scale;
            svg += '<line x1="' + lx.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + bxL.toFixed(1) + '" y2="' + by + '" stroke="#cbd5e1" stroke-width="1.2" />';
          }
          /* てっぺんの1個を青強調 */
          const y1 = ay + H / scale;
          const lx1 = ax - (W / 2) / scale;
          const rx1 = ax + (W / 2) / scale;
          svg += '<polygon points="' + ax + "," + ay + " " + lx1.toFixed(1) + "," + y1.toFixed(1) + " " + rx1.toFixed(1) + "," + y1.toFixed(1) + '" fill="#93c5fd" fill-opacity="0.75" stroke="#1976d2" stroke-width="2" />';

          /* 右側カード */
          svg += '<rect x="206" y="28" width="140" height="144" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          svg += '<text x="276" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">ピラミッド型（A型）</text>';
          svg += '<text x="276" y="80" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">辺の比 ＝ 1 ： ' + scale + "</text>";
          svg += '<line x1="218" y1="94" x2="334" y2="94" stroke="#e2e8f0" stroke-width="1.5" />';
          svg += '<text x="276" y="116" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">小さい三角形を数えると…</text>';
          svg += '<text x="276" y="140" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">面積比 ＝ 1 ： ' + (scale * scale) + "！</text>";
          svg += '<text x="276" y="160" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">（' + scale + " × " + scale + " 個入るよ）</text>";

          metrics =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">辺の比<strong>1 ： ' + scale + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">面積の比<strong>1 ： ' + (scale * scale) + "</strong></div>" +
            '<div class="lab-metric-pill">残りの台形<strong>' + (scale * scale - 1) + " 個分</strong></div>" +
            "</div>";
        } else {
          /* 砂時計型（X型）：上底1、下底scale */
          const topY = 34, botY = 166;
          const midY = topY + (botY - topY) * (1 / (1 + scale));
          const cx = 114;
          const topW = scale === 2 ? 64 : 48;
          const botW = topW * scale;
          const A = [cx - topW / 2, topY], B = [cx + topW / 2, topY];
          const C = [cx - botW / 2, botY], D = [cx + botW / 2, botY];
          const O = [cx, midY];

          svg += '<line x1="16" y1="' + topY + '" x2="212" y2="' + topY + '" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3" />';
          svg += '<line x1="16" y1="' + botY + '" x2="212" y2="' + botY + '" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3" />';
          svg += '<polygon points="' + A + " " + B + " " + O[0] + "," + O[1].toFixed(1) + '" fill="#93c5fd" fill-opacity="0.72" stroke="#1976d2" stroke-width="2" />';
          svg += '<polygon points="' + C + " " + D + " " + O[0] + "," + O[1].toFixed(1) + '" fill="#fdba74" fill-opacity="0.72" stroke="#ea580c" stroke-width="2" />';
          svg += '<text x="' + cx + '" y="' + (topY - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">上底 1</text>';
          svg += '<text x="' + cx + '" y="' + (botY + 18) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">下底 ' + scale + "</text>";

          svg += '<rect x="218" y="34" width="128" height="132" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          svg += '<text x="282" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">砂時計型（X型）</text>';
          svg += '<text x="282" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">ななめの辺も</text>';
          svg += '<text x="282" y="108" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">ぜんぶ 1 ： ' + scale + "！</text>";
          svg += '<text x="282" y="140" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">面積比 1 ： ' + (scale * scale) + "</text>";

          metrics =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">上底：下底<strong>1 ： ' + scale + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">斜めの辺比<strong>1 ： ' + scale + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">面積比<strong>1 ： ' + (scale * scale) + "</strong></div>" +
            "</div>";
        }
        svg += "</svg>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          metrics +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "pyramid" ? "is-active" : "") + '" data-exp-set="mode:pyramid">① ピラミッド（A型）</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "hourglass" ? "is-active" : "") + '" data-exp-set="mode:hourglass">② 砂時計（X型）</button>' +
          "</div>" +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (scale === 2 ? "is-active" : "") + '" data-exp-set="scale:2">辺の比 1：2（面積1：4）</button>' +
          '<button type="button" class="lab-action-btn ' + (scale === 3 ? "is-active" : "") + '" data-exp-set="scale:3">辺の比 1：3（面積1：9）</button>' +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "平行四辺形の中に「砂時計」を作るため、斜めの線を上の辺の延長点Pまで伸ばそう",
        hint: "右の辺上の点Eから、上の辺ADをまっすぐ伸ばした先にある点Pへ線を引いてみよう。",
        okMsg: "完璧！辺を外へ伸ばして平行線と交わらせると、大きな砂時計（X型）が出現して辺の比が一発でわかるよ。",
        nodes: [
          { id: "A", label: "A", x: 96, y: 46, labelDy: -10 },
          { id: "D", label: "D", x: 220, y: 46, labelDy: -10 },
          { id: "P", label: "P（延長点）", x: 294, y: 46, labelDy: -10 },
          { id: "E", label: "E", x: 204, y: 102, labelDx: 16 },
          { id: "B", label: "B", x: 64, y: 162, labelDy: 20 }
        ],
        targetPairs: [["E", "P"], ["B", "P"]],
        renderBg: function (solved) {
          let s = '<polygon points="96,46 220,46 188,162 64,162" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
          s += '<line x1="220" y1="46" x2="294" y2="46" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3" />';
          s += '<line x1="64" y1="162" x2="204" y2="102" stroke="#1976d2" stroke-width="2.4" />';
          if (solved) {
            s += '<polygon points="220,46 294,46 204,102" fill="#fed7aa" fill-opacity="0.7" />';
            s += '<polygon points="64,162 188,162 204,102" fill="#93c5fd" fill-opacity="0.55" />';
          }
          return s;
        }
      }
    }
  ];

  global.ZukeiLabModules = global.ZukeiLabModules.concat(LABS_GRADE5);
})(window);
