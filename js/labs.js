/* ==========================================================================
   js/labs.js
   図解マスター：触って納得！図形実験室（全6ラボ・レイアウト修正版）
   ========================================================================== */

(function (global) {
  "use strict";

  let activeLab = null;
  let activeStep = 0;
  let labCallbacks = {};

  /* 各ラボ内のインタラクティブ状態 */
  let expState = {};
  let missionSelectedNode = null;
  let missionSolved = false;
  let missionErrorMsg = "";
  let labFoldRaf = null;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ----------------------------------------------------------------------
     全6ラボの定義データ
     ---------------------------------------------------------------------- */
  const LABS = [
    {
      id: "lab_equal_area",
      num: 1,
      title: "等積変形と底辺分け",
      shortTitle: "等積変形・底辺分け",
      desc: "形が細長くなっても、底辺と高さが同じなら面積は同じ！",
      cues: [
        "平行な2本の線があるとき",
        "一直線上に「同じ長さの底辺」が並んでいるとき",
        "辺のちょうど真ん中の点（中点）があるとき"
      ],
      rule: "合言葉：底辺の長さと高さが同じなら、どんなに形が変わっても面積はまったく同じ！",
      mission: {
        prompt: "三角形ABCの面積をちょうど半分に分ける補助線を引こう！（2つの点を選択）",
        hint: "てっぺん（頂点A）と、下の辺BCの「ちょうど真ん中の点」を結んでみよう。",
        okMsg: "大正解！底辺が半分（BM＝MC）で高さが同じだから、左右の面積がピッタリ半分になるよ。",
        nodes: [
          { id: "A", label: "A", x: 142, y: 34 },
          { id: "B", label: "B", x: 64, y: 158 },
          { id: "C", label: "C", x: 296, y: 158 },
          { id: "M", label: "M（真ん中）", x: 180, y: 158, labelDy: 22 },
          { id: "N", label: "N", x: 103, y: 96, labelDx: -16 }
        ],
        targetPair: ["A", "M"]
      }
    },
    {
      id: "lab_iso_right",
      num: 2,
      title: "直角二等辺三角形の攻略",
      shortTitle: "直角二等辺三角形",
      desc: "一番長い辺（斜辺）だけで面積を出す「4枚合体」と「高さ半分」",
      cues: [
        "45°の角があるとき",
        "正方形を対角線で半分にした三角形が出たとき",
        "直角をはさむ2辺がわからず、一番長い辺（斜辺）だけわかるとき"
      ],
      rule: "合言葉：直角二等辺三角形は「4枚集めると1辺＝斜辺の正方形」！面積 ＝ 斜辺 × 斜辺 ÷ 4（高さは斜辺の半分）。",
      mission: {
        prompt: "斜辺BC（6cm）が底辺のときの『高さの線』を引こう！（2つの点を選択）",
        hint: "直角の頂点Aから、斜辺BCの「ちょうど真ん中の点M」へまっすぐ下ろしてみよう。",
        okMsg: "完璧！45°・45°・90°の小さい三角形が2つできて、高さAMも斜辺の半分（3cm）になるよ。",
        nodes: [
          { id: "A", label: "A（90°）", x: 180, y: 42, labelDy: -14 },
          { id: "B", label: "B（45°）", x: 74, y: 148, labelDx: -14, labelDy: 20 },
          { id: "C", label: "C（45°）", x: 286, y: 148, labelDx: 14, labelDy: 20 },
          { id: "M", label: "M（真ん中）", x: 180, y: 148, labelDy: 22 }
        ],
        targetPair: ["A", "M"]
      }
    },
    {
      id: "lab_deg30",
      num: 3,
      title: "30°の秘密（正三角形の半分）",
      shortTitle: "30°の秘密",
      desc: "30°の三角形を鏡写しにすると正三角形が出現！高さ＝斜辺÷2",
      cues: [
        "30°や150°の角があるとき",
        "中心角90°のおうぎ形を3等分したとき（90°÷3＝30°）",
        "正十二角形が出てきたとき（360°÷12＝30°）"
      ],
      rule: "合言葉：30°を見たら「鏡写しで正三角形」！だから高さは必ず「半径（斜辺）の半分（÷2）」！",
      mission: {
        prompt: "30°の二等辺三角形OAPの『高さの線』を引こう！（Pから辺OAへまっすぐ下ろす2点を選択）",
        hint: "点Pから、下の辺OAへ直角（90°）にぶつかる点Hまで線を引いてみよう。",
        okMsg: "大正解！ここに垂線PHを引くと正三角形の半分が現れて、高さPH ＝ 斜辺OP÷2 になるよ！",
        nodes: [
          { id: "O", label: "O", x: 58, y: 148, labelDx: -14, labelDy: 4 },
          { id: "A", label: "A", x: 298, y: 148, labelDx: 14, labelDy: 4 },
          { id: "P", label: "P", x: 266, y: 28, labelDy: -12 },
          { id: "H", label: "H", x: 266, y: 148, labelDy: 22 },
          { id: "M", label: "M", x: 178, y: 148, labelDy: 22 }
        ],
        targetPair: ["P", "H"]
      }
    },
    {
      id: "lab_center_beam",
      num: 4,
      title: "円の「中心ビーム」",
      shortTitle: "円の中心ビーム",
      desc: "中心Oからフチの点へ線を引くと、すべて同じ半径になる！",
      cues: [
        "円やおうぎ形のフチ（円周）の上に点があるとき",
        "円どうしが交わっている交点があるとき",
        "折り返した点が円周の上に重なったとき"
      ],
      rule: "合言葉：円のフチに点を見つけたら、迷わず「中心Oからビーム」！すべて同じ長さ（半径）になるよ。",
      mission: {
        prompt: "おうぎ形OABのフチに点Pがあるよ。隠れた二等辺三角形を見つける『中心ビーム』を引こう！（2点を選択）",
        hint: "円の中心Oと、円周（フチ）の上にある点Pを結んでみよう。",
        okMsg: "ナイスビーム！OA＝OP＝OB がすべて同じ半径になって、二等辺三角形が見えてきたね！",
        nodes: [
          { id: "O", label: "O（中心）", x: 264, y: 162, labelDx: 12, labelDy: 20 },
          { id: "A", label: "A", x: 264, y: 30, labelDx: 14 },
          { id: "B", label: "B", x: 132, y: 162, labelDx: -16 },
          { id: "P", label: "P", x: 171, y: 69, labelDx: -14, labelDy: -8 },
          { id: "M", label: "M", x: 198, y: 96, labelDx: 12, labelDy: 14 }
        ],
        targetPair: ["O", "P"]
      }
    },
    {
      id: "lab_cake_cut",
      num: 5,
      title: "正多角形のケーキカット",
      shortTitle: "ケーキカット",
      desc: "正六角形・正八角形・正十二角形を中心から同じピースに分ける",
      cues: [
        "正六角形・正八角形・正十二角形が出てきたとき",
        "全体の面積だけ書いてあって、辺の長さが書いていないとき",
        "対角線がたくさん引かれた正多角形の面積を聞かれたとき"
      ],
      rule: "合言葉：正◯角形は中心から「ケーキカット」！ぜんぶ同じ三角形に分けて「1切れ分 × 個数」で数えよう。",
      mission: {
        prompt: "正八角形ABCDEFGHをちょうど半分（4切れずつ）に分ける『直径』を引こう！（Aから反対側へ2点を選択）",
        hint: "一番上の頂点Aと、中心Oを通ってちょうど反対側にある頂点Eを結んでみよう。",
        okMsg: "正解！直径AEを引くと左半分がちょうど4切れ分（全体の半分）になるよ。",
        nodes: [
          { id: "A", label: "A", x: 180, y: 24, labelDy: -8 },
          { id: "C", label: "C", x: 102, y: 102, labelDx: -16 },
          { id: "D", label: "D", x: 125, y: 157, labelDx: -16, labelDy: 12 },
          { id: "E", label: "E", x: 180, y: 180, labelDy: 18 },
          { id: "G", label: "G", x: 258, y: 102, labelDx: 16 }
        ],
        targetPair: ["A", "E"]
      }
    },
    {
      id: "lab_curve_clear",
      num: 6,
      title: "曲線の消去ワザ（引っ越し＆全体−白）",
      shortTitle: "曲線の消去ワザ",
      desc: "パタンと折り返して3.14を消す＆変な形は「全体 − 白」にする",
      cues: [
        "同じ半径のカーブ（おうぎ形）が2つ以上あるとき",
        "正方形の対角線など、左右対称の折り目があるとき",
        "そのままでは公式に当てはめられない変な形の面積を求めるとき"
      ],
      rule: "合言葉：変な形やカーブはそのまま求めない！「パタンと引っ越し」でカーブを消すか、「全体 − 白」で引き算しよう。",
      mission: {
        prompt: "正方形ABCDの中の2つのかげをピッタリ合体させる『折り目の対角線』を引こう！（2点を選択）",
        hint: "おうぎ形の中心Aから、反対側の角Cへ向かって斜めに線を引いてみよう。",
        okMsg: "バッチリ！対角線ACを折り目にしてパタンと折ると、2つの曲線が合体してキレイに消えるよ。",
        nodes: [
          { id: "A", label: "A", x: 104, y: 24, labelDx: -14 },
          { id: "D", label: "D", x: 256, y: 24, labelDx: 14 },
          { id: "C", label: "C", x: 256, y: 176, labelDx: 14 },
          { id: "B", label: "B", x: 104, y: 176, labelDx: -14 }
        ],
        targetPair: ["A", "C"]
      }
    }
  ];

  function getLabById(id) {
    return LABS.find(function (l) { return l.id === id; }) || LABS[0];
  }

  /* ----------------------------------------------------------------------
     ホーム画面の6ラボ一覧描画
     ---------------------------------------------------------------------- */
  function renderHomeGrid(member, onSelectLab) {
    const gridEl = document.getElementById("home-lab-grid");
    const progEl = document.getElementById("home-lab-progress");
    if (!gridEl) return;

    const doneCount = LABS.filter(function (l) {
      return global.ZukeiStore && global.ZukeiStore.isLabDone(l.id, member);
    }).length;

    if (progEl) {
      progEl.textContent = "習得 " + doneCount + " / " + LABS.length;
      progEl.classList.toggle("is-green", doneCount === LABS.length);
    }

    gridEl.innerHTML = LABS.map(function (lab) {
      const done = global.ZukeiStore && global.ZukeiStore.isLabDone(lab.id, member);
      return (
        '<button type="button" class="lab-card-btn ' + (done ? "is-done" : "") + '" data-lab-id="' + esc(lab.id) + '">' +
        '<div class="lab-card-top">' +
        '<span class="lab-num-tag">Lab ' + lab.num + "</span>" +
        '<span class="status-pill ' + (done ? "is-green" : "") + '">' + (done ? "習得済" : "実験する") + "</span>" +
        "</div>" +
        '<span class="lab-card-name">' + esc(lab.shortTitle) + "</span>" +
        '<span class="lab-card-desc">' + esc(lab.desc) + "</span>" +
        "</button>"
      );
    }).join("");

    gridEl.onclick = function (ev) {
      const btn = ev.target.closest("button[data-lab-id]");
      if (!btn) return;
      if (typeof onSelectLab === "function") {
        onSelectLab(btn.getAttribute("data-lab-id"));
      }
    };
  }

  /* ----------------------------------------------------------------------
     各ラボのインタラクティブ実験SVG（Step 0）
     ---------------------------------------------------------------------- */
  function renderLab1Experiment() {
    const mode = expState.mode || "slide";
    const tx = typeof expState.tx === "number" ? expState.tx : 172;
    const topY = 48;
    const baseY = 156;
    const bx = 104;
    const cx = 240;
    const mx = (bx + cx) / 2;

    let svg = '<svg class="geo-svg" viewBox="0 0 360 192" role="img" aria-label="等積変形と底辺分けの実験">';
    svg += '<rect x="1" y="1" width="358" height="190" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* 上部タイトル（点Aと重ならない位置に固定） */
    svg += '<text x="16" y="20" font-size="11" font-weight="bold" fill="#64748b">平行な線（どこに動かしても高さは 6 cm のまま！）</text>';

    /* 平行な2本線 */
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
      svg += '<line x1="' + ((bx + mx) / 2) + '" y1="' + (baseY - 5) + '" x2="' + ((bx + mx) / 2) + '" y2="' + (baseY + 5) + '" stroke="#dc2626" stroke-width="2.5" />';
      svg += '<line x1="' + ((mx + cx) / 2) + '" y1="' + (baseY - 5) + '" x2="' + ((mx + cx) / 2) + '" y2="' + (baseY + 5) + '" stroke="#dc2626" stroke-width="2.5" />';
      svg += '<text x="' + ((bx + mx) / 2) + '" y="' + (baseY + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">左 4cm (12cm²)</text>';
      svg += '<text x="' + ((mx + cx) / 2) + '" y="' + (baseY + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">右 4cm (12cm²)</text>';
    }

    svg += '<circle cx="' + tx + '" cy="' + topY + '" r="6" fill="#1976d2" stroke="#ffffff" stroke-width="2" />';
    svg += '<text x="' + tx + '" y="' + (topY - 10) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">A</text>';
    svg += "</svg>";

    const metricsHtml = mode === "slide"
      ? '<div class="lab-metrics-strip">' +
        '<div class="lab-metric-pill">底辺<strong>8 cm</strong></div>' +
        '<div class="lab-metric-pill">高さ<strong>6 cm</strong></div>' +
        '<div class="lab-metric-pill is-highlight">面積（ずっと同じ！）<strong>24 cm²</strong></div>' +
        "</div>"
      : '<div class="lab-metrics-strip">' +
        '<div class="lab-metric-pill">左の面積（青）<strong>12 cm²</strong></div>' +
        '<div class="lab-metric-pill">右の面積（オレンジ）<strong>12 cm²</strong></div>' +
        '<div class="lab-metric-pill is-highlight">形が違っても<strong>ずっと同じ！</strong></div>' +
        "</div>";

    return (
      '<div class="lab-svg-stage">' + svg + "</div>" +
      metricsHtml +
      '<div class="lab-controls-box">' +
      '<div class="lab-control-row">' +
      '<button type="button" class="lab-action-btn ' + (mode === "slide" ? "is-active" : "") + '" data-exp-set="mode:slide">① 平行線でスライド</button>' +
      '<button type="button" class="lab-action-btn ' + (mode === "split" ? "is-active" : "") + '" data-exp-set="mode:split">② 底辺を半分に分ける</button>' +
      "</div>" +
      '<label class="lab-slider-wrap"><span>てっぺんAを動かす</span>' +
      '<input type="range" id="lab1-slider" class="lab-slider" min="34" max="326" value="' + tx + '" />' +
      "</label>" +
      '<p class="card-sub">スライダーを右端や左端まで動かして、すごく細長い形になっても面積が変わらないことを確かめよう！</p>' +
      "</div>"
    );
  }

  function renderLab2Experiment() {
    const mode = expState.mode || "combine";
    const count = expState.count || 1;
    const cut = Boolean(expState.cut);

    let svg = '<svg class="geo-svg" viewBox="0 0 360 198" role="img" aria-label="直角二等辺三角形の攻略実験">';
    svg += '<rect x="1" y="1" width="358" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    if (mode === "combine") {
      const cx = 180;
      const cy = 98;
      const d = 66;
      const x1 = cx - d;
      const x2 = cx + d;
      const y1 = cy - d;
      const y2 = cy + d;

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
        svg += '<text x="' + ((bx + ax) / 2) + '" y="' + (by + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">3 cm</text>';
        svg += '<text x="' + ((ax + cx2) / 2) + '" y="' + (by + 20) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">3 cm</text>';
      } else {
        svg += '<text x="180" y="' + (by + 22) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f2942">底辺（斜辺）＝ 6 cm</text>';
      }
      svg += '<text x="180" y="26" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">' +
        (cut ? "まっぷたつに割ると45°・45°・90° → 底辺の半分(3cm)＝高さ(3cm)！" : "直角から下にまっすぐ線を下ろしてみよう") + "</text>";
    }

    svg += "</svg>";

    const metricsHtml = mode === "combine"
      ? '<div class="lab-metrics-strip">' +
        '<div class="lab-metric-pill">いまの枚数<strong>' + count + " 枚</strong></div>" +
        '<div class="lab-metric-pill">正方形の面積<strong>' + (count === 4 ? "36 cm²" : "？") + "</strong></div>" +
        '<div class="lab-metric-pill is-highlight">1枚分（÷4）<strong>' + (count === 4 ? "9 cm²" : "4枚合体してみよう") + "</strong></div>" +
        "</div>"
      : '<div class="lab-metrics-strip">' +
        '<div class="lab-metric-pill">底辺（斜辺）<strong>6 cm</strong></div>' +
        '<div class="lab-metric-pill">高さ（半分）<strong>' + (cut ? "3 cm" : "？") + "</strong></div>" +
        '<div class="lab-metric-pill is-highlight">面積（6×3÷2）<strong>' + (cut ? "9 cm²" : "線を下ろそう") + "</strong></div>" +
        "</div>";

    const btnsHtml = mode === "combine"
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
      metricsHtml +
      '<div class="lab-controls-box">' +
      '<div class="lab-control-row">' +
      '<button type="button" class="lab-action-btn ' + (mode === "combine" ? "is-active" : "") + '" data-exp-set="mode:combine">方法① 4枚合体</button>' +
      '<button type="button" class="lab-action-btn ' + (mode === "cut" ? "is-active" : "") + '" data-exp-set="mode:cut">方法② まっぷたつ</button>' +
      "</div>" +
      btnsHtml +
      "</div>"
    );
  }

  /* Lab 3：三角形を左寄せ＋右側に専用寸法スペースを設けて文字かぶりを完全解消 */
  function renderLab3Experiment() {
    const mirrored = Boolean(expState.mirrored);
    const ox = 36;
    const oy = 114;
    const R = 156;
    const px = ox + R * Math.cos(Math.PI / 6); /* 171.1 */
    const py = oy - R / 2; /* 36 */
    const p2y = oy + R / 2; /* 192 */
    const ax = ox + R; /* 192 */

    let svg = '<svg class="geo-svg" viewBox="0 0 360 226" role="img" aria-label="30度の鏡写し実験">';
    svg += '<rect x="1" y="1" width="358" height="224" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

    /* うっすら円弧 */
    svg += '<path d="M ' + ax + " " + oy + " A " + R + " " + R + " 0 0 0 " + px.toFixed(1) + " " + py + '" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';

    /* 元の30°二等辺三角形 OAP */
    svg += '<polygon points="' + ox + "," + oy + " " + ax + "," + oy + " " + px.toFixed(1) + "," + py + '" fill="#dbeafe" fill-opacity="0.7" stroke="#1976d2" stroke-width="2.2" />';

    /* 高さの垂線 PH */
    svg += '<line x1="' + px.toFixed(1) + '" y1="' + py + '" x2="' + px.toFixed(1) + '" y2="' + oy + '" stroke="#dc2626" stroke-width="2.5" />';
    svg += '<rect x="' + (px - 10).toFixed(1) + '" y="' + (oy - 10) + '" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.5" />';

    /* 角度と長さラベル（重ならない余白位置に配置） */
    svg += '<text x="' + (ox + 34) + '" y="' + (oy - 7) + '" font-size="13" font-weight="bold" fill="#1d4ed8">30°</text>';
    svg += '<text x="86" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">半径 12cm</text>';

    if (mirrored) {
      /* 鏡写しした下の三角形（正三角形 OPP'） */
      svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + oy + " " + px.toFixed(1) + "," + p2y + '" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3" />';
      svg += '<polygon points="' + ox + "," + oy + " " + px.toFixed(1) + "," + py + " " + px.toFixed(1) + "," + p2y + '" fill="none" stroke="#dc2626" stroke-width="2.6" />';
      svg += '<text x="' + (ox + 34) + '" y="' + (oy + 18) + '" font-size="12" font-weight="bold" fill="#c2410c">30°</text>';
      svg += '<text x="128" y="' + (oy - 7) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">12cm</text>';

      /* 右側の専用寸法スペース（Aの右外側にカッコ線と3段ラベルをスッキリ配置） */
      svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + py + '" x2="224" y2="' + py + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
      svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + p2y + '" x2="224" y2="' + p2y + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
      svg += '<path d="M 222 ' + py + " L 228 " + py + " L 228 " + p2y + " L 222 " + p2y + '" fill="none" stroke="#dc2626" stroke-width="2" />';
      svg += '<line x1="222" y1="' + oy + '" x2="228" y2="' + oy + '" stroke="#dc2626" stroke-width="2" />';

      svg += '<text x="236" y="' + (oy - 34) + '" font-size="13" font-weight="bold" fill="#1d4ed8">半分 ＝ 6cm！</text>';
      svg += '<text x="236" y="' + (oy + 4) + '" font-size="12.5" font-weight="bold" fill="#dc2626">ぜんぶで 12cm</text>';
      svg += '<text x="236" y="' + (oy + 42) + '" font-size="12.5" font-weight="bold" fill="#c2410c">半分 ＝ 6cm</text>';

      /* 下部バナー（図と完全に分離） */
      svg += '<text x="180" y="214" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">30°＋30°＝60° → 1辺12cmの正三角形！</text>';
    } else {
      svg += '<text x="114" y="' + (oy + 22) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">底辺 OA ＝ 12cm</text>';
      svg += '<line x1="' + (px + 4).toFixed(1) + '" y1="' + py + '" x2="218" y2="' + py + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />';
      svg += '<text x="224" y="' + (oy - 34) + '" font-size="13" font-weight="bold" fill="#dc2626">高さ PH ＝ ？cm</text>';
    }

    svg += '<text x="' + (ox - 16) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">O</text>';
    svg += '<text x="' + (ax + 10) + '" y="' + (oy + 5) + '" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
    svg += '<text x="' + px.toFixed(1) + '" y="' + (py - 8) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">P</text>';
    svg += "</svg>";

    return (
      '<div class="lab-svg-stage">' + svg + "</div>" +
      '<div class="lab-metrics-strip">' +
      '<div class="lab-metric-pill">底辺 OA<strong>12 cm</strong></div>' +
      '<div class="lab-metric-pill is-highlight">高さ PH<strong>' + (mirrored ? "6 cm（12÷2）" : "？") + "</strong></div>" +
      '<div class="lab-metric-pill">面積<strong>' + (mirrored ? "36 cm²" : "？") + "</strong></div>" +
      "</div>" +
      '<div class="lab-controls-box">' +
      '<div class="lab-control-row">' +
      '<button type="button" class="lab-action-btn ' + (!mirrored ? "is-active" : "") + '" data-exp-set="mirrored:0">もとの30°三角形</button>' +
      '<button type="button" class="lab-action-btn ' + (mirrored ? "is-active" : "") + '" data-exp-set="mirrored:1">下にパタンと鏡写し！</button>' +
      "</div>" +
      '<p class="card-sub">' +
      (mirrored
        ? "30°＋30°＝60°で2辺が12cmだから「正三角形」に変身！右の辺も12cmなので、高さはその半分の 6cm になるよ。"
        : "ボタンを押して下にそっくり同じ三角形をくっつけてみよう。何の形になるかな？") +
      "</p></div>"
    );
  }

  /* Lab 4：おうぎ形をやや右へ寄せて左の説明文との干渉を防止 */
  function renderLab4Experiment() {
    const beam = Boolean(expState.beam);
    const ox = 278;
    const oy = 172;
    const R = 132;
    const deg = Math.PI / 180;
    function polar(a) { return { x: ox + R * Math.cos(a * deg), y: oy + R * Math.sin(a * deg) }; }
    const A = polar(-90);
    const P = polar(-120);
    const Q = polar(-150);
    const B = polar(-180);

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
        const mx = (ox + pt.x) / 2;
        const my = (oy + pt.y) / 2;
        svg += '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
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
      '<p class="card-sub">円のフチにある点と中心を結ぶと、必ず「半径」と同じ長さになり、隠れていた二等辺三角形や角度が一気に見えるようになります。</p>' +
      "</div>"
    );
  }

  /* Lab 5：左に正多角形・右に解説ボックスを分けて重なりを完全解消 */
  function renderLab5Experiment() {
    const sides = expState.sides || 6;
    const cut = Boolean(expState.cut);
    const cx = 108;
    const cy = 100;
    const R = 76;
    const deg = Math.PI / 180;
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

    /* 左側：正多角形 */
    svg += '<polygon points="' + polyStr + '" fill="#ffffff" stroke="#0f2942" stroke-width="2.2" />';

    if (cut) {
      svg += '<polygon points="' + cx + "," + cy + " " + pts[0].x.toFixed(1) + "," + pts[0].y.toFixed(1) + " " + pts[1].x.toFixed(1) + "," + pts[1].y.toFixed(1) + '" fill="#93c5fd" fill-opacity="0.72" />';
      for (let i = 0; i < sides; i++) {
        svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pts[i].x.toFixed(1) + '" y2="' + pts[i].y.toFixed(1) + '" stroke="#1976d2" stroke-width="1.6" stroke-dasharray="4 3" />';
      }
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1976d2" />';
    }

    /* 右側：独立した解説カード（図形と絶対に重ならない） */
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
  }

  function renderLab6Experiment() {
    const mode = expState.mode || "fold";
    const folded = Boolean(expState.folded);

    let svg = "";
    if (mode === "fold") {
      const L = 156;
      const e = (L / Math.SQRT2).toFixed(2);
      const tf = folded ? "rotate(45) scale(1, -1) rotate(-45)" : "rotate(45) scale(1, 1) rotate(-45)";

      svg = '<svg class="geo-svg" viewBox="-96 -18 360 198" role="img" aria-label="折り返しで曲線を消す実験">';
      svg += '<rect x="-95" y="-17" width="358" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
      svg += '<rect x="0" y="0" width="' + L + '" height="' + L + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';

      svg += '<path d="M ' + L + " 0 L " + L + " " + L + " L " + e + " " + e + " A " + L + " " + L + " 0 0 0 " + L + ' 0 Z" fill="#94a3b8" fill-opacity="0.65" stroke="#0f2942" stroke-width="1.4" />';

      svg += '<g id="lab6-fold-piece" transform="' + tf + '">' +
        '<path d="M 0 ' + e + " L " + e + " " + e + " A " + L + " " + L + " 0 0 1 0 " + L + ' Z" fill="' + (folded ? "#fb923c" : "#94a3b8") + '" fill-opacity="0.78" stroke="' + (folded ? "#c2410c" : "#0f2942") + '" stroke-width="1.6" />' +
        "</g>";

      svg += '<path d="M ' + L + " 0 A " + L + " " + L + " 0 0 1 0 " + L + '" fill="none" stroke="#0f2942" stroke-width="1.8" />';
      svg += '<line x1="0" y1="0" x2="' + L + '" y2="' + L + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3" />';
      svg += '<line x1="0" y1="' + e + '" x2="' + e + '" y2="' + e + '" stroke="#0f2942" stroke-width="1.5" />';
      svg += '<text x="-14" y="4" font-size="13" font-weight="bold" fill="#0f172a">A</text>';
      svg += '<text x="' + (L + 8) + '" y="' + (L + 4) + '" font-size="13" font-weight="bold" fill="#0f172a">C</text>';
      svg += '<text x="166" y="46" font-size="11" font-weight="bold" fill="' + (folded ? "#c2410c" : "#475569") + '">' + (folded ? "曲線が消えた！" : "カーブが2つ") + "</text>";
      svg += "</svg>";
    } else {
      svg = '<svg class="geo-svg" viewBox="0 0 360 176" role="img" aria-label="全体マイナス白の図解">';
      svg += '<rect x="1" y="1" width="358" height="174" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';
      svg += '<polygon points="104,132 104,36 56,50 22,84 8,132" fill="#93c5fd" stroke="#1976d2" stroke-width="2" />';
      svg += '<text x="58" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">全体（簡単な形）</text>';
      svg += '<text x="128" y="96" text-anchor="middle" font-size="24" font-weight="bold" fill="#dc2626">−</text>';
      svg += '<polygon points="226,132 226,36 146,132" fill="#fef3c7" stroke="#d97706" stroke-width="2" />';
      svg += '<text x="188" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">白い部分</text>';
      svg += '<text x="248" y="96" text-anchor="middle" font-size="24" font-weight="bold" fill="#0f2942">＝</text>';
      svg += '<polygon points="344,36 300,50 272,84 264,132" fill="#fb923c" fill-opacity="0.8" stroke="#c2410c" stroke-width="2" />';
      svg += '<text x="306" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">かげの形！</text>';
      svg += "</svg>";
    }

    return (
      '<div class="lab-svg-stage">' + svg + "</div>" +
      '<div class="lab-controls-box">' +
      '<div class="lab-control-row">' +
      '<button type="button" class="lab-action-btn ' + (mode === "fold" ? "is-active" : "") + '" data-exp-set="mode:fold">ワザ① パタンと引っ越し</button>' +
      '<button type="button" class="lab-action-btn ' + (mode === "sub" ? "is-active" : "") + '" data-exp-set="mode:sub">ワザ② 全体 − 白</button>' +
      "</div>" +
      (mode === "fold"
        ? '<div class="lab-control-row"><button type="button" class="lab-action-btn is-active" data-exp-set="folded:' + (folded ? "0" : "1") + '">' +
          (folded ? "もとに戻す" : "対角線ACでパタンと折ってみる！") + "</button></div>"
        : '<p class="card-sub">公式がない変な形でも、「計算できる大きな形 − 白い簡単な形」にすれば一瞬で解けるよ！</p>') +
      "</div>"
    );
  }

  /* ----------------------------------------------------------------------
     Step 2：2点タップで補助線を引くミニテストSVG
     ---------------------------------------------------------------------- */
  function renderMissionSvg(lab) {
    const m = lab.mission;
    let svg = '<svg class="geo-svg" viewBox="0 0 360 202" role="img" aria-label="補助線テスト">';
    svg += '<rect x="1" y="1" width="358" height="200" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />';

    if (lab.id === "lab_equal_area") {
      svg += '<polygon points="142,34 64,158 296,158" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
      if (missionSolved) {
        svg += '<polygon points="142,34 64,158 180,158" fill="#dbeafe" fill-opacity="0.7" />';
        svg += '<polygon points="142,34 180,158 296,158" fill="#fed7aa" fill-opacity="0.7" />';
      }
    } else if (lab.id === "lab_iso_right") {
      svg += '<polygon points="180,42 74,148 286,148" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
      if (missionSolved) {
        svg += '<rect x="166" y="134" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="1.8" />';
      }
    } else if (lab.id === "lab_deg30") {
      /* うっすら円弧で OP＝OA を示す */
      svg += '<path d="M 298 148 A 240 240 0 0 0 266 28" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';
      svg += '<polygon points="58,148 298,148 266,28" fill="#dbeafe" fill-opacity="0.5" stroke="#0f2942" stroke-width="2.2" />';
      svg += '<text x="104" y="140" font-size="13" font-weight="bold" fill="#1d4ed8">30°</text>';
      if (missionSolved) {
        svg += '<rect x="251" y="133" width="15" height="15" fill="none" stroke="#dc2626" stroke-width="1.8" />';
      }
    } else if (lab.id === "lab_center_beam") {
      svg += '<path d="M 264 162 L 264 30 A 132 132 0 0 0 132 162 Z" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
      svg += '<line x1="264" y1="30" x2="171" y2="69" stroke="#475569" stroke-width="1.6" />';
      svg += '<line x1="171" y1="69" x2="132" y2="162" stroke="#475569" stroke-width="1.6" />';
    } else if (lab.id === "lab_cake_cut") {
      const cx = 180, cy = 102, R = 78, deg = Math.PI / 180;
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = (-90 - 45 * i) * deg;
        pts.push((cx + R * Math.cos(a)).toFixed(1) + "," + (cy + R * Math.sin(a)).toFixed(1));
      }
      svg += '<polygon points="' + pts.join(" ") + '" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#94a3b8" />';
    } else if (lab.id === "lab_curve_clear") {
      svg += '<rect x="104" y="24" width="152" height="152" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
      svg += '<path d="M 256 24 A 152 152 0 0 1 104 176" fill="none" stroke="#475569" stroke-width="1.8" />';
      svg += '<path d="M 256 24 L 256 176 L 211 131 A 152 152 0 0 0 256 24 Z" fill="#94a3b8" fill-opacity="0.55" />';
      svg += '<path d="M 104 131 L 211 131 A 152 152 0 0 1 104 176 Z" fill="#94a3b8" fill-opacity="0.55" />';
    }

    if (missionSolved) {
      const n1 = m.nodes.find(function (n) { return n.id === m.targetPair[0]; });
      const n2 = m.nodes.find(function (n) { return n.id === m.targetPair[1]; });
      if (n1 && n2) {
        svg += '<line x1="' + n1.x + '" y1="' + n1.y + '" x2="' + n2.x + '" y2="' + n2.y + '" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="6 3" />';
      }
    }

    m.nodes.forEach(function (n) {
      const isSel = missionSelectedNode === n.id;
      const isTarget = missionSolved && m.targetPair.indexOf(n.id) !== -1;
      const fill = isTarget ? "#16a34a" : isSel ? "#ea580c" : "#1976d2";
      const lx = n.x + (n.labelDx || 0);
      const ly = n.y + (n.labelDy || -12);

      svg += '<g class="svg-tap-node" data-tap-node="' + esc(n.id) + '">';
      svg += '<circle cx="' + n.x + '" cy="' + n.y + '" r="20" fill="transparent" />';
      svg += '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (isSel ? "10" : "8") + '" fill="' + fill + '" stroke="#ffffff" stroke-width="2.5" />';
      svg += '<text x="' + lx + '" y="' + ly + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">' + esc(n.label) + "</text>";
      svg += "</g>";
    });

    svg += "</svg>";
    return svg;
  }

  /* ----------------------------------------------------------------------
     ラボ画面の開閉・ステップ遷移・イベント結線
     ---------------------------------------------------------------------- */
  function openLab(labId, callbacks) {
    activeLab = getLabById(labId);
    activeStep = 0;
    labCallbacks = callbacks || {};
    missionSelectedNode = null;
    missionSolved = false;
    missionErrorMsg = "";
    expState = { mode: activeLab.id === "lab_equal_area" ? "slide" : activeLab.id === "lab_iso_right" ? "combine" : "fold", tx: 172, count: 1, cut: 0, mirrored: 0, beam: 0, sides: 6, folded: 0 };

    const badge = document.getElementById("lab-badge");
    const title = document.getElementById("lab-title");
    if (badge) badge.textContent = "Lab " + activeLab.num + " / " + LABS.length;
    if (title) title.textContent = activeLab.title;

    bindLabNav();
    renderLabStep();
  }

  function bindLabNav() {
    const stepper = document.getElementById("lab-stepper");
    if (stepper) {
      stepper.onclick = function (ev) {
        const btn = ev.target.closest("button[data-lab-step]");
        if (!btn) return;
        activeStep = Number(btn.getAttribute("data-lab-step")) || 0;
        renderLabStep();
      };
    }

    const prevBtn = document.getElementById("btn-lab-prev");
    const nextBtn = document.getElementById("btn-lab-next");
    const exitBtn = document.getElementById("btn-lab-exit");

    if (prevBtn) {
      prevBtn.onclick = function () {
        if (activeStep > 0) {
          activeStep -= 1;
          renderLabStep();
        }
      };
    }
    if (nextBtn) {
      nextBtn.onclick = function () {
        if (activeStep < 2) {
          activeStep += 1;
          renderLabStep();
        } else if (missionSolved) {
          const nextLab = LABS.find(function (l) { return l.num === activeLab.num + 1; });
          if (nextLab && typeof labCallbacks.onOpenLab === "function") {
            labCallbacks.onOpenLab(nextLab.id);
          } else if (typeof labCallbacks.onExit === "function") {
            labCallbacks.onExit();
          }
        }
      };
    }
    if (exitBtn) {
      exitBtn.onclick = function () {
        if (typeof labCallbacks.onExit === "function") labCallbacks.onExit();
      };
    }
  }

  function renderLabStep() {
    if (!activeLab) return;
    const body = document.getElementById("lab-body");
    const prevBtn = document.getElementById("btn-lab-prev");
    const nextBtn = document.getElementById("btn-lab-next");

    document.querySelectorAll("#lab-stepper .step-tab").forEach(function (tab, idx) {
      tab.classList.toggle("is-active", idx === activeStep);
      tab.classList.toggle("is-done", idx < activeStep || (idx === 2 && missionSolved));
    });

    if (prevBtn) prevBtn.disabled = activeStep === 0;

    if (activeStep === 0) {
      let html = "";
      if (activeLab.id === "lab_equal_area") html = renderLab1Experiment();
      else if (activeLab.id === "lab_iso_right") html = renderLab2Experiment();
      else if (activeLab.id === "lab_deg30") html = renderLab3Experiment();
      else if (activeLab.id === "lab_center_beam") html = renderLab4Experiment();
      else if (activeLab.id === "lab_cake_cut") html = renderLab5Experiment();
      else html = renderLab6Experiment();

      body.innerHTML = html;
      bindExperimentEvents(body);

      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.textContent = "つぎへ（合図とワザを確認） ＞";
      }
    } else if (activeStep === 1) {
      const cuesHtml = activeLab.cues.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
      body.innerHTML =
        '<div class="lab-cue-card">' +
        "<h4>このワザを使う「合図（ねらい目）」</h4>" +
        "<ul>" + cuesHtml + "</ul>" +
        "</div>" +
        '<div class="lab-rule-banner">' + esc(activeLab.rule) + "</div>" +
        '<p class="card-sub">合図を見つけたら手が勝手に動くように、次の「補助線テスト」で実際に線を引いてみよう！</p>';

      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.textContent = "補助線テスト（2点タップ）へ ＞";
      }
    } else {
      body.innerHTML =
        '<div class="lab-mission-banner">' + esc(activeLab.mission.prompt) + "</div>" +
        '<div class="lab-svg-stage">' + renderMissionSvg(activeLab) + "</div>" +
        (missionSolved
          ? '<div class="feedback-box is-ok">' + esc(activeLab.mission.okMsg) + "</div>"
          : missionErrorMsg
            ? '<div class="feedback-box is-ng">' + esc(missionErrorMsg) + "</div>"
            : '<p class="card-sub">青い丸を2つタップすると補助線が引けます。（選択中：' + (missionSelectedNode || "なし") + "）</p>");

      body.onclick = function (ev) {
        if (missionSolved) return;
        const g = ev.target.closest("[data-tap-node]");
        if (!g) return;
        const nid = g.getAttribute("data-tap-node");
        handleMissionTap(nid);
      };

      if (nextBtn) {
        if (missionSolved) {
          nextBtn.disabled = false;
          const nextLab = LABS.find(function (l) { return l.num === activeLab.num + 1; });
          nextBtn.textContent = nextLab ? "次の Lab " + nextLab.num + " へ進む ＞" : "全6ラボ完了！ホームへ戻る";
        } else {
          nextBtn.disabled = true;
          nextBtn.textContent = "正しい2点をタップして補助線を引こう";
        }
      }
    }
  }

  function bindExperimentEvents(body) {
    body.onclick = function (ev) {
      const btn = ev.target.closest("button[data-exp-set]");
      if (!btn) return;
      const parts = btn.getAttribute("data-exp-set").split(":");
      const k = parts[0];
      const v = parts[1];
      if (k === "count" || k === "sides") expState[k] = Number(v);
      else if (k === "cut" || k === "mirrored" || k === "beam" || k === "folded") expState[k] = Number(v) === 1;
      else expState[k] = v;

      if (activeLab.id === "lab_curve_clear" && k === "folded") {
        animateLab6Fold(expState.folded);
      } else {
        renderLabStep();
      }
    };

    const slider = document.getElementById("lab1-slider");
    if (slider) {
      slider.oninput = function (ev) {
        expState.tx = Number(ev.target.value);
        const stage = body.querySelector(".lab-svg-stage");
        if (stage) {
          const temp = document.createElement("div");
          temp.innerHTML = renderLab1Experiment();
          const newSvg = temp.querySelector(".lab-svg-stage");
          if (newSvg) stage.innerHTML = newSvg.innerHTML;
        }
      };
    }
  }

  function animateLab6Fold(targetFolded) {
    renderLabStep();
    const piece = document.getElementById("lab6-fold-piece");
    if (!piece) return;
    if (labFoldRaf) global.cancelAnimationFrame(labFoldRaf);

    const startVal = targetFolded ? 1 : -1;
    const endVal = targetFolded ? -1 : 1;
    const startTime = performance.now();
    const duration = 700;

    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const sy = startVal + (endVal - startVal) * ease;
      piece.setAttribute("transform", "rotate(45) scale(1, " + sy.toFixed(4) + ") rotate(-45)");
      if (t < 1) {
        labFoldRaf = global.requestAnimationFrame(tick);
      } else {
        labFoldRaf = null;
      }
    }
    labFoldRaf = global.requestAnimationFrame(tick);
  }

  function handleMissionTap(nodeId) {
    if (!missionSelectedNode) {
      missionSelectedNode = nodeId;
      missionErrorMsg = "";
      renderLabStep();
      return;
    }
    if (missionSelectedNode === nodeId) {
      missionSelectedNode = null;
      renderLabStep();
      return;
    }

    const pair = [missionSelectedNode, nodeId];
    const target = activeLab.mission.targetPair;
    const matched =
      (pair[0] === target[0] && pair[1] === target[1]) ||
      (pair[0] === target[1] && pair[1] === target[0]);

    if (matched) {
      missionSolved = true;
      missionErrorMsg = "";
      if (global.ZukeiStore) global.ZukeiStore.markLabDone(activeLab.id);
      if (typeof labCallbacks.onLabCleared === "function") {
        labCallbacks.onLabCleared(activeLab);
      }
    } else {
      missionSelectedNode = null;
      missionErrorMsg = "おしい！別の2点だよ。ヒント：" + activeLab.mission.hint;
      if (typeof labCallbacks.onWrong === "function") labCallbacks.onWrong();
    }
    renderLabStep();
  }

  /* ----------------------------------------------------------------------
     作戦ブリーフィング・プレイ画面から呼び出すミニ復習カードHTML
     ---------------------------------------------------------------------- */
  function renderRefModalContent(labId) {
    const lab = getLabById(labId);
    const cuesHtml = lab.cues.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    return (
      '<div class="lab-rule-banner">' + esc(lab.rule) + "</div>" +
      '<div class="lab-cue-card"><h4>このワザを使う合図（ねらい目）</h4><ul>' + cuesHtml + "</ul></div>"
    );
  }

  global.ZukeiLabs = {
    LABS: LABS,
    getLabById: getLabById,
    renderHomeGrid: renderHomeGrid,
    openLab: openLab,
    renderRefModalContent: renderRefModalContent
  };
})(window);
