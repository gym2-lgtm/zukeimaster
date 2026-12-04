/* ==========================================================================
   data/labs_basic.js
   図解マスター：図形実験室 タブ① 基本（Lab 1〜5）
   - Lab 1：等積変形と底辺分け
   - Lab 2：直角二等辺三角形の攻略
   - Lab 3：30°の秘密（鏡写し ＆ 2:1から30°の逆発見）
   - Lab 4：円の中心ビーム
   - Lab 5：正多角形のケーキカット
   ========================================================================== */

(function (global) {
  "use strict";

  global.ZukeiLabModules = global.ZukeiLabModules || [];

  const LABS_BASIC = [
    /* ------------------------------------------------------------------
       Lab 1：等積変形と底辺分け
       ------------------------------------------------------------------ */
    {
      id: "lab_equal_area",
      group: "basic",
      num: 1,
      title: "等積変形と底辺分け",
      shortTitle: "等積変形と底辺分け",
      intro: "三角形の面積は「底辺 × 高さ ÷ 2」で決まります。そのため、平行な2本の線の間や、一直線上に同じ長さの底辺が並んでいるときは、形が細長く変わっても高さが変わらず、面積はまったく同じになります。",
      cues: [
        "平行な2本の線があるとき",
        "一直線上に「同じ長さの底辺」が並んでいるとき",
        "辺のちょうど真ん中の点（中点）があるとき"
      ],
      rule: "合言葉：底辺の長さと高さが同じなら、どんなに形が変わっても面積はまったく同じ！",
      defaultState: { mode: "slide", tx: 172 },
      renderExperiment: function (st) {
        const mode = st.mode || "slide";
        const tx = typeof st.tx === "number" ? st.tx : 172;
        const topY = 48, baseY = 156, bx = 104, cx = 240, mx = 172;

        let svg = '<svg class="geo-svg" viewBox="0 0 360 192" role="img" aria-label="等積変形と底辺分けの実験">';
        svg += '<rect x="1" y="1" width="358" height="190" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
        svg += '<text x="16" y="20" font-size="11" font-weight="bold" fill="#64748b">平行な線（どこに動かしても高さは 6 cm のまま！）</text>';
        svg += '<line x1="16" y1="' + topY + '" x2="344" y2="' + topY + '" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4" />';
        svg += '<line x1="16" y1="' + baseY + '" x2="344" y2="' + baseY + '" stroke="#94a3b8" stroke-width="2" />';

        if (mode === "slide") {
          if (tx < bx) {
            svg += '<line x1="' + tx + '" y1="' + baseY + '" x2="' + bx + '" y2="' + baseY + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" />';
          } else if (tx > cx) {
            svg += '<line x1="' + cx + '" y1="' + baseY + '" x2="' + tx + '" y2="' + baseY + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" />';
          }
          svg += '<polygon points="' + tx + "," + topY + " " + bx + "," + baseY + " " + cx + "," + baseY + '" fill="#93c5fd" fill-opacity="0.6" stroke="#1976d2" stroke-width="2.2" />';
          svg += '<line x1="' + tx + '" y1="' + topY + '" x2="' + tx + '" y2="' + baseY + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3" />';
          svg += '<rect x="' + (tx > 300 ? tx - 9 : tx) + '" y="' + (baseY - 9) + '" width="9" height="9" fill="none" stroke="#dc2626" stroke-width="1.5" />';
          svg += '<text x="' + (tx > 250 ? tx - 62 : tx + 8) + '" y="' + ((topY + baseY) / 2) + '" font-size="12" font-weight="bold" fill="#dc2626">高さ 6cm</text>';
          svg += '<line x1="' + bx + '" y1="' + baseY + '" x2="' + cx + '" y2="' + baseY + '" stroke="#0f2942" stroke-width="3.5" />';
          svg += '<text x="' + mx + '" y="' + (baseY + 20) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f2942">底辺 8 cm（固定）</text>';
        } else {
          svg += '<polygon points="' + tx + "," + topY + " " + bx + "," + baseY + " " + mx + "," + baseY + '" fill="#93c5fd" fill-opacity="0.65" stroke="#1976d2" stroke-width="2" />';
          svg += '<polygon points="' + tx + "," + topY + " " + mx + "," + baseY + " " + cx + "," + baseY + '" fill="#fdba74" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" />';
          svg += '<line x1="' + tx + '" y1="' + topY + '" x2="' + tx + '" y2="' + baseY + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" />';
          svg += '<circle cx="' + mx + '" cy="' + baseY + '" r="4" fill="#0f2942" />';
          svg += '<line x1="138" y1="' + (baseY - 5) + '" x2="138" y2="' + (baseY + 5) + '" stroke="#dc2626" stroke-width="2.5" />';
          svg += '<line x1="206" y1="' + (baseY - 5) + '" x2="206" y2="' + (baseY + 5) + '" stroke="#dc2626" stroke-width="2.5" />';
          svg += '<text x="132" y="' + (baseY + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">左 4cm (12cm²)</text>';
          svg += '<text x="216" y="' + (baseY + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">右 4cm (12cm²)</text>';
        }

        svg += '<circle cx="' + tx + '" cy="' + topY + '" r="6" fill="#1976d2" stroke="#ffffff" stroke-width="2" />';
        svg += '<text x="' + tx + '" y="' + (topY - 10) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">A</text>';
        svg += "</svg>";

        const metrics = mode === "slide"
          ? '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">底辺<strong>8 cm</strong></div>' +
            '<div class="lab-metric-pill">高さ<strong>6 cm</strong></div>' +
            '<div class="lab-metric-pill is-highlight">面積<strong>24 cm²</strong></div>' +
            "</div>"
          : '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">左の面積<strong>12 cm²</strong></div>' +
            '<div class="lab-metric-pill">右の面積<strong>12 cm²</strong></div>' +
            '<div class="lab-metric-pill is-highlight">形が違っても<strong>ずっと同じ</strong></div>' +
            "</div>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          metrics +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "slide" ? "is-active" : "") + '" data-exp-set="mode:slide">① 平行線でスライド</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "split" ? "is-active" : "") + '" data-exp-set="mode:split">② 底辺を半分に分ける</button>' +
          "</div>" +
          '<label class="lab-slider-wrap"><span>てっぺんAを動かす</span>' +
          '<input type="range" class="lab-slider" data-exp-slider="tx" min="34" max="326" value="' + tx + '" />' +
          "</label>" +
          "</div>"
        );
      },
      mission: {
        prompt: "三角形ABCの面積を「半分」に分ける線を引こう",
        hint: "てっぺん（頂点A）と、下の辺BCの「ちょうど真ん中の点M」を結んでみよう。",
        okMsg: "大正解！底辺が半分（BM＝MC）で高さが同じだから、左右の面積がピッタリ半分になるよ。",
        nodes: [
          { id: "A", label: "A", x: 142, y: 34 },
          { id: "B", label: "B", x: 64, y: 158 },
          { id: "C", label: "C", x: 296, y: 158 },
          { id: "M", label: "M（真ん中）", x: 180, y: 158, labelDy: 22 },
          { id: "N", label: "N", x: 103, y: 96, labelDx: -16 }
        ],
        targetPair: ["A", "M"],
        renderBg: function (solved) {
          let s = '<polygon points="142,34 64,158 296,158" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
          if (solved) {
            s += '<polygon points="142,34 64,158 180,158" fill="#dbeafe" fill-opacity="0.7" />';
            s += '<polygon points="142,34 180,158 296,158" fill="#fed7aa" fill-opacity="0.7" />';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 2：直角二等辺三角形の攻略
       ------------------------------------------------------------------ */
    {
      id: "lab_iso_right",
      group: "basic",
      num: 2,
      title: "直角二等辺三角形の攻略",
      shortTitle: "直角二等辺三角形",
      intro: "直角二等辺三角形は、正方形を対角線で半分にした「45°・45°・90°」の特別な形です。同じものを4枚くっつけると一番長い辺（斜辺）を1辺とする正方形になるため、斜辺の長さだけで面積がわかります。",
      cues: [
        "45°の角があるとき",
        "正方形を対角線で半分にした三角形が出たとき",
        "直角をはさむ2辺がわからず、一番長い辺（斜辺）だけわかるとき"
      ],
      rule: "合言葉：直角二等辺三角形は「4枚集めると1辺＝斜辺の正方形」！面積 ＝ 斜辺 × 斜辺 ÷ 4（高さは斜辺の半分）。",
      defaultState: { mode: "combine", count: 1, cut: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "combine";
        const count = Number(st.count) || 1;
        const cut = Boolean(st.cut);

        let svg = '<svg class="geo-svg" viewBox="0 0 360 198" role="img" aria-label="直角二等辺三角形の攻略実験">';
        svg += '<rect x="1" y="1" width="358" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        if (mode === "combine") {
          const cx = 180, cy = 98, d = 66;
          const x1 = cx - d, x2 = cx + d, y1 = cy - d, y2 = cy + d;
          svg += '<rect x="' + x1 + '" y="' + y1 + '" width="' + (d * 2) + '" height="' + (d * 2) +
            '" fill="none" stroke="' + (count === 4 ? "#0f2942" : "#cbd5e1") + '" stroke-width="' + (count === 4 ? "2.4" : "1.4") +
            '"' + (count === 4 ? "" : ' stroke-dasharray="5 4"') + " />";
          svg += '<polygon points="' + cx + "," + cy + " " + x1 + "," + y2 + " " + x2 + "," + y2 + '" fill="#93c5fd" fill-opacity="0.75" stroke="#1976d2" stroke-width="2" />';
          if (count >= 2) {
            svg += '<polygon points="' + cx + "," + cy + " " + x2 + "," + y2 + " " + x2 + "," + y1 + '" fill="#bfdbfe" fill-opacity="0.75" stroke="#1976d2" stroke-width="2" />';
          }
          if (count >= 4) {
            svg += '<polygon points="' + cx + "," + cy + " " + x2 + "," + y1 + " " + x1 + "," + y1 + '" fill="#fed7aa" fill-opacity="0.75" stroke="#ea580c" stroke-width="2" />';
            svg += '<polygon points="' + cx + "," + cy + " " + x1 + "," + y1 + " " + x1 + "," + y2 + '" fill="#fde68a" fill-opacity="0.75" stroke="#d97706" stroke-width="2" />';
          }
          svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f2942" />';
          svg += '<text x="' + cx + '" y="' + (y2 + 19) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f2942">一番長い辺（斜辺）＝ 6 cm</text>';
          if (count === 4) {
            svg += '<text x="' + (x2 + 10) + '" y="' + (cy + 4) + '" font-size="13" font-weight="bold" fill="#dc2626">6 cm</text>';
            svg += '<text x="' + cx + '" y="' + (y1 - 8) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">1辺 6 cm の正方形が完成！</text>';
          } else {
            svg += '<text x="' + cx + '" y="' + (cy + 36) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">90°・45°・45°</text>';
          }
        } else {
          const ax = 180, ay = 46, bx = 90, by = 136, cx2 = 270;
          svg += '<polygon points="' + ax + "," + ay + " " + bx + "," + by + " " + cx2 + "," + by + '" fill="#dbeafe" stroke="#1976d2" stroke-width="2.2" />';
          svg += '<text x="' + (bx + 26) + '" y="' + (by - 8) + '" font-size="12" font-weight="bold" fill="#1e40af">45°</text>';
          svg += '<text x="' + (cx2 - 44) + '" y="' + (by - 8) + '" font-size="12" font-weight="bold" fill="#1e40af">45°</text>';
          if (cut) {
            svg += '<line x1="' + ax + '" y1="' + ay + '" x2="' + ax + '" y2="' + by + '" stroke="#dc2626" stroke-width="2.8" />';
            svg += '<rect x="' + (ax - 10) + '" y="' + (by - 10) + '" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.6" />';
            svg += '<text x="' + (ax - 24) + '" y="' + (ay + 30) + '" font-size="12" font-weight="bold" fill="#dc2626">45°</text>';
            svg += '<text x="' + (ax + 10) + '" y="' + (ay + 54) + '" font-size="13" font-weight="bold" fill="#dc2626">高さ 3cm！</text>';
            svg += '<text x="135" y="' + (by + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">3 cm</text>';
            svg += '<text x="225" y="' + (by + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">3 cm</text>';
          } else {
            svg += '<text x="180" y="' + (by + 22) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f2942">底辺（斜辺）＝ 6 cm</text>';
          }
          svg += '<text x="180" y="26" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">' +
            (cut ? "まっぷたつに割ると45°・45°・90° → 底辺の半分＝高さ！" : "直角から下にまっすぐ線を下ろしてみよう") + "</text>";
        }
        svg += "</svg>";

        const metrics = mode === "combine"
          ? '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">いまの枚数<strong>' + count + " 枚</strong></div>" +
            '<div class="lab-metric-pill">正方形の面積<strong>' + (count === 4 ? "36 cm²" : "？") + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">1枚分（÷4）<strong>' + (count === 4 ? "9 cm²" : "4枚合体") + "</strong></div>" +
            "</div>"
          : '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">底辺（斜辺）<strong>6 cm</strong></div>' +
            '<div class="lab-metric-pill">高さ（半分）<strong>' + (cut ? "3 cm" : "？") + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">面積<strong>' + (cut ? "9 cm²" : "？") + "</strong></div>" +
            "</div>";

        const btns = mode === "combine"
          ? '<div class="lab-control-row">' +
            '<button type="button" class="lab-action-btn ' + (count === 1 ? "is-active" : "") + '" data-exp-set="count:1">1枚</button>' +
            '<button type="button" class="lab-action-btn ' + (count === 2 ? "is-active" : "") + '" data-exp-set="count:2">2枚</button>' +
            '<button type="button" class="lab-action-btn ' + (count === 4 ? "is-active" : "") + '" data-exp-set="count:4">4枚合体で正方形！</button>' +
            "</div>"
          : '<div class="lab-control-row">' +
            '<button type="button" class="lab-action-btn ' + (!cut ? "is-active" : "") + '" data-exp-set="cut:0">もとに戻す</button>' +
            '<button type="button" class="lab-action-btn ' + (cut ? "is-active" : "") + '" data-exp-set="cut:1">直角から垂線を下ろす！</button>' +
            "</div>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          metrics +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "combine" ? "is-active" : "") + '" data-exp-set="mode:combine">方法① 4枚合体</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "cut" ? "is-active" : "") + '" data-exp-set="mode:cut">方法② まっぷたつ</button>' +
          "</div>" + btns + "</div>"
        );
      },
      mission: {
        prompt: "斜辺BCに対する「高さの線」を引こう",
        hint: "直角の頂点Aから、斜辺BCの「ちょうど真ん中の点M」へまっすぐ下ろしてみよう。",
        okMsg: "完璧！45°・45°・90°の小さい三角形が2つできて、高さAMも斜辺の半分（3cm）になるよ。",
        nodes: [
          { id: "A", label: "A（90°）", x: 180, y: 42, labelDy: -14 },
          { id: "B", label: "B（45°）", x: 74, y: 148, labelDx: -14, labelDy: 20 },
          { id: "C", label: "C（45°）", x: 286, y: 148, labelDx: 14, labelDy: 20 },
          { id: "M", label: "M（真ん中）", x: 180, y: 148, labelDy: 22 }
        ],
        targetPair: ["A", "M"],
        renderBg: function (solved) {
          let s = '<polygon points="180,42 74,148 286,148" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
          if (solved) {
            s += '<rect x="166" y="134" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="1.8" />';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 3：30°の秘密（鏡写し ＆ 2:1から30°・60°の逆発見）
       ------------------------------------------------------------------ */
    {
      id: "lab_deg30",
      group: "basic",
      num: 3,
      title: "30°の秘密",
      shortTitle: "30°の秘密",
      intro: "30°の角をもつ三角形は、同じ形を鏡写しにくっつけると「30°＋30°＝60°」の正三角形になるため、高さは必ず「ななめの辺（半径）の半分」になります。逆に、直角三角形の辺が「2：1（半分）」になっていたら、角度は必ず30°・60°です。",
      cues: [
        "30°や150°の角があるとき",
        "中心角90°のおうぎ形を3等分したとき（90°÷3＝30°）",
        "折り返しなどで、直角三角形の短い辺が斜辺のちょうど半分（2：1）になったとき"
      ],
      rule: "合言葉：30°なら「高さ＝斜辺の半分」！ 逆に「2：1の直角三角形」を見たら、角は30°・60°！",
      defaultState: { mode: "angle_to_len", mirrored: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "angle_to_len";
        const mirrored = Boolean(st.mirrored);
        const ox = 36, oy = 114, R = 156;
        const px = ox + R * Math.cos(Math.PI / 6);
        const py = oy - R / 2;
        const p2y = oy + R / 2;
        const ax = ox + R;

        let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="30度の秘密実験">';
        svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        if (mode === "angle_to_len") {
          svg += '<path d="M ' + ax + " " + oy + " A " + R + " " + R + " 0 0 0 " + px.toFixed(1) + " " + py + '" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';
          svg += '<polygon points="' + ox + "," + oy + " " + ax + "," + oy + " " + px.toFixed(1) + "," + py + '" fill="#dbeafe" fill-opacity="0.7" stroke="#1976d2" stroke-width="2.2" />';
          svg += '<line x1="' + px.toFixed(1) + '" y1="' + py + '" x2="' + px.toFixed(1) + '" y2="' + oy + '" stroke="#dc2626" stroke-width="2.5" />';
          svg += '<rect x="' + (px - 10).toFixed(1) + '" y="' + (oy - 10) + '" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.5" />';
          svg += '<text x="' + (ox + 34) + '" y="' + (oy - 7) + '" font-size="13" font-weight="bold" fill="#1d4ed8">30°</text>';
          svg += '<text x="86" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">半径 12cm</text>';

          if (mirrored) {
            svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + oy + " " + px.toFixed(1) + "," + p2y + '" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3" />';
            svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + py + " " + px.toFixed(1) + "," + p2y + '" fill="none" stroke="#dc2626" stroke-width="2.6" />';
            svg += '<text x="' + (ox + 34) + '" y="' + (oy + 18) + '" font-size="12" font-weight="bold" fill="#c2410c">30°</text>';
            svg += '<text x="128" y="' + (oy - 7) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">12cm</text>';

            svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + py + '" x2="224" y2="' + py + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
            svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + p2y + '" x2="224" y2="' + p2y + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
            svg += '<path d="M 222 ' + py + " L 228 " + py + " L 228 " + p2y + " L 222 " + p2y + '" fill="none" stroke="#dc2626" stroke-width="2" />';
            svg += '<line x1="222" y1="' + oy + '" x2="228" y2="' + oy + '" stroke="#dc2626" stroke-width="2" />';

            svg += '<text x="236" y="' + (oy - 34) + '" font-size="13" font-weight="bold" fill="#1d4ed8">半分 ＝ 6cm！</text>';
            svg += '<text x="236" y="' + (oy + 4) + '" font-size="12.5" font-weight="bold" fill="#dc2626">ぜんぶで 12cm</text>';
            svg += '<text x="236" y="' + (oy + 42) + '" font-size="12.5" font-weight="bold" fill="#c2410c">半分 ＝ 6cm</text>';
            svg += '<text x="180" y="214" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">30°＋30°＝60° → 1辺12cmの正三角形！</text>';
          } else {
            svg += '<text x="114" y="' + (oy + 22) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">底辺 OA ＝ 12cm</text>';
            svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + py + '" x2="218" y2="' + py + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
            svg += '<text x="224" y="' + (oy - 34) + '" font-size="13" font-weight="bold" fill="#dc2626">高さ PH ＝ ？cm</text>';
          }
          svg += '<text x="' + (ox - 16) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">O</text>';
          svg += '<text x="' + (ax + 10) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
          svg += '<text x="' + px.toFixed(1) + '" y="' + (py - 8) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">P</text>';
        } else {
          /* 逆発見モード：2:1の直角三角形を鏡写しすると正三角形 → 30°・60°が確定！ */
          svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + oy + " " + px.toFixed(1) + "," + py + '" fill="#dbeafe" fill-opacity="0.7" stroke="#1976d2" stroke-width="2.2" />';
          svg += '<rect x="' + (px - 10).toFixed(1) + '" y="' + (oy - 10) + '" width="10" height="10" fill="none" stroke="#1976d2" stroke-width="1.5" />';
          svg += '<text x="86" y="60" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f2942">斜辺 10cm（2）</text>';

          if (mirrored) {
            svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + oy + " " + px.toFixed(1) + "," + p2y + '" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3" />';
            svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + py + " " + px.toFixed(1) + "," + p2y + '" fill="none" stroke="#dc2626" stroke-width="2.6" />';
            svg += '<text x="86" y="170" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">斜辺 10cm</text>';
            svg += '<text x="' + (ox + 34) + '" y="' + (oy - 7) + '" font-size="13" font-weight="bold" fill="#dc2626">30°！</text>';
            svg += '<text x="' + (px - 26) + '" y="' + (py + 28) + '" font-size="12.5" font-weight="bold" fill="#dc2626">60°</text>';
            svg += '<text x="190" y="' + (oy - 32) + '" font-size="12" font-weight="bold" fill="#1d4ed8">5cm</text>';
            svg += '<text x="190" y="' + (oy + 42) + '" font-size="12" font-weight="bold" fill="#c2410c">5cm</text>';
            svg += '<text x="234" y="' + (oy + 4) + '" font-size="12.5" font-weight="bold" fill="#dc2626">合わせて 10cm！</text>';
            svg += '<text x="180" y="214" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">3辺すべて10cmの正三角形 → 元の角は 30° と 60°！</text>';
          } else {
            svg += '<text x="' + (ox + 34) + '" y="' + (oy - 7) + '" font-size="13" font-weight="bold" fill="#dc2626">？°</text>';
            svg += '<text x="184" y="' + (oy - 32) + '" font-size="12.5" font-weight="bold" fill="#1d4ed8">短い辺 5cm（1）</text>';
            svg += '<text x="180" y="170" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">斜辺10cm・短い辺5cm（ちょうど半分）の直角三角形</text>';
          }
        }
        svg += "</svg>";

        const metrics = mode === "angle_to_len"
          ? '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">底辺 OA<strong>12 cm</strong></div>' +
            '<div class="lab-metric-pill is-highlight">高さ PH<strong>' + (mirrored ? "6 cm" : "？") + "</strong></div>" +
            '<div class="lab-metric-pill">面積<strong>' + (mirrored ? "36 cm²" : "？") + "</strong></div>" +
            "</div>"
          : '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">辺の比<strong>2 ： 1</strong></div>' +
            '<div class="lab-metric-pill is-highlight">小さい角<strong>' + (mirrored ? "30°" : "？°") + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">もう1つの角<strong>' + (mirrored ? "60°" : "？°") + "</strong></div>" +
            "</div>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          metrics +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "angle_to_len" ? "is-active" : "") + '" data-exp-set="mode:angle_to_len">① 30°→高さ半分</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "len_to_angle" ? "is-active" : "") + '" data-exp-set="mode:len_to_angle">② 2:1→30°発見</button>' +
          "</div>" +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (!mirrored ? "is-active" : "") + '" data-exp-set="mirrored:0">もとに戻す</button>' +
          '<button type="button" class="lab-action-btn ' + (mirrored ? "is-active" : "") + '" data-exp-set="mirrored:1">下にパタンと鏡写し！</button>' +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "頂点Pから辺OAへ「高さの線」を引こう",
        hint: "点Pから、下の辺OAへ直角（90°）にぶつかる点Hまで線を引いてみよう。",
        okMsg: "大正解！ここに垂線PHを引くと正三角形の半分が現れて、高さPH ＝ 斜辺OP÷2 になるよ！",
        nodes: [
          { id: "O", label: "O", x: 58, y: 148, labelDx: -14, labelDy: 4 },
          { id: "A", label: "A", x: 298, y: 148, labelDx: 14, labelDy: 4 },
          { id: "P", label: "P", x: 266, y: 28, labelDy: -12 },
          { id: "H", label: "H", x: 266, y: 148, labelDy: 22 },
          { id: "M", label: "M", x: 178, y: 148, labelDy: 22 }
        ],
        targetPair: ["P", "H"],
        renderBg: function (solved) {
          let s = '<path d="M 298 148 A 240 240 0 0 0 266 28" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';
          s += '<polygon points="58,148 298,148 266,28" fill="#dbeafe" fill-opacity="0.5" stroke="#0f2942" stroke-width="2.2" />';
          s += '<text x="104" y="140" font-size="13" font-weight="bold" fill="#1d4ed8">30°</text>';
          if (solved) {
            s += '<rect x="251" y="133" width="15" height="15" fill="none" stroke="#dc2626" stroke-width="1.8" />';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 4：円の中心ビーム
       ------------------------------------------------------------------ */
    {
      id: "lab_center_beam",
      group: "basic",
      num: 4,
      title: "円の中心ビーム",
      shortTitle: "円の中心ビーム",
      intro: "円の中心からフチ（円周）までの長さは、どこに線を引いてもすべて同じ「半径」です。そのため、フチの上にある点と中心を結ぶだけで、同じ長さの辺がそろった二等辺三角形や正三角形が浮かび上がります。",
      cues: [
        "円やおうぎ形のフチ（円周）の上に点があるとき",
        "円どうしが交わっている交点があるとき",
        "折り返した点が円周の上に重なったとき"
      ],
      rule: "合言葉：円のフチに点を見つけたら、迷わず「中心Oからビーム」！すべて同じ長さ（半径）になるよ。",
      defaultState: { beam: 0 },
      renderExperiment: function (st) {
        const beam = Boolean(st.beam);
        const ox = 278, oy = 172, R = 132, deg = Math.PI / 180;
        function polar(a) { return { x: ox + R * Math.cos(a * deg), y: oy + R * Math.sin(a * deg) }; }
        const A = polar(-90), P = polar(-120), Q = polar(-150), B = polar(-180);

        let svg = '<svg class="geo-svg" viewBox="0 0 360 196" role="img" aria-label="円の中心ビームの実験">';
        svg += '<rect x="1" y="1" width="358" height="194" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
        svg += '<path d="M ' + ox + " " + oy + " L " + A.x.toFixed(1) + " " + A.y.toFixed(1) + " A " + R + " " + R + " 0 0 0 " + B.x.toFixed(1) + " " + B.y.toFixed(1) + ' Z" fill="#f8fafc" stroke="#0f2942" stroke-width="2" />';
        svg += '<polyline points="' + A.x.toFixed(1) + "," + A.y.toFixed(1) + " " + P.x.toFixed(1) + "," + P.y.toFixed(1) + " " + Q.x.toFixed(1) + "," + Q.y.toFixed(1) + " " + B.x.toFixed(1) + "," + B.y.toFixed(1) + '" fill="none" stroke="#475569" stroke-width="1.8" />';

        if (beam) {
          svg += '<polygon points="' + ox + "," + oy + " " + A.x.toFixed(1) + "," + A.y.toFixed(1) + " " + P.x.toFixed(1) + "," + P.y.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.65" />';
          svg += '<polygon points="' + ox + "," + oy + " " + P.x.toFixed(1) + "," + P.y.toFixed(1) + " " + Q.x.toFixed(1) + "," + Q.y.toFixed(1) + '" fill="#fed7aa" fill-opacity="0.55" />';
          svg += '<polygon points="' + ox + "," + oy + " " + Q.x.toFixed(1) + "," + Q.y.toFixed(1) + " " + B.x.toFixed(1) + "," + B.y.toFixed(1) + '" fill="#dcfce7" fill-opacity="0.65" />';
          svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + P.x.toFixed(1) + '" y2="' + P.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
          svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + Q.x.toFixed(1) + '" y2="' + Q.y.toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" />';
          [A, P, Q, B].forEach(function (pt) {
            svg += '<circle cx="' + ((ox + pt.x) / 2).toFixed(1) + '" cy="' + ((oy + pt.y) / 2).toFixed(1) + '" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
          });
          svg += '<text x="14" y="34" font-size="12" font-weight="bold" fill="#dc2626">4本すべて同じ半径！</text>';
          svg += '<text x="14" y="54" font-size="12" font-weight="bold" fill="#1e40af">→ 同じ二等辺三角形が</text>';
          svg += '<text x="26" y="72" font-size="12" font-weight="bold" fill="#1e40af">3つ出現！</text>';
        } else {
          svg += '<text x="14" y="34" font-size="12" font-weight="bold" fill="#475569">フチの上に点P・Qがあるよ</text>';
          svg += '<text x="14" y="54" font-size="12" font-weight="bold" fill="#1d4ed8">中心Oからビームを</text>';
          svg += '<text x="14" y="72" font-size="12" font-weight="bold" fill="#1d4ed8">引いてみよう！</text>';
        }

        svg += '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="#1976d2" />';
        svg += '<circle cx="' + P.x.toFixed(1) + '" cy="' + P.y.toFixed(1) + '" r="5" fill="#ea580c" />';
        svg += '<circle cx="' + Q.x.toFixed(1) + '" cy="' + Q.y.toFixed(1) + '" r="5" fill="#ea580c" />';
        svg += '<text x="' + (ox + 10) + '" y="' + (oy + 6) + '" font-size="13" font-weight="bold" fill="#0f172a">O</text>';
        svg += '<text x="' + (A.x + 10) + '" y="' + (A.y + 4) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
        svg += '<text x="' + (P.x - 14) + '" y="' + (P.y - 6) + '" font-size="13" font-weight="bold" fill="#c2410c">P</text>';
        svg += '<text x="' + (Q.x - 16) + '" y="' + (Q.y - 4) + '" font-size="13" font-weight="bold" fill="#c2410c">Q</text>';
        svg += '<text x="' + (B.x - 16) + '" y="' + (B.y + 6) + '" font-size="13" font-weight="bold" fill="#0f172a">B</text>';
        svg += "</svg>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (!beam ? "is-active" : "") + '" data-exp-set="beam:0">ビーム前</button>' +
          '<button type="button" class="lab-action-btn ' + (beam ? "is-active" : "") + '" data-exp-set="beam:1">中心OからP・Qへビーム！</button>' +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "二等辺三角形を作る「中心ビーム」を1本引こう",
        hint: "円の中心Oと、円周（フチ）の上にある点Pを結んでみよう。",
        okMsg: "ナイスビーム！OA＝OP＝OB がすべて同じ半径になって、二等辺三角形が見えてきたね！",
        nodes: [
          { id: "O", label: "O（中心）", x: 264, y: 162, labelDx: 12, labelDy: 20 },
          { id: "A", label: "A", x: 264, y: 30, labelDx: 14 },
          { id: "B", label: "B", x: 132, y: 162, labelDx: -16 },
          { id: "P", label: "P", x: 171, y: 69, labelDx: -14, labelDy: -8 },
          { id: "M", label: "M", x: 198, y: 96, labelDx: 12, labelDy: 14 }
        ],
        targetPair: ["O", "P"],
        renderBg: function () {
          return (
            '<path d="M 264 162 L 264 30 A 132 132 0 0 0 132 162 Z" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />' +
            '<line x1="264" y1="30" x2="171" y2="69" stroke="#475569" stroke-width="1.6" />' +
            '<line x1="171" y1="69" x2="132" y2="162" stroke="#475569" stroke-width="1.6" />'
          );
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 5：正多角形のケーキカット
       ------------------------------------------------------------------ */
    {
      id: "lab_cake_cut",
      group: "basic",
      num: 5,
      title: "正多角形のケーキカット",
      shortTitle: "ケーキカット",
      intro: "正六角形や正八角形などの正多角形は、すべての辺と角が同じです。中心から各頂点へ線を引くと、まったく同じ形の三角形にきれいに等分できるため、「1切れ分 × 個数」で面積を考えられます。",
      cues: [
        "正六角形・正八角形・正十二角形が出てきたとき",
        "全体の面積だけ書いてあって、辺の長さが書いていないとき",
        "対角線がたくさん引かれた正多角形の面積を聞かれたとき"
      ],
      rule: "合言葉：正◯角形は中心から「ケーキカット」！ぜんぶ同じ三角形に分けて「1切れ分 × 個数」で数えよう。",
      defaultState: { sides: 6, cut: 0 },
      renderExperiment: function (st) {
        const sides = Number(st.sides) || 6;
        const cut = Boolean(st.cut);
        const cx = 108, cy = 100, R = 76, deg = Math.PI / 180;
        const pts = [];
        for (let i = 0; i < sides; i++) {
          const a = (-90 + (360 / sides) * i) * deg;
          pts.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
        }
        const polyStr = pts.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
        const centerAngle = 360 / sides;
        const noteLine =
          sides === 6 ? "→ 正三角形が 6 個！" :
          sides === 8 ? "→ 45°の三角形が 8 個！" :
          "→ Lab 3の30°が使える！";

        let svg = '<svg class="geo-svg" viewBox="0 0 360 200" role="img" aria-label="正多角形のケーキカット実験">';
        svg += '<rect x="1" y="1" width="358" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
        svg += '<polygon points="' + polyStr + '" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

        if (cut) {
          svg += '<polygon points="' + cx + "," + cy + " " + pts[0].x.toFixed(1) + "," + pts[0].y.toFixed(1) + " " + pts[1].x.toFixed(1) + "," + pts[1].y.toFixed(1) + '" fill="#93c5fd" fill-opacity="0.72" />';
          for (let i = 0; i < sides; i++) {
            svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pts[i].x.toFixed(1) + '" y2="' + pts[i].y.toFixed(1) + '" stroke="#1976d2" stroke-width="1.6" stroke-dasharray="4 3" />';
          }
          svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1976d2" />';
        }

        svg += '<rect x="198" y="34" width="148" height="132" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
        if (cut) {
          svg += '<text x="272" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f2942">正' + sides + "角形 ＝ " + sides + "等分</text>";
          svg += '<text x="272" y="84" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">1切れの中心角</text>';
          svg += '<text x="272" y="108" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8">360° ÷ ' + sides + " ＝ " + centerAngle + "°</text>";
          svg += '<line x1="212" y1="122" x2="332" y2="122" stroke="#e2e8f0" stroke-width="1.5" />';
          svg += '<text x="272" y="144" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#c2410c">' + noteLine + "</text>";
        } else {
          svg += '<text x="272" y="86" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f2942">正' + sides + "角形</text>";
          svg += '<text x="272" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">下のボタンで</text>';
          svg += '<text x="272" y="132" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">中心からカット！</text>';
        }
        svg += "</svg>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          '<div class="lab-metrics-strip">' +
          '<div class="lab-metric-pill">かたち<strong>正' + sides + "角形</strong></div>" +
          '<div class="lab-metric-pill">等分数<strong>' + (cut ? sides + " 切れ" : "カット前") + "</strong></div>" +
          '<div class="lab-metric-pill is-highlight">1切れの中心角<strong>' + (cut ? centerAngle + "°" : "？") + "</strong></div>" +
          "</div>" +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (sides === 6 ? "is-active" : "") + '" data-exp-set="sides:6">正六角形</button>' +
          '<button type="button" class="lab-action-btn ' + (sides === 8 ? "is-active" : "") + '" data-exp-set="sides:8">正八角形</button>' +
          '<button type="button" class="lab-action-btn ' + (sides === 12 ? "is-active" : "") + '" data-exp-set="sides:12">正十二角形</button>' +
          "</div>" +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (cut ? "is-active" : "") + '" data-exp-set="cut:' + (cut ? "0" : "1") + '">' +
          (cut ? "カット線をもどす" : "中心からケーキカット！") + "</button>" +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "正八角形をちょうど半分に分ける「直径」を引こう",
        hint: "一番上の頂点Aと、中心Oを通ってちょうど反対側にある頂点Eを結んでみよう。",
        okMsg: "正解！直径AEを引くと左半分がちょうど4切れ分（全体の半分）になるよ。",
        nodes: [
          { id: "A", label: "A", x: 180, y: 24, labelDy: -8 },
          { id: "C", label: "C", x: 102, y: 102, labelDx: -16 },
          { id: "D", label: "D", x: 125, y: 157, labelDx: -16, labelDy: 12 },
          { id: "E", label: "E", x: 180, y: 180, labelDy: 18 },
          { id: "G", label: "G", x: 258, y: 102, labelDx: 16 }
        ],
        targetPair: ["A", "E"],
        renderBg: function () {
          const cx = 180, cy = 102, R = 78, deg = Math.PI / 180;
          const pts = [];
          for (let i = 0; i < 8; i++) {
            const a = (-90 - 45 * i) * deg;
            pts.push((cx + R * Math.cos(a)).toFixed(1) + "," + (cy + R * Math.sin(a)).toFixed(1));
          }
          return '<polygon points="' + pts.join(" ") + '" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" /><circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#94a3b8" />';
        }
      }
    }
  ];

  global.ZukeiLabModules = global.ZukeiLabModules.concat(LABS_BASIC);
})(window);
