/* ==========================================================================
   data/labs_angle_curve.js
   図解マスター：図形実験室 タブ② 角度と曲線（Lab 6〜10）
   - Lab 6：曲線の消去ワザ
   - Lab 7：多角形の角と「まとめワザ」
   - Lab 8：折り返しとスリッパ・Z角
   - Lab 9：直線と曲線の仕分け
   - Lab 10：転がり「コンパスの針」
   ========================================================================== */

(function (global) {
  "use strict";

  global.ZukeiLabModules = global.ZukeiLabModules || [];
  let foldAnimRaf = null;

  const LABS_ANGLE_CURVE = [
    /* ------------------------------------------------------------------
       Lab 6：曲線の消去ワザ
       ------------------------------------------------------------------ */
    {
      id: "lab_curve_clear",
      group: "angle_curve",
      num: 6,
      title: "曲線の消去ワザ",
      shortTitle: "曲線の消去ワザ",
      intro: "おうぎ形などの曲線が混ざった形は、そのままでは計算が大変です。対称の線でパタンと折り返して引っ越しさせたり、「大きな簡単な形 − 白い部分」に言い換えると、3.14を使わずに解けることがあります。",
      cues: [
        "同じ半径のカーブ（おうぎ形）が2つ以上あるとき",
        "正方形の対角線など、左右対称の折り目があるとき",
        "そのままでは公式に当てはめられない変な形の面積を求めるとき"
      ],
      rule: "合言葉：変な形やカーブはそのまま求めない！「パタンと引っ越し」でカーブを消すか、「全体 − 白」で引き算しよう。",
      defaultState: { mode: "fold", folded: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "fold";
        const folded = Boolean(st.folded);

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
            : "") +
          "</div>"
        );
      },
      onExpAfterSet: function (key, val, st, rerender) {
        rerender();
        if (key === "folded") {
          const piece = document.getElementById("lab6-fold-piece");
          if (!piece) return;
          if (foldAnimRaf) global.cancelAnimationFrame(foldAnimRaf);
          const startVal = val ? 1 : -1;
          const endVal = val ? -1 : 1;
          const startTime = performance.now();
          function tick(now) {
            const t = Math.min(1, (now - startTime) / 680);
            const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            const sy = startVal + (endVal - startVal) * ease;
            piece.setAttribute("transform", "rotate(45) scale(1, " + sy.toFixed(4) + ") rotate(-45)");
            if (t < 1) foldAnimRaf = global.requestAnimationFrame(tick);
            else foldAnimRaf = null;
          }
          foldAnimRaf = global.requestAnimationFrame(tick);
        }
      },
      mission: {
        prompt: "2つのかげを重ねる「折り目の対角線」を引こう",
        hint: "おうぎ形の中心Aから、反対側の角Cへ向かって斜めに線を引いてみよう。",
        okMsg: "バッチリ！対角線ACを折り目にしてパタンと折ると、2つの曲線が合体してキレイに消えるよ。",
        nodes: [
          { id: "A", label: "A", x: 104, y: 24, labelDx: -14 },
          { id: "D", label: "D", x: 256, y: 24, labelDx: 14 },
          { id: "C", label: "C", x: 256, y: 176, labelDx: 14 },
          { id: "B", label: "B", x: 104, y: 176, labelDx: -14 }
        ],
        targetPair: ["A", "C"],
        renderBg: function () {
          return (
            '<rect x="104" y="24" width="152" height="152" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />' +
            '<path d="M 256 24 A 152 152 0 0 1 104 176" fill="none" stroke="#475569" stroke-width="1.8" />' +
            '<path d="M 256 24 L 256 176 L 211 131 A 152 152 0 0 0 256 24 Z" fill="#94a3b8" fill-opacity="0.55" />' +
            '<path d="M 104 131 L 211 131 A 152 152 0 0 1 104 176 Z" fill="#94a3b8" fill-opacity="0.55" />'
          );
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 7：多角形の角と「まとめワザ」
       ------------------------------------------------------------------ */
    {
      id: "lab_polygon_angle",
      group: "angle_curve",
      num: 7,
      title: "多角形の角と「まとめワザ」",
      shortTitle: "多角形の角・まとめ",
      intro: "すべての角が120°の六角形は、外側の角が60°になるため、辺を外へ伸ばすと正三角形が出現します。また、多角形の外角の和は必ず360°、内角の和は「180°×(角の数−2)」なので、1つずつ割り切れない角でもまとめて合計できます。",
      cues: [
        "正五角形（1つの角108°）や正六角形（1つの角120°）があるとき",
        "6つの角がすべて120°の六角形で辺の長さを求めるとき",
        "1つ1つの角度がわからないのに「印のついた角の和」や「円の合計」を聞かれたとき"
      ],
      rule: "合言葉：120°の角を見たら「外へ伸ばして正三角形」！ バラバラの角は「内角の和・外角の和（360°）」でまとめて合計！",
      defaultState: { mode: "extend", extended: 0, shrink: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "extend";
        const extended = Boolean(st.extended);
        const shrink = Number(st.shrink) || 0;

        let svg = '<svg class="geo-svg" viewBox="0 0 360 206" role="img" aria-label="多角形の角とまとめワザ実験">';
        svg += '<rect x="1" y="1" width="358" height="204" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        if (mode === "extend") {
          /* 120°の六角形（辺がすべて60°刻み）を大きな正三角形の角を切り落とした形で正確に構成 */
          /* 大きな正三角形：上頂点T(115, 22), 左下L(21, 185), 右下R(209, 185) 1辺=188 */
          const Tx = 115, Ty = 22, Lx = 21, Ly = 185, Rx = 209, Ry = 185;
          function lerp(x1, y1, x2, y2, t) { return { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t }; }
          /* 3つの角を少しずつカット：上カット0.24, 左下カット0.18, 右下カット0.32 */
          const F = lerp(Tx, Ty, Lx, Ly, 0.24);
          const E = lerp(Tx, Ty, Rx, Ry, 0.24);
          const A = lerp(Lx, Ly, Tx, Ty, 0.18);
          const B = lerp(Lx, Ly, Rx, Ry, 0.18);
          const C = lerp(Rx, Ry, Lx, Ly, 0.32);
          const D = lerp(Rx, Ry, Tx, Ty, 0.32);
          function pt(p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }

          /* 六角形本体 */
          svg += '<polygon points="' + [F, A, B, C, D, E].map(pt).join(" ") + '" fill="#dbeafe" fill-opacity="0.6" stroke="#0f2942" stroke-width="2.2" />';

          if (extended) {
            /* 延長してできる3つの正三角形をオレンジで強調 */
            svg += '<polygon points="' + Tx + "," + Ty + " " + pt(F) + " " + pt(E) + '" fill="#fed7aa" fill-opacity="0.75" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
            svg += '<polygon points="' + Lx + "," + Ly + " " + pt(A) + " " + pt(B) + '" fill="#fed7aa" fill-opacity="0.75" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
            svg += '<polygon points="' + Rx + "," + Ry + " " + pt(C) + " " + pt(D) + '" fill="#fed7aa" fill-opacity="0.75" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
            svg += '<text x="' + Tx + '" y="' + (Ty + 34) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">60°</text>';
            svg += '<text x="' + (Lx + 22) + '" y="' + (Ly - 8) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">60°</text>';
            svg += '<text x="' + (Rx - 26) + '" y="' + (Ry - 12) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">60°</text>';
          } else {
            svg += '<text x="115" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">6つの角すべて 120°</text>';
          }

          /* 右側に解説ボックス */
          svg += '<rect x="224" y="34" width="124" height="138" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          if (extended) {
            svg += '<text x="286" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">外側の角 ＝ 60°！</text>';
            svg += '<text x="286" y="84" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">角に正三角形が3つ</text>';
            svg += '<text x="286" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">全体も大きな</text>';
            svg += '<text x="286" y="126" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">正三角形になる！</text>';
            svg += '<text x="286" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">3辺の長さがぜんぶ等しい</text>';
          } else {
            svg += '<text x="286" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">120°の六角形</text>';
            svg += '<text x="286" y="102" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">辺を外へ伸ばすと</text>';
            svg += '<text x="286" y="122" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">どんな形ができる？</text>';
          }
        } else {
          /* ②外角の和＝360°を縮小スライダーで1点に集める実験（正五角形） */
          const cx = 115, cy = 104;
          const R = 64 * (1 - shrink / 100);
          const deg = Math.PI / 180;
          const n = 5;
          const V = [];
          for (let i = 0; i < n; i++) {
            const a = (-90 + i * 72) * deg;
            V.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
          }
          /* 各頂点から外角のくさび（72°ずつ）を描画 */
          const rArc = 26;
          const colors = ["#93c5fd", "#fdba74", "#86efac", "#fde047", "#f9a8d4"];
          for (let i = 0; i < n; i++) {
            const p = V[i];
            const prev = V[(i + n - 1) % n];
            const next = V[(i + 1) % n];
            /* 外角の開始角＝辺prev->pの延長方向、終了角＝辺p->nextの方向 */
            const a1 = R > 1 ? Math.atan2(p.y - prev.y, p.x - prev.x) : ((-90 + (i - 1) * 72 + 126) * deg);
            const a2 = R > 1 ? Math.atan2(next.y - p.y, next.x - p.x) : (a1 + 72 * deg);
            const x1 = p.x + rArc * Math.cos(a1);
            const y1 = p.y + rArc * Math.sin(a1);
            const x2 = p.x + rArc * Math.cos(a2);
            const y2 = p.y + rArc * Math.sin(a2);
            svg += '<path d="M ' + p.x.toFixed(1) + " " + p.y.toFixed(1) + " L " + x1.toFixed(1) + " " + y1.toFixed(1) + " A " + rArc + " " + rArc + " 0 0 1 " + x2.toFixed(1) + " " + y2.toFixed(1) + ' Z" fill="' + colors[i] + '" stroke="#0f2942" stroke-width="1.3" />';
          }
          if (R > 1) {
            svg += '<polygon points="' + V.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ") + '" fill="#ffffff" stroke="#0f2942" stroke-width="2" />';
          }

          /* 右側にまとめカード */
          svg += '<rect x="216" y="30" width="132" height="144" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          svg += '<text x="282" y="56" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">外角を集めると…</text>';
          svg += '<text x="282" y="84" text-anchor="middle" font-size="16" font-weight="bold" fill="' + (shrink >= 95 ? "#dc2626" : "#1d4ed8") + '">' + (shrink >= 95 ? "ぴったり 360°！" : "円1周になるよ") + "</text>";
          svg += '<line x1="228" y1="100" x2="336" y2="100" stroke="#e2e8f0" stroke-width="1.5" />';
          svg += '<text x="282" y="122" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">正五角形：108°(外72°)</text>';
          svg += '<text x="282" y="140" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">正六角形：120°(外60°)</text>';
          svg += '<text x="282" y="158" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">何角形でも外角和＝360°</text>';
        }
        svg += "</svg>";

        const controls = mode === "extend"
          ? '<div class="lab-control-row">' +
            '<button type="button" class="lab-action-btn ' + (!extended ? "is-active" : "") + '" data-exp-set="extended:0">もとの六角形</button>' +
            '<button type="button" class="lab-action-btn ' + (extended ? "is-active" : "") + '" data-exp-set="extended:1">辺を外へ伸ばす！</button>' +
            "</div>"
          : '<label class="lab-slider-wrap"><span>図形を小さくして集める</span>' +
            '<input type="range" class="lab-slider" data-exp-slider="shrink" min="0" max="100" value="' + shrink + '" />' +
            "</label>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "extend" ? "is-active" : "") + '" data-exp-set="mode:extend">① 120°を外へ伸ばす</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "sum" ? "is-active" : "") + '" data-exp-set="mode:sum">② 外角まとめ（360°）</button>' +
          "</div>" + controls + "</div>"
        );
      },
      mission: {
        prompt: "角が120°の六角形の上側に正三角形を作るため、辺AFを外へ伸ばそう",
        hint: "点Fから辺AFのまっすぐ延長線上にある点Pを結んでみよう。",
        okMsg: "大正解！辺をまっすぐ伸ばすと外角が60°になり、てっぺんに正三角形FEPが出現するよ。",
        nodes: [
          { id: "P", label: "P", x: 180, y: 24, labelDy: -8 },
          { id: "F", label: "F", x: 150, y: 76, labelDx: -16 },
          { id: "E", label: "E", x: 210, y: 76, labelDx: 16 },
          { id: "A", label: "A", x: 112, y: 142, labelDx: -16 },
          { id: "D", label: "D", x: 248, y: 142, labelDx: 16 }
        ],
        targetPairs: [["F", "P"], ["A", "P"]],
        renderBg: function (solved) {
          let s = '<polygon points="150,76 112,142 132,178 228,178 248,142 210,76" fill="#dbeafe" fill-opacity="0.55" stroke="#0f2942" stroke-width="2.2" />';
          s += '<line x1="210" y1="76" x2="180" y2="24" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3" />';
          if (solved) {
            s += '<polygon points="180,24 150,76 210,76" fill="#fed7aa" fill-opacity="0.7" />';
            s += '<text x="180" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">正三角形！</text>';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 8：折り返しとスリッパ・Z角
       ------------------------------------------------------------------ */
    {
      id: "lab_fold_angle",
      group: "angle_curve",
      num: 8,
      title: "折り返しとスリッパ・Z角",
      shortTitle: "折り返し・スリッパ・Z角",
      intro: "紙を折り返すと、折る前と折った後で「重なる辺の長さと角度」は必ず同じになります。また、三角形の2つの内角をたすと残りの角の外側へ移動し（スリッパの法則）、平行な線ではZの形の角（錯角）が等しくなります。",
      cues: [
        "半円や紙を折り目でパタンと折り返した問題",
        "二等辺三角形がいくつもつながっている問題（スリッパの連鎖）",
        "平行な2本の線のあいだで、線が「くの字」に折れ曲がっているとき"
      ],
      rule: "合言葉：折り返しは「同じ角と辺に印」！ くの字を見たら「平行な補助線」を引いてZ角を運ぼう！",
      defaultState: { mode: "fold", active: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "fold";
        const active = Boolean(st.active);

        const vbH = mode === "fold" ? 214 : 198;
        let svg = '<svg class="geo-svg" viewBox="0 0 360 ' + vbH + '" role="img" aria-label="折り返しとスリッパ・Z角の実験">';
        svg += '<rect x="1" y="1" width="358" height="' + (vbH - 2) + '" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        if (mode === "fold") {
          /* 長方形の紙（高さ72, 折り目EFの傾き55°）：xL=36, xR=286, yT=44, yB=116
             E=(168,44), F=(218.4,116), G=(141.8,116), D'=(127.6,154.9), C'=(195.3,179.5) */
          if (!active) {
            /* 折る前：長方形全体＋折る予定の右側を薄青で表示 */
            svg += '<rect x="36" y="44" width="250" height="72" fill="#f8fafc" stroke="#0f2942" stroke-width="2" />';
            svg += '<polygon points="168,44 286,44 286,116 218.4,116" fill="#dbeafe" fill-opacity="0.7" stroke="#1976d2" stroke-width="1.8" />';
            /* 元の角 ∠DEF = 55° */
            svg += '<path d="M 168.0 44.0 L 192.0 44.0 A 24 24 0 0 1 181.8 63.7 Z" fill="#fca5a5" fill-opacity="0.7" stroke="#dc2626" stroke-width="1.5" />';
            svg += '<text x="205" y="62" font-size="12" font-weight="bold" fill="#dc2626">55°</text>';
            /* 折り目 EF */
            svg += '<line x1="168" y1="44" x2="218.4" y2="116" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5 3" />';
            /* 折る向きのカーブ矢印 */
            svg += '<path d="M 262 80 Q 222 140 164 148" fill="none" stroke="#ea580c" stroke-width="2.4" stroke-dasharray="4 3" />';
            svg += '<polygon points="158,149 169,142 168,154" fill="#ea580c" />';
            svg += '<text x="168" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">E</text>';
            svg += '<text x="220" y="132" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">F</text>';
            svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">赤い点線EFを折り目にして、右側を左下へ折ってみよう</text>';
            svg += '<text x="180" y="198" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">下のボタンを押すとパタンと折り返されます</text>';
          } else {
            /* 折った後：残った左側（白）＋ 折る前の跡（点線）＋ 折り返した紙（薄オレンジ）＋ 重なり△EFG（濃黄） */
            svg += '<polygon points="36,44 168,44 218.4,116 36,116" fill="#f8fafc" stroke="#0f2942" stroke-width="2" />';
            /* 折る前の元の右側の跡（点線） */
            svg += '<polygon points="168,44 286,44 286,116 218.4,116" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3" />';
            /* 折り返した紙の全体 E-D'-C'-F（下側へはみ出す！） */
            svg += '<polygon points="168,44 127.6,154.9 195.3,179.5 218.4,116" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" />';
            /* 重なり合った真ん中の二等辺三角形 △EFG をくっきり強調！ */
            svg += '<polygon points="168,44 141.8,116 218.4,116" fill="#fde047" fill-opacity="0.72" stroke="#b45309" stroke-width="2.2" />';
            /* 折り目 EF */
            svg += '<line x1="168" y1="44" x2="218.4" y2="116" stroke="#dc2626" stroke-width="2.4" />';

            /* 3つの同じ角（元の角55°・折った角55°・Z角55°）を扇形マークで表示 */
            svg += '<path d="M 168.0 44.0 L 192.0 44.0 A 24 24 0 0 1 181.8 63.7 Z" fill="#fecaca" fill-opacity="0.65" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 2" />';
            svg += '<path d="M 168.0 44.0 L 181.8 63.7 A 24 24 0 0 1 159.8 66.6 Z" fill="#ef4444" fill-opacity="0.55" stroke="#dc2626" stroke-width="1.8" />';
            svg += '<path d="M 218.4 116.0 L 194.4 116.0 A 24 24 0 0 1 204.6 96.3 Z" fill="#3b82f6" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="1.8" />';

            /* 同じ長さのチョンチョン印（GE ＝ GF） */
            svg += '<line x1="149.7" y1="78.1" x2="160.1" y2="81.9" stroke="#dc2626" stroke-width="2.5" />';
            svg += '<line x1="180.1" y1="110.5" x2="180.1" y2="121.5" stroke="#dc2626" stroke-width="2.5" />';

            /* 角度数値・頂点ラベル */
            svg += '<text x="206" y="61" font-size="11.5" font-weight="bold" fill="#991b1b">元55°</text>';
            svg += '<text x="176" y="81" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">55°</text>';
            svg += '<text x="184" y="102" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">55°</text>';

            svg += '<text x="168" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">E</text>';
            svg += '<text x="228" y="128" font-size="12" font-weight="bold" fill="#0f172a">F</text>';
            svg += '<text x="128" y="110" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">G</text>';
            svg += '<text x="294" y="48" font-size="11" font-weight="bold" fill="#94a3b8">D</text>';
            svg += '<text x="112" y="160" font-size="11.5" font-weight="bold" fill="#c2410c">D\'</text>';

            svg += '<text x="180" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">折った角(赤55°) ＝ Z角(青55°) → 重なりが二等辺三角形！</text>';
            svg += '<text x="180" y="203" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">黄色の △EFG は2つの角が同じ → GE ＝ GF の二等辺三角形</text>';
          }
        } else if (mode === "slipper") {
          /* スリッパの法則：角A(40°) + 角B(55°) = 外角(95°) */
          svg += '<line x1="36" y1="146" x2="324" y2="146" stroke="#0f2942" stroke-width="2" />';
          svg += '<polygon points="62,146 210,146 156,42" fill="#dbeafe" fill-opacity="0.65" stroke="#0f2942" stroke-width="2.2" />';
          svg += '<text x="86" y="136" font-size="13" font-weight="bold" fill="#1d4ed8">40°</text>';
          svg += '<text x="156" y="72" text-anchor="middle" font-size="13" font-weight="bold" fill="#c2410c">55°</text>';
          if (active) {
            svg += '<path d="M 210 146 L 242 146 A 32 32 0 0 0 195 118 Z" fill="#fde047" stroke="#b45309" stroke-width="2" />';
            svg += '<path d="M 102 126 Q 160 98 228 118" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2" />';
            svg += '<text x="268" y="132" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">40°＋55°＝95°！</text>';
            svg += '<text x="180" y="176" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">2つの内角をたすと、となりの外角にそのまま移るよ！</text>';
          } else {
            svg += '<text x="256" y="134" font-size="14" font-weight="bold" fill="#dc2626">外角 ＝ ？°</text>';
            svg += '<text x="180" y="176" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">左の2つの角（40°と55°）を外角へ動かしてみよう</text>';
          }
        } else {
          /* Z角（錯角）とくの字の平行補助線 */
          svg += '<line x1="32" y1="42" x2="328" y2="42" stroke="#0f2942" stroke-width="2.4" />';
          svg += '<line x1="32" y1="156" x2="328" y2="156" stroke="#0f2942" stroke-width="2.4" />';
          svg += '<polyline points="236,42 138,104 248,156" fill="none" stroke="#0f2942" stroke-width="2.4" />';
          svg += '<text x="242" y="58" font-size="13" font-weight="bold" fill="#1d4ed8">35°</text>';
          svg += '<text x="244" y="148" font-size="13" font-weight="bold" fill="#c2410c">25°</text>';
          if (active) {
            svg += '<line x1="32" y1="104" x2="328" y2="104" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 3" />';
            svg += '<text x="176" y="96" font-size="13" font-weight="bold" fill="#1d4ed8">35°</text>';
            svg += '<text x="176" y="122" font-size="13" font-weight="bold" fill="#c2410c">25°</text>';
            svg += '<text x="180" y="182" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">平行線を1本引くとZ角が運ばれて 35°＋25°＝60°！</text>';
          } else {
            svg += '<text x="164" y="110" font-size="14" font-weight="bold" fill="#dc2626">x ＝ ？°</text>';
            svg += '<text x="180" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">折れ曲がった角を通る「平行な補助線」を引いてみよう</text>';
          }
        }
        svg += "</svg>";

        const btnLabel =
          mode === "fold" ? (active ? "折る前へ戻す" : "パタンと折って同じ角を見る！") :
          mode === "slipper" ? (active ? "もとに戻す" : "2つの角を外角へ合体！") :
          (active ? "補助線を消す" : "真ん中に平行線を引く！");

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "fold" ? "is-active" : "") + '" data-exp-set="mode:fold">① 折り返し</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "slipper" ? "is-active" : "") + '" data-exp-set="mode:slipper">② スリッパ</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "zangle" ? "is-active" : "") + '" data-exp-set="mode:zangle">③ くの字とZ角</button>' +
          "</div>" +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn is-active" data-exp-set="active:' + (active ? "0" : "1") + '">' + btnLabel + "</button>" +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "平行線のあいだの「くの字」を解く平行な補助線を引こう",
        hint: "折れ曲がっている頂点Pと、同じ高さにある右側の点Qを結んで平行な線を引いてみよう。",
        okMsg: "完璧！平行な線PQを引くとZ角で上下の角度がそのまま運ばれて、足し算一発で解けるよ。",
        nodes: [
          { id: "A", label: "A", x: 244, y: 40, labelDy: -10 },
          { id: "P", label: "P", x: 120, y: 102, labelDx: -16 },
          { id: "Q", label: "Q", x: 292, y: 102, labelDx: 16 },
          { id: "B", label: "B", x: 256, y: 162, labelDy: 20 },
          { id: "R", label: "R", x: 120, y: 162, labelDy: 20 }
        ],
        targetPair: ["P", "Q"],
        renderBg: function (solved) {
          let s = '<line x1="36" y1="40" x2="324" y2="40" stroke="#0f2942" stroke-width="2.4" />';
          s += '<line x1="36" y1="162" x2="324" y2="162" stroke="#0f2942" stroke-width="2.4" />';
          s += '<polyline points="244,40 120,102 256,162" fill="none" stroke="#0f2942" stroke-width="2.2" />';
          if (solved) {
            s += '<text x="180" y="94" font-size="11.5" font-weight="bold" fill="#1d4ed8">上のZ角</text>';
            s += '<text x="180" y="120" font-size="11.5" font-weight="bold" fill="#c2410c">下のZ角</text>';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 9：直線と曲線の仕分け（ひもかけ＆3.14まとめワザ）
       ------------------------------------------------------------------ */
    {
      id: "lab_perimeter_sort",
      group: "angle_curve",
      num: 9,
      title: "直線と曲線の仕分け",
      shortTitle: "直線と曲線の仕分け",
      intro: "かんづめをひもでくくる問題や複雑なカーブの周りの長さは、ぜんぶを「直線（青）」と「曲線（赤）」の2チームに分けて計算します。角の曲線パーツをぜんぶ集めるとちょうど円1個分になり、3.14のかけ算も最後に1回だけまとめて計算できます。",
      cues: [
        "かんづめやコインをひもで1周くくる問題",
        "半円やおうぎ形がいくつもつながった周りの長さを求めるとき",
        "3.14をかける計算が2回以上出てきそうなとき"
      ],
      rule: "合言葉：周りの長さは「青（直線）」と「赤（曲線）」に仕分け！ 曲線は合体＆「×3.14」は最後に1回だけ！",
      defaultState: { mode: "cans", merged: 0 },
      renderExperiment: function (st) {
        const mode = st.mode || "cans";
        const merged = Boolean(st.merged);

        let svg = '<svg class="geo-svg" viewBox="0 0 360 198" role="img" aria-label="直線と曲線の仕分け実験">';
        svg += '<rect x="1" y="1" width="358" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        if (mode === "cans") {
          /* 左側：かんづめ4個（中心 80,68 / 140,68 / 80,128 / 140,128 半径30） */
          const r = 30;
          const centers = [[80, 68], [140, 68], [80, 128], [140, 128]];
          centers.forEach(function (c) {
            svg += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + r + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />';
          });
          /* 青の直線4本 */
          svg += '<line x1="80" y1="38" x2="140" y2="38" stroke="#1976d2" stroke-width="3.6" />';
          svg += '<line x1="170" y1="68" x2="170" y2="128" stroke="#1976d2" stroke-width="3.6" />';
          svg += '<line x1="140" y1="158" x2="80" y2="158" stroke="#1976d2" stroke-width="3.6" />';
          svg += '<line x1="50" y1="128" x2="50" y2="68" stroke="#1976d2" stroke-width="3.6" />';
          /* 赤の曲線（90°×4） */
          svg += '<path d="M 50 68 A 30 30 0 0 1 80 38" fill="none" stroke="#dc2626" stroke-width="3.6" />';
          svg += '<path d="M 140 38 A 30 30 0 0 1 170 68" fill="none" stroke="#dc2626" stroke-width="3.6" />';
          svg += '<path d="M 170 128 A 30 30 0 0 1 140 158" fill="none" stroke="#dc2626" stroke-width="3.6" />';
          svg += '<path d="M 80 158 A 30 30 0 0 1 50 128" fill="none" stroke="#dc2626" stroke-width="3.6" />';
          svg += '<text x="110" y="182" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f2942">直径 10cm のかんづめ4個</text>';

          /* 右側：仕分け＆曲線合体結果 */
          svg += '<rect x="196" y="24" width="150" height="150" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />';
          if (merged) {
            svg += '<text x="271" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青（直線）10cm × 4本</text>';
            svg += '<circle cx="271" cy="100" r="30" fill="#fef2f2" stroke="#dc2626" stroke-width="3.5" />';
            svg += '<line x1="271" y1="70" x2="271" y2="130" stroke="#f87171" stroke-width="1.2" stroke-dasharray="3 2" />';
            svg += '<line x1="241" y1="100" x2="301" y2="100" stroke="#f87171" stroke-width="1.2" stroke-dasharray="3 2" />';
            svg += '<text x="271" y="152" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">赤4つ ＝ ちょうど円1個！</text>';
          } else {
            svg += '<text x="271" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">青の直線が 4本</text>';
            svg += '<text x="271" y="102" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">赤のカーブが 4つ</text>';
            svg += '<text x="271" y="132" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">赤を集めると何になる？</text>';
          }
        } else {
          /* ② 3.14まとめワザ（半円3つを1回の3.14で計算） */
          /* 直径 4cm(40px), 6cm(60px), 10cm(100px) 合計200px */
          svg += '<line x1="40" y1="112" x2="240" y2="112" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />';
          svg += '<path d="M 40 112 A 20 20 0 0 1 80 112" fill="none" stroke="#dc2626" stroke-width="3" />';
          svg += '<path d="M 80 112 A 30 30 0 0 1 140 112" fill="none" stroke="#ea580c" stroke-width="3" />';
          svg += '<path d="M 140 112 A 50 50 0 0 1 240 112" fill="none" stroke="#1976d2" stroke-width="3" />';
          svg += '<text x="60" y="128" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">4cm</text>';
          svg += '<text x="110" y="128" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">6cm</text>';
          svg += '<text x="190" y="128" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">10cm</text>';

          if (merged) {
            svg += '<rect x="18" y="142" width="324" height="42" rx="8" fill="#eff6ff" stroke="#1976d2" stroke-width="1.8" />';
            svg += '<text x="180" y="160" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">まとめて 1回だけ：(4＋6＋10) × 3.14 ÷ 2</text>';
            svg += '<text x="180" y="177" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">＝ 10 × 3.14 ＝ 31.4 cm（暗算レベル！）</text>';
          } else {
            svg += '<rect x="18" y="142" width="324" height="42" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5" />';
            svg += '<text x="180" y="160" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#991b1b">バラバラだと大変：4×3.14÷2 ＋ 6×3.14÷2 ＋ 10×3.14÷2</text>';
            svg += '<text x="180" y="177" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#475569">「×3.14でまとめる」ボタンを押してみよう！</text>';
          }
          svg += '<text x="296" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f2942">半円が3つ</text>';
          svg += '<text x="296" y="96" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">つづいているよ</text>';
        }
        svg += "</svg>";

        const btnLabel =
          mode === "cans"
            ? (merged ? "もとに戻す" : "赤い曲線4つを合体させる！")
            : (merged ? "バラバラの式へ戻す" : "×3.14 を1回にまとめる！");

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "cans" ? "is-active" : "") + '" data-exp-set="mode:cans">① かんづめひもかけ</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "pi" ? "is-active" : "") + '" data-exp-set="mode:pi">② 3.14まとめワザ</button>' +
          "</div>" +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn is-active" data-exp-set="merged:' + (merged ? "0" : "1") + '">' + btnLabel + "</button>" +
          "</div>" +
          "</div>"
        );
      },
      mission: {
        prompt: "直線と曲線のさかい目を見つけるため、中心Oから上のひもへ線を引こう",
        hint: "左のかんづめの中心Oから、上のひもにぴったり接している点Tへまっすぐ線を引こう。",
        okMsg: "大正解！中心から接点Tへ直角に線を引くと、直線と曲線の区切り目がハッキリわかるよ。",
        nodes: [
          { id: "O", label: "O（中心）", x: 132, y: 112, labelDy: 22 },
          { id: "T", label: "T（接点）", x: 132, y: 52, labelDy: -12 },
          { id: "P", label: "P", x: 228, y: 112, labelDy: 22 },
          { id: "S", label: "S", x: 88, y: 68, labelDx: -14, labelDy: -8 }
        ],
        targetPair: ["O", "T"],
        renderBg: function (solved) {
          let s = '<circle cx="132" cy="112" r="60" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" />';
          s += '<circle cx="228" cy="112" r="60" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" />';
          s += '<line x1="132" y1="52" x2="228" y2="52" stroke="#1976d2" stroke-width="3.2" />';
          s += '<path d="M 72 112 A 60 60 0 0 1 132 52" fill="none" stroke="#dc2626" stroke-width="3.2" />';
          if (solved) {
            s += '<rect x="132" y="52" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.8" />';
            s += '<line x1="228" y1="112" x2="228" y2="52" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" />';
          }
          return s;
        }
      }
    },

    /* ------------------------------------------------------------------
       Lab 10：転がり「コンパスの針」
       ------------------------------------------------------------------ */
    {
      id: "lab_rolling",
      group: "angle_curve",
      num: 10,
      title: "転がり「コンパスの針」",
      shortTitle: "転がり・コンパスの針",
      intro: "図形が直線の上や角を転がるとき、地面についた頂点が「コンパスの針（回転の中心）」になり、他の点はきれいな円弧を描いて動きます。「針はどこか」「半径はいくつか」「何度回ったか」の3つだけ追えば必ず解けます。",
      cues: [
        "正三角形・長方形・半円などが直線の上をすべらず転がる問題",
        "円が正方形などの外側をぐるっと1周転がる問題",
        "頂点Aや中心Oが動いたあとの線の長さを求めるとき"
      ],
      rule: "合言葉：転がり問題は「コンパスの針（中心）」「半径」「回る角度」の3点セットで追う！",
      defaultState: { mode: "tri", prog: 40 },
      renderExperiment: function (st) {
        const mode = st.mode || "tri";
        const prog = typeof st.prog === "number" ? st.prog : 40;

        let svg = '<svg class="geo-svg" viewBox="0 0 360 198" role="img" aria-label="転がりコンパスの針の実験">';
        svg += '<rect x="1" y="1" width="358" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />';

        let metricsHtml = "";

        if (mode === "tri") {
          /* 正三角形ABC（1辺74px＝3cm）が右へ1回転（120°回転を2回） */
          const y0 = 158;
          const L = 74;
          const h = L * Math.sqrt(3) / 2;
          const bx = 46, cx = bx + L, dx = cx + L;
          const deg = Math.PI / 180;

          svg += '<line x1="16" y1="' + y0 + '" x2="344" y2="' + y0 + '" stroke="#0f2942" stroke-width="2.2" />';
          /* 初期位置うっすら */
          svg += '<polygon points="' + bx + "," + y0 + " " + cx + "," + y0 + " " + (bx + L / 2) + "," + (y0 - h).toFixed(1) + '" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />';

          let p1, p2, p3, pinX, pinY, angleDisp;
          if (prog <= 50) {
            /* 第1回転：支点C(cx, y0)を中心に0°→120°時計回り */
            const t = prog / 50;
            const angDeg = 120 * t;
            angleDisp = Math.round(angDeg) + "°（1回目）";
            pinX = cx; pinY = y0;
            /* Aは初期(-120°)から(0°)へ */
            const aA = (-120 + angDeg) * deg;
            const aB = (-180 + angDeg) * deg;
            p1 = { x: cx + L * Math.cos(aA), y: y0 + L * Math.sin(aA) }; /* A */
            p2 = { x: cx + L * Math.cos(aB), y: y0 + L * Math.sin(aB) }; /* B */
            p3 = { x: cx, y: y0 }; /* C */

            /* 軌跡1（Aの円弧） */
            const ax0 = bx + L / 2, ay0 = y0 - h;
            if (angDeg > 1) {
              svg += '<path d="M ' + ax0.toFixed(1) + " " + ay0.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + p1.x.toFixed(1) + " " + p1.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3" />';
            }
          } else {
            /* 第2回転：支点A(dx, y0)を中心に0°→120° → Aは動かない（または第2回転は支点B'ならAが動く） */
            /* 第1回転終了時点でAが地面(dx, y0)に降りる → 第2回転はAを支点にするためAは静止 → ここでは2回目を「B'が次の支点」にするより、0〜50%で1回目(支点C、120°)、50〜100%で3回目(支点B''、120°)にするとAの2つの弧が見える！ */
            /* 正三角形ABCがC→A→Bと転がる場合：Aは1回目(支点C, 120°)、2回目(支点A, 静止)、3回目(支点B, 120°) */
            const ax0 = bx + L / 2, ay0 = y0 - h;
            svg += '<path d="M ' + ax0.toFixed(1) + " " + ay0.toFixed(1) + " A " + L + " " + L + " 0 0 1 " + dx + " " + y0 + '" fill="none" stroke="#dc2626" stroke-width="3" />';
            const t2 = (prog - 50) / 50;
            const angDeg = 120 * t2;
            angleDisp = "120°＋" + Math.round(angDeg) + "°";
            const pin2x = dx + L;
            pinX = pin2x; pinY = y0;
            /* Aは地面(dx, y0)＝(-180°)から(-60°)へ */
            const aA2 = (-180 + angDeg) * deg;
            const aC2 = (-120 + angDeg) * deg;
            p1 = { x: pin2x + L * Math.cos(aA2), y: y0 + L * Math.sin(aA2) };
            p3 = { x: pin2x + L * Math.cos(aC2), y: y0 + L * Math.sin(aC2) };
            p2 = { x: pin2x, y: y0 };
            if (angDeg > 1) {
              svg += '<path d="M ' + dx + " " + y0 + " A " + L + " " + L + " 0 0 1 " + p1.x.toFixed(1) + " " + p1.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3" />';
            }
          }

          /* 回転中の正三角形 */
          svg += '<polygon points="' + p1.x.toFixed(1) + "," + p1.y.toFixed(1) + " " + p2.x.toFixed(1) + "," + p2.y.toFixed(1) + " " + p3.x.toFixed(1) + "," + p3.y.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.72" stroke="#1976d2" stroke-width="2.2" />';
          /* コンパスの針（支点）と半径ライン */
          svg += '<line x1="' + pinX + '" y1="' + pinY + '" x2="' + p1.x.toFixed(1) + '" y2="' + p1.y.toFixed(1) + '" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" />';
          svg += '<circle cx="' + pinX + '" cy="' + pinY + '" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="2" />';
          svg += '<text x="' + pinX + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">針（中心）</text>';
          /* 追跡する頂点A */
          svg += '<circle cx="' + p1.x.toFixed(1) + '" cy="' + p1.y.toFixed(1) + '" r="5.5" fill="#1976d2" stroke="#ffffff" stroke-width="1.5" />';
          svg += '<text x="' + p1.x.toFixed(1) + '" y="' + (p1.y - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">A</text>';

          metricsHtml =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">半径（1辺）<strong>3 cm</strong></div>' +
            '<div class="lab-metric-pill is-highlight">回った角度<strong>' + angleDisp + "</strong></div>" +
            '<div class="lab-metric-pill">1回転の合計<strong>240°分</strong></div>' +
            "</div>";
        } else {
          /* ②正方形の角を転がる円（直線→角で90°回転） */
          const sx = 96, sy = 90, sL = 136, r = 28;
          svg += '<rect x="' + sx + '" y="' + sy + '" width="' + sL + '" height="' + 92 + '" fill="#f8fafc" stroke="#0f2942" stroke-width="2.2" />';
          svg += '<text x="' + (sx + sL / 2) + '" y="142" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">正方形の角を回る！</text>';

          let cx, cy, statusText;
          if (prog <= 45) {
            /* 上の辺を右へ直進 */
            const t = prog / 45;
            cx = sx + sL * t;
            cy = sy - r;
            statusText = "直線区間";
            svg += '<line x1="' + sx + '" y1="' + (sy - r) + '" x2="' + cx.toFixed(1) + '" y2="' + (sy - r) + '" stroke="#1976d2" stroke-width="3.2" />';
          } else if (prog <= 80) {
            /* 右上角(sx+sL, sy)をコンパスの針にして90°回転 */
            const t = (prog - 45) / 35;
            const ang = (-90 + 90 * t) * Math.PI / 180;
            cx = sx + sL + r * Math.cos(ang);
            cy = sy + r * Math.sin(ang);
            statusText = "角で" + Math.round(90 * t) + "°回転！";
            svg += '<line x1="' + sx + '" y1="' + (sy - r) + '" x2="' + (sx + sL) + '" y2="' + (sy - r) + '" stroke="#1976d2" stroke-width="3.2" />';
            svg += '<path d="M ' + (sx + sL) + " " + (sy - r) + " A " + r + " " + r + " 0 0 1 " + cx.toFixed(1) + " " + cy.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="3.2" />';
            svg += '<line x1="' + (sx + sL) + '" y1="' + sy + '" x2="' + cx.toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2" />';
          } else {
            /* 右の辺を下へ直進 */
            const t = (prog - 80) / 20;
            cx = sx + sL + r;
            cy = sy + 64 * t;
            statusText = "次の直線へ";
            svg += '<line x1="' + sx + '" y1="' + (sy - r) + '" x2="' + (sx + sL) + '" y2="' + (sy - r) + '" stroke="#1976d2" stroke-width="3.2" />';
            svg += '<path d="M ' + (sx + sL) + " " + (sy - r) + " A " + r + " " + r + " 0 0 1 " + (sx + sL + r) + " " + sy + '" fill="none" stroke="#dc2626" stroke-width="3.2" />';
            svg += '<line x1="' + (sx + sL + r) + '" y1="' + sy + '" x2="' + (sx + sL + r) + '" y2="' + cy.toFixed(1) + '" stroke="#1976d2" stroke-width="3.2" />';
          }

          /* 転がる円と中心O */
          svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r + '" fill="#dbeafe" fill-opacity="0.55" stroke="#1976d2" stroke-width="2" />';
          svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4" fill="#1d4ed8" />';
          /* 針（右上の角） */
          svg += '<circle cx="' + (sx + sL) + '" cy="' + sy + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />';
          svg += '<text x="' + (sx + sL - 18) + '" y="' + (sy + 18) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">針</text>';

          metricsHtml =
            '<div class="lab-metrics-strip">' +
            '<div class="lab-metric-pill">いまの動き<strong>' + statusText + "</strong></div>" +
            '<div class="lab-metric-pill is-highlight">1つの角<strong>90°の弧</strong></div>' +
            '<div class="lab-metric-pill">4つの角合計<strong>ちょうど円1個</strong></div>' +
            "</div>";
        }
        svg += "</svg>";

        return (
          '<div class="lab-svg-stage">' + svg + "</div>" +
          metricsHtml +
          '<div class="lab-controls-box">' +
          '<div class="lab-control-row">' +
          '<button type="button" class="lab-action-btn ' + (mode === "tri" ? "is-active" : "") + '" data-exp-set="mode:tri">① 正三角形の転がり</button>' +
          '<button type="button" class="lab-action-btn ' + (mode === "corner" ? "is-active" : "") + '" data-exp-set="mode:corner">② 角を回る円</button>' +
          "</div>" +
          '<label class="lab-slider-wrap"><span>コマ送りする</span>' +
          '<input type="range" class="lab-slider" data-exp-slider="prog" min="0" max="100" value="' + prog + '" />' +
          "</label>" +
          "</div>"
        );
      },
      mission: {
        prompt: "正三角形ABCが右へ倒れるときの「コンパスの針」と「動く頂点A」を結ぼう",
        hint: "右側の支点（点C）がコンパスの針になるよ。点Cと頂点Aを結んで半径を確認しよう。",
        okMsg: "バッチリ！点Cを針にして半径CA（1辺の長さ）で120°クルッと回るのが見えたね！",
        nodes: [
          { id: "A", label: "A（動く点）", x: 140, y: 50, labelDy: -12 },
          { id: "B", label: "B", x: 86, y: 144, labelDy: 22 },
          { id: "C", label: "C（右の角）", x: 194, y: 144, labelDy: 22 },
          { id: "D", label: "D", x: 302, y: 144, labelDy: 22 }
        ],
        targetPair: ["A", "C"],
        renderBg: function (solved) {
          let s = '<line x1="28" y1="144" x2="332" y2="144" stroke="#0f2942" stroke-width="2.2" />';
          s += '<polygon points="140,50 86,144 194,144" fill="#dbeafe" fill-opacity="0.55" stroke="#0f2942" stroke-width="2.2" />';
          s += '<text x="248" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#475569">右へ倒れる →</text>';
          if (solved) {
            s += '<path d="M 140 50 A 108 108 0 0 1 302 144" fill="none" stroke="#dc2626" stroke-width="2.8" />';
            s += '<text x="234" y="62" font-size="12" font-weight="bold" fill="#dc2626">120°の円弧！</text>';
          }
          return s;
        }
      }
    }
  ];

  global.ZukeiLabModules = global.ZukeiLabModules.concat(LABS_ANGLE_CURVE);
})(window);
