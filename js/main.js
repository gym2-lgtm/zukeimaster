/* ==========================================================================
   js/main.js
   図解マスター：全15ラボ実験室 ＆ 全5章タブ構成 メインコントローラ（v4）
   ========================================================================== */

(function (global) {
  "use strict";

  let activeLabGroup = "basic";
  let activeChapterId = "ch1";

  let activeStage = null;
  let activeInstance = null;
  let activeMode = "navi";
  let stepIndex = 0;
  let diagramReveal = 0;
  let diagramMoved = false;
  let stepExpFlags = {};
  let dominoLogs = [];
  let soloHintStep = 0;
  let numericInput = "";
  let inputLocked = false;
  let keypadOpen = false;
  let lastParamByStage = {};

  let padEnabled = false;
  let padColor = "#dc2626";
  let foldAnimRaf = null;

  let pinBuffer = "";
  let pinSuccessCallback = null;
  let toastTimer = null;
  let audioCtx = null;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast-banner");
    if (!el) return;
    el.textContent = String(msg || "");
    el.hidden = false;
    if (toastTimer) global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(function () { el.hidden = true; }, 2600);
  }

  function playTone(freq, durationSec, type, gainVal) {
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type || "sine";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(gainVal || 0.08, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + durationSec);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + durationSec);
    } catch (e) {
      /* ignore */
    }
  }

  function playOkSound() {
    playTone(587.3, 0.11, "triangle", 0.09);
    global.setTimeout(function () { playTone(880, 0.18, "triangle", 0.09); }, 90);
  }

  function playNgSound() {
    playTone(220, 0.16, "sawtooth", 0.05);
  }

  function playClearSound() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      global.setTimeout(function () { playTone(f, 0.22, "triangle", 0.09); }, i * 95);
    });
  }

  function getCurrentUnit() {
    if (!activeInstance) return "";
    if (activeMode === "navi") {
      const st = activeInstance.steps[stepIndex];
      return st ? (st.unit != null ? st.unit : "") : "";
    }
    return activeInstance.unit || "";
  }

  function syncKeypadStateUi() {
    const dock = document.getElementById("play-keypad-dock");
    const backdrop = document.getElementById("play-keypad-backdrop");
    const slotBtn = document.getElementById("btn-open-keypad");
    const toggleChip = document.getElementById("btn-toggle-keypad-chip");
    const prevVal = document.getElementById("keypad-preview-val");
    const prevUnit = document.getElementById("keypad-preview-unit");

    if (dock) dock.hidden = !keypadOpen;
    if (backdrop) backdrop.hidden = !keypadOpen;
    if (slotBtn) slotBtn.classList.toggle("is-open", keypadOpen);
    if (toggleChip) {
      toggleChip.classList.toggle("is-open", keypadOpen);
      toggleChip.textContent = keypadOpen ? "テンキーをとじる" : "テンキーをひらく";
    }
    if (prevVal) prevVal.textContent = numericInput || "？";
    if (prevUnit) prevUnit.textContent = getCurrentUnit();
  }

  function openKeypad() {
    if (inputLocked || !activeInstance) return;
    if (activeMode === "navi") {
      const step = activeInstance.steps[stepIndex];
      if (!step || step.type !== "number") return;
    }
    keypadOpen = true;
    syncKeypadStateUi();
  }

  function closeKeypad() {
    keypadOpen = false;
    syncKeypadStateUi();
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(function (sec) {
      sec.hidden = sec.id !== id;
    });
    if (id !== "screen-play") closeKeypad();
    document.body.classList.toggle("is-playing", id === "screen-play");
    global.scrollTo(0, 0);
  }

  /* ----------------------------------------------------------------------
     ホーム画面描画（3タブ×15ラボ ＋ 全5章ステージタブ ＋ メンバー切替）
     ---------------------------------------------------------------------- */
  function renderHome() {
    const st = global.ZukeiStore.getStore();
    const m = global.ZukeiStore.getActiveMember();

    const totalLabs = global.ZukeiLabs ? global.ZukeiLabs.getAllLabs().length : 15;
    const totalStageBadges = global.ZukeiAreaData ? global.ZukeiAreaData.STAGES.length * 2 : 8;

    const nameEl = document.getElementById("topbar-member-name");
    const starEl = document.getElementById("topbar-stars");
    if (nameEl) nameEl.textContent = m.name;
    if (starEl) starEl.textContent = global.ZukeiStore.countClearedTotal(m) + " / " + (totalLabs + totalStageBadges);

    /* 実験室3タブ同期＆一覧描画 */
    document.querySelectorAll("#home-lab-tabs .segment-tab").forEach(function (tab) {
      tab.classList.toggle("is-active", tab.getAttribute("data-lab-group") === activeLabGroup);
    });
    if (global.ZukeiLabs) {
      global.ZukeiLabs.renderHomeGrid(m, activeLabGroup, openLabScreen);
    }

    /* 章タブ同期＆ステージ一覧描画 */
    document.querySelectorAll("#home-chapter-tabs .chapter-tab").forEach(function (tab) {
      tab.classList.toggle("is-active", tab.getAttribute("data-chapter") === activeChapterId);
    });

    const listEl = document.getElementById("home-stage-list");
    if (listEl && global.ZukeiAreaData) {
      const stages = global.ZukeiAreaData.getStagesByChapter(activeChapterId);
      if (stages.length > 0) {
        listEl.innerHTML = stages.map(function (stage) {
          const rec = (m.stages && m.stages[stage.id]) || { naviCleared: 0, soloCleared: 0, noHintCleared: 0 };
          const naviDone = rec.naviCleared > 0;
          const soloDone = rec.soloCleared > 0;
          const allDone = naviDone && soloDone;
          const badgeCls = allDone ? "is-green" : naviDone ? "is-orange" : "";

          return (
            '<article class="stage-card ' + (allDone ? "is-all-clear" : "") + '">' +
            '<div class="card-row">' +
            '<div class="badge-square ' + badgeCls + '"><span class="badge-kicker">STAGE</span><strong class="badge-num">' + stage.num + "</strong></div>" +
            '<div class="card-row-body">' +
            '<div class="stage-meta-row">' +
            '<span class="status-pill is-blue">' + esc(stage.weaponTag) + "</span>" +
            (naviDone ? '<span class="status-pill is-green">ナビ済</span>' : "") +
            (soloDone ? '<span class="status-pill is-orange">' + (rec.noHintCleared > 0 ? "ノーヒント制覇" : "自力済") + "</span>" : "") +
            "</div>" +
            '<h3 class="card-title">' + esc(stage.title) + "</h3>" +
            "</div>" +
            "</div>" +
            '<div class="stage-action-grid">' +
            '<button type="button" class="stage-mode-btn is-navi" data-stage="' + esc(stage.id) + '" data-mode="navi">作戦＆ナビ</button>' +
            '<button type="button" class="stage-mode-btn is-solo" data-stage="' + esc(stage.id) + '" data-mode="solo">自力チャレンジ</button>' +
            "</div>" +
            "</article>"
          );
        }).join("");

        listEl.onclick = function (ev) {
          const btn = ev.target.closest("button[data-stage]");
          if (!btn) return;
          const sid = btn.getAttribute("data-stage");
          const mode = btn.getAttribute("data-mode");
          if (mode === "navi") openBriefingScreen(sid);
          else startStage(sid, "solo");
        };
      } else {
        /* 準備中の章は、先に習得しておくべき対応ラボへのショートカットを表示 */
        const ch = global.ZukeiAreaData.getChapterById(activeChapterId);
        const recHtml = (ch.recLabs || []).map(function (lid) {
          const lab = global.ZukeiLabs ? global.ZukeiLabs.getLabById(lid) : null;
          if (!lab) return "";
          const done = global.ZukeiStore.isLabDone(lid, m);
          return (
            '<button type="button" class="knowledge-chip-btn" data-open-lab="' + esc(lid) + '">' +
            '<span class="knowledge-chip-title">Lab ' + lab.num + "：" + esc(lab.shortTitle) + (done ? "（習得済）" : "") + "</span>" +
            '<span class="knowledge-chip-arrow">実験へ ＞</span>' +
            "</button>"
          );
        }).join("");

        listEl.innerHTML =
          '<div class="chapter-placeholder">' +
          '<h3 class="chapter-placeholder-title">' + esc(ch.name) + "</h3>" +
          '<p class="chapter-placeholder-sub">この章の実践問題を追加する前に、下の対応ラボを習得しておくとスムーズに解けます。</p>' +
          '<div class="knowledge-chip-list">' + recHtml + "</div>" +
          "</div>";

        listEl.onclick = function (ev) {
          const btn = ev.target.closest("button[data-open-lab]");
          if (btn) openLabScreen(btn.getAttribute("data-open-lab"));
        };
      }
    }

    const pillsEl = document.getElementById("home-member-pills");
    if (pillsEl) {
      pillsEl.innerHTML = st.members
        .map(function (mem) {
          return (
            '<button type="button" class="member-pill ' + (mem.id === m.id ? "is-active" : "") +
            '" data-member-id="' + esc(mem.id) + '">' + esc(mem.name) + "</button>"
          );
        })
        .join("");

      pillsEl.onclick = function (ev) {
        const btn = ev.target.closest("button[data-member-id]");
        if (!btn) return;
        global.ZukeiStore.setActiveMember(btn.getAttribute("data-member-id"));
        renderHome();
        showToast("プレイヤーを「" + global.ZukeiStore.getActiveMember().name + "」に切り替えました。");
      };
    }
  }

  /* ----------------------------------------------------------------------
     図形実験室（全15ラボ）起動＆ミニ復習モーダル
     ---------------------------------------------------------------------- */
  function openLabScreen(labId) {
    if (!global.ZukeiLabs) return;
    const lab = global.ZukeiLabs.getLabById(labId);
    if (lab && lab.group) activeLabGroup = lab.group;
    showScreen("screen-lab");
    global.ZukeiLabs.openLab(labId, {
      onLabCleared: function (clearedLab) {
        playClearSound();
        showToast("Lab " + clearedLab.num + "「" + clearedLab.shortTitle + "」を習得しました！");
      },
      onWrong: function () {
        playNgSound();
      },
      onOpenLab: function (nextId) {
        openLabScreen(nextId);
      },
      onExit: function () {
        showScreen("screen-home");
        renderHome();
      }
    });
  }

  function openLabRefModal(labId) {
    if (!global.ZukeiLabs) return;
    const lab = global.ZukeiLabs.getLabById(labId);
    const modal = document.getElementById("modal-lab-ref");
    const badge = document.getElementById("lab-ref-badge");
    const title = document.getElementById("lab-ref-title");
    const body = document.getElementById("lab-ref-body");
    if (!modal || !lab) return;

    if (badge) badge.textContent = "Lab " + lab.num + " ｜ 実験室メモ";
    if (title) title.textContent = lab.title;
    if (body) body.innerHTML = global.ZukeiLabs.renderRefModalContent(labId);
    modal.hidden = false;
  }

  /* ----------------------------------------------------------------------
     作戦ブリーフィング画面（知識チップ1行表示）
     ---------------------------------------------------------------------- */
  function buildKnowledgeChipsHtml(labIds) {
    const labels = ["知識A", "知識B", "知識C"];
    return (labIds || [])
      .map(function (lid, idx) {
        const lab = global.ZukeiLabs ? global.ZukeiLabs.getLabById(lid) : null;
        if (!lab) return "";
        const done = global.ZukeiStore && global.ZukeiStore.isLabDone(lid);
        return (
          '<button type="button" class="knowledge-chip-btn" data-ref-lab="' + esc(lid) + '">' +
          '<span class="knowledge-chip-title">【' + labels[idx] + "】Lab " + lab.num + "：" + esc(lab.shortTitle) + (done ? "（習得済）" : "") + "</span>" +
          '<span class="knowledge-chip-arrow">復習 ＞</span>' +
          "</button>"
        );
      })
      .join("");
  }

  function openBriefingScreen(stageId) {
    activeStage = global.ZukeiAreaData.getStageById(stageId);
    const b = activeStage.briefing;
    const previewInst = activeStage.buildInstance("navi", null);

    document.getElementById("briefing-badge").textContent = "Stage " + activeStage.num + " ｜ 作戦ブリーフィング";
    document.getElementById("briefing-stage-title").textContent = activeStage.title;
    document.getElementById("briefing-preview-svg").innerHTML = activeStage.renderSvg(previewInst.params, { reveal: 0, moved: false });
    const probEl = document.getElementById("briefing-problem-text");
    if (probEl) probEl.textContent = previewInst.problemText || "";
    document.getElementById("briefing-feature").textContent = b.feature;

    const kList = document.getElementById("briefing-knowledge-list");
    kList.innerHTML = buildKnowledgeChipsHtml(b.labIds);
    kList.onclick = function (ev) {
      const btn = ev.target.closest("button[data-ref-lab]");
      if (btn) openLabRefModal(btn.getAttribute("data-ref-lab"));
    };

    const rList = document.getElementById("briefing-roadmap");
    rList.innerHTML = b.roadmap.map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("");

    document.getElementById("btn-briefing-start").onclick = function () {
      startStage(stageId, "navi");
    };

    showScreen("screen-briefing");
  }

  function openBriefingRefModal() {
    if (!activeStage || !activeStage.briefing) return;
    const b = activeStage.briefing;
    const modal = document.getElementById("modal-briefing-ref");
    const body = document.getElementById("briefing-ref-body");
    if (!modal || !body) return;

    body.innerHTML =
      '<div class="briefing-block"><h3 class="briefing-label">1. この図形の特徴</h3><p class="briefing-text">' + esc(b.feature) + "</p></div>" +
      '<div class="briefing-block"><h3 class="briefing-label">2. 使う大切な知識</h3><div class="knowledge-chip-list">' + buildKnowledgeChipsHtml(b.labIds) + "</div></div>" +
      '<div class="briefing-block is-roadmap"><h3 class="briefing-label">3. ゴールまでのあらすじ</h3><ol class="briefing-roadmap-list">' +
      b.roadmap.map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("") + "</ol></div>";

    body.onclick = function (ev) {
      const btn = ev.target.closest("button[data-ref-lab]");
      if (btn) openLabRefModal(btn.getAttribute("data-ref-lab"));
    };
    modal.hidden = false;
  }

  /* ----------------------------------------------------------------------
     プレイ画面：開始・図解描画・折り返しアニメーション・ミニ実験
     ---------------------------------------------------------------------- */
  function startStage(stageId, mode) {
    activeStage = global.ZukeiAreaData.getStageById(stageId);
    activeMode = mode === "solo" ? "solo" : "navi";

    const prevKey = lastParamByStage[stageId];
    activeInstance = activeStage.buildInstance(activeMode, prevKey);
    lastParamByStage[stageId] = activeInstance.paramKey;

    stepIndex = 0;
    diagramMoved = false;
    stepExpFlags = {};
    dominoLogs = [];
    soloHintStep = 0;
    numericInput = "";
    inputLocked = false;
    closeKeypad();

    diagramReveal = activeMode === "navi" && activeInstance.steps[0]
      ? activeInstance.steps[0].revealDuring
      : 0;

    setScratchpadEnabled(false);
    if (global.ZukeiScratchpad) global.ZukeiScratchpad.clear();

    const modeBadge = document.getElementById("play-mode-badge");
    const titleEl = document.getElementById("play-stage-title");
    const probEl = document.getElementById("play-problem-text");
    const briefBtn = document.getElementById("btn-play-briefing");

    if (modeBadge) {
      modeBadge.textContent = activeMode === "navi" ? "ナビつき練習" : "自力チャレンジ";
      modeBadge.className = "status-pill " + (activeMode === "navi" ? "is-blue" : "is-orange");
    }
    if (titleEl) titleEl.textContent = "Stage " + activeStage.num + "：" + activeStage.title;
    if (probEl) probEl.textContent = activeInstance.problemText;
    if (briefBtn) briefBtn.hidden = activeMode !== "navi";

    showScreen("screen-play");
    renderDiagram(false);
    renderPlayWorkArea();

    global.requestAnimationFrame(function () {
      if (global.ZukeiScratchpad) global.ZukeiScratchpad.resize();
    });
  }

  function renderDiagram(shouldAnimateFold) {
    const host = document.getElementById("diagram-svg-host");
    const expToolBtn = document.getElementById("btn-stage-experiment");
    if (!host || !activeStage || !activeInstance) return;

    if (foldAnimRaf) {
      global.cancelAnimationFrame(foldAnimRaf);
      foldAnimRaf = null;
    }

    const renderMoved = shouldAnimateFold ? false : diagramMoved;
    host.innerHTML = activeStage.renderSvg(activeInstance.params, {
      reveal: diagramReveal,
      moved: renderMoved,
      expFlags: stepExpFlags
    });

    if (expToolBtn) {
      const curStep = activeMode === "navi" ? activeInstance.steps[stepIndex] : null;
      if (curStep && curStep.experiment) {
        expToolBtn.hidden = false;
        const done = Boolean(stepExpFlags[curStep.experiment.key]);
        expToolBtn.textContent = done ? "もとに戻す" : curStep.experiment.buttonLabel;
        expToolBtn.onclick = function () { toggleStepExperiment(curStep.experiment); };
      } else if (activeStage.hasAnim && diagramMoved) {
        expToolBtn.hidden = false;
        expToolBtn.textContent = "折り返し再生";
        expToolBtn.onclick = function () { renderDiagram(true); };
      } else {
        expToolBtn.hidden = true;
        expToolBtn.onclick = null;
      }
    }

    if (shouldAnimateFold && diagramMoved) {
      runFoldAnimation();
    }

    global.requestAnimationFrame(function () {
      if (global.ZukeiScratchpad) global.ZukeiScratchpad.resize();
    });
  }

  function toggleStepExperiment(expDef) {
    if (!expDef) return;
    const nextVal = !stepExpFlags[expDef.key];
    stepExpFlags[expDef.key] = nextVal;
    playTone(nextVal ? 660 : 440, 0.1, "triangle", 0.07);
    renderDiagram(false);
    renderPlayWorkArea();
  }

  function runFoldAnimation() {
    const piece = document.getElementById("anim-fold-piece");
    if (!piece) return;

    if (foldAnimRaf) global.cancelAnimationFrame(foldAnimRaf);
    const start = performance.now();
    const duration = 900;

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const sy = 1 - 2 * ease;
      piece.setAttribute("transform", "rotate(45) scale(1, " + sy.toFixed(4) + ") rotate(-45)");

      if (t >= 0.5) {
        const path = piece.querySelector("path");
        if (path) {
          path.setAttribute("fill", "#fb923c");
          path.setAttribute("stroke", "#c2410c");
        }
      }

      if (t < 1) foldAnimRaf = global.requestAnimationFrame(tick);
      else foldAnimRaf = null;
    }
    foldAnimRaf = global.requestAnimationFrame(tick);
  }

  function renderPlayWorkArea() {
    const dominoBar = document.getElementById("domino-progress-bar");
    const logList = document.getElementById("domino-log-list");
    const hintBar = document.getElementById("play-hint-bar");
    const hintBtn = document.getElementById("btn-solo-hint");
    const hintBox = document.getElementById("play-hint-box");
    const stepCard = document.getElementById("play-step-card");
    const fbBox = document.getElementById("play-feedback-box");
    const dock = document.getElementById("play-keypad-dock");

    if (fbBox) {
      fbBox.hidden = true;
      fbBox.textContent = "";
      fbBox.className = "feedback-box";
    }

    if (activeMode === "navi") {
      if (hintBar) hintBar.hidden = true;

      if (dominoBar) {
        dominoBar.hidden = false;
        dominoBar.innerHTML = activeInstance.steps
          .map(function (s, idx) {
            const cls = idx < stepIndex ? "is-done" : idx === stepIndex ? "is-active" : "";
            return '<div class="domino-pip ' + cls + '">Step ' + (idx + 1) + "</div>";
          })
          .join("");
      }

      if (logList) {
        logList.hidden = dominoLogs.length === 0;
        logList.innerHTML = dominoLogs
          .map(function (txt) { return '<div class="domino-log-item">' + esc(txt) + "</div>"; })
          .join("");
      }

      const step = activeInstance.steps[stepIndex];
      if (!step) return;

      const labObj = step.labId && global.ZukeiLabs ? global.ZukeiLabs.getLabById(step.labId) : null;
      const labBtnHtml = labObj
        ? '<button type="button" class="step-lab-link" data-step-lab="' + esc(labObj.id) + '">Lab ' + labObj.num + "「" + esc(labObj.shortTitle) + "」を確認</button>"
        : "";

      let expHtml = "";
      if (step.experiment) {
        const done = Boolean(stepExpFlags[step.experiment.key]);
        expHtml =
          '<div class="step-exp-prompt-box">' +
          '<button type="button" id="btn-inline-step-exp" class="primary-btn ' + (done ? "" : "is-orange") + '">' +
          esc(done ? step.experiment.doneLabel + "（もとに戻す）" : step.experiment.buttonLabel) +
          "</button>" +
          (done ? '<p class="step-sub-guide" style="color:#9a3412;font-weight:bold;">' + esc(step.experiment.note) + "</p>" : "") +
          "</div>";
      }

      const buildAnswerBoxHtml = function (unitStr) {
        const isEmpty = !numericInput;
        const valHtml = isEmpty
          ? '<svg class="answer-slot-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="11" x2="10" y2="11"></line><line x1="14" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="10" y2="15"></line><line x1="14" y1="15" x2="16" y2="15"></line></svg><span>タップして入力</span>'
          : esc(numericInput);
        return (
          '<div class="answer-input-wrap">' +
          '<div class="answer-display-row">' +
          '<button type="button" id="btn-open-keypad" class="answer-slot-btn ' + (isEmpty ? "is-empty" : "") + (keypadOpen ? " is-open" : "") + '">' +
          '<span id="play-answer-slot">' + valHtml + "</span>" +
          "</button>" +
          (unitStr ? '<span class="answer-unit">' + esc(unitStr) + "</span>" : "") +
          '<button type="button" id="btn-inline-submit" class="inline-submit-btn">答える</button>' +
          "</div>" +
          '<div class="answer-helper-row">' +
          '<span class="answer-helper-note">PCはそのまま数字キーで入力OK</span>' +
          '<button type="button" id="btn-toggle-keypad-chip" class="keypad-toggle-chip ' + (keypadOpen ? "is-open" : "") + '">' + (keypadOpen ? "テンキーをとじる" : "テンキーをひらく") + "</button>" +
          "</div>" +
          "</div>"
        );
      };

      if (step.type === "choice") {
        closeKeypad();
        stepCard.innerHTML =
          '<div class="step-top-row"><span class="step-kicker">' + esc(step.kicker) + "</span>" + labBtnHtml + "</div>" +
          '<p class="step-prompt">' + esc(step.prompt) + "</p>" +
          expHtml +
          '<p class="step-sub-guide">' + esc(step.subGuide) + "</p>" +
          '<div class="choice-grid">' +
          step.choices
            .map(function (ch, idx) {
              return '<button type="button" class="choice-btn" data-choice-idx="' + idx + '">' + esc(ch.label) + "</button>";
            })
            .join("") +
          "</div>";
      } else {
        syncKeypadStateUi();
        stepCard.innerHTML =
          '<div class="step-top-row"><span class="step-kicker">' + esc(step.kicker) + "</span>" + labBtnHtml + "</div>" +
          '<p class="step-prompt">' + esc(step.prompt) + "</p>" +
          expHtml +
          '<p class="step-sub-guide">' + esc(step.subGuide) + "</p>" +
          buildAnswerBoxHtml(step.unit != null ? step.unit : "cm²");
      }

      stepCard.onclick = function (ev) {
        const labBtn = ev.target.closest("button[data-step-lab]");
        if (labBtn) {
          openLabRefModal(labBtn.getAttribute("data-step-lab"));
          return;
        }
        const expBtn = ev.target.closest("#btn-inline-step-exp");
        if (expBtn && step.experiment) {
          toggleStepExperiment(step.experiment);
          return;
        }
        if (ev.target.closest("#btn-open-keypad")) {
          if (keypadOpen) closeKeypad();
          else openKeypad();
          return;
        }
        if (ev.target.closest("#btn-toggle-keypad-chip")) {
          if (keypadOpen) closeKeypad();
          else openKeypad();
          return;
        }
        if (ev.target.closest("#btn-inline-submit")) {
          submitNumericAnswer();
          return;
        }
        if (inputLocked || step.type !== "choice") return;
        const chBtn = ev.target.closest("button[data-choice-idx]");
        if (!chBtn) return;
        const idx = Number(chBtn.getAttribute("data-choice-idx"));
        handleChoiceAnswer(step, step.choices[idx]);
      };
    } else {
      if (dominoBar) dominoBar.hidden = true;
      if (logList) logList.hidden = true;
      if (hintBar) hintBar.hidden = false;
      syncKeypadStateUi();

      if (hintBtn) {
        const maxH = activeInstance.soloHints.length;
        hintBtn.textContent = "ヒントを見る（" + soloHintStep + " / " + maxH + "）";
        hintBtn.disabled = soloHintStep >= maxH;
      }
      if (hintBox) {
        hintBox.hidden = soloHintStep === 0;
        hintBox.innerHTML = activeInstance.soloHints
          .slice(0, soloHintStep)
          .map(function (h) { return '<div class="solo-hint-item">' + esc(h) + "</div>"; })
          .join("");
      }

      const isEmptySolo = !numericInput;
      const soloValHtml = isEmptySolo
        ? '<svg class="answer-slot-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="11" x2="10" y2="11"></line><line x1="14" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="10" y2="15"></line><line x1="14" y1="15" x2="16" y2="15"></line></svg><span>タップして入力</span>'
        : esc(numericInput);

      stepCard.innerHTML =
        '<span class="step-kicker">自力チャレンジ ｜ 紙と鉛筆で計算して答えよう</span>' +
        '<p class="step-prompt">' + esc(activeInstance.soloPrompt || ("かげをつけた部分の面積は何 " + activeInstance.unit + " ですか？")) + "</p>" +
        '<p class="step-sub-guide">必要なら図の上の「メモ」で補助線を引いて考えてみよう。</p>' +
        '<div class="answer-input-wrap">' +
        '<div class="answer-display-row">' +
        '<button type="button" id="btn-open-keypad" class="answer-slot-btn ' + (isEmptySolo ? "is-empty" : "") + (keypadOpen ? " is-open" : "") + '">' +
        '<span id="play-answer-slot">' + soloValHtml + "</span>" +
        "</button>" +
        (activeInstance.unit ? '<span class="answer-unit">' + esc(activeInstance.unit) + "</span>" : "") +
        '<button type="button" id="btn-inline-submit" class="inline-submit-btn">答える</button>' +
        "</div>" +
        '<div class="answer-helper-row">' +
        '<span class="answer-helper-note">PCはそのまま数字キーで入力OK</span>' +
        '<button type="button" id="btn-toggle-keypad-chip" class="keypad-toggle-chip ' + (keypadOpen ? "is-open" : "") + '">' + (keypadOpen ? "テンキーをとじる" : "テンキーをひらく") + "</button>" +
        "</div>" +
        "</div>";

      stepCard.onclick = function (ev) {
        if (ev.target.closest("#btn-open-keypad") || ev.target.closest("#btn-toggle-keypad-chip")) {
          if (keypadOpen) closeKeypad();
          else openKeypad();
          return;
        }
        if (ev.target.closest("#btn-inline-submit")) {
          submitNumericAnswer();
          return;
        }
      };
    }
  }

  function updateAnswerSlot() {
    const slotBtn = document.getElementById("btn-open-keypad");
    const slot = document.getElementById("play-answer-slot");
    const isEmpty = !numericInput;
    if (slotBtn) slotBtn.classList.toggle("is-empty", isEmpty);
    if (slot) {
      if (isEmpty) {
        slot.innerHTML = '<svg class="answer-slot-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="11" x2="10" y2="11"></line><line x1="14" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="10" y2="15"></line><line x1="14" y1="15" x2="16" y2="15"></line></svg><span>タップして入力</span>';
      } else {
        slot.textContent = numericInput;
      }
    }
    const prevVal = document.getElementById("keypad-preview-val");
    if (prevVal) prevVal.textContent = numericInput || "？";
  }

  function showFeedback(isOk, text) {
    const fbBox = document.getElementById("play-feedback-box");
    if (!fbBox) return;
    fbBox.hidden = false;
    fbBox.className = "feedback-box " + (isOk ? "is-ok" : "is-ng");
    fbBox.textContent = text;
    const sc = document.getElementById("play-scroll-area");
    if (sc) sc.scrollTop = sc.scrollHeight;
  }

  function handleChoiceAnswer(step, picked) {
    if (!picked) return;
    if (picked.ok) {
      playOkSound();
      completeCurrentNaviStep(step);
    } else {
      playNgSound();
      showFeedback(false, "おしい！ヒント：" + step.wrongHint);
    }
  }

  function completeCurrentNaviStep(step) {
    inputLocked = true;
    closeKeypad();
    dominoLogs.push(step.logText);

    const shouldAnimFold = Boolean(step.triggerFold && !diagramMoved);
    if (step.triggerFold) diagramMoved = true;

    if (shouldAnimFold) {
      renderDiagram(true);
    }
    showFeedback(true, "正解！つぎのステップへ進もう。");

    const waitMs = shouldAnimFold ? 1150 : 620;
    global.setTimeout(function () {
      inputLocked = false;
      numericInput = "";
      stepIndex += 1;
      if (stepIndex >= activeInstance.steps.length) {
        finishStage();
      } else {
        const nextStep = activeInstance.steps[stepIndex];
        diagramReveal = nextStep.revealDuring;
        renderDiagram(false);
        renderPlayWorkArea();
      }
    }, waitMs);
  }

  function submitNumericAnswer() {
    if (inputLocked) return;
    if (!numericInput || numericInput === ".") {
      showToast("数字を入力してから「答える」を押してください。");
      return;
    }

    const userVal = Number(numericInput);
    if (!Number.isFinite(userVal)) {
      showToast("正しい数字を入力してください。");
      return;
    }

    if (activeMode === "navi") {
      const step = activeInstance.steps[stepIndex];
      if (!step || step.type !== "number") return;
      if (Math.abs(userVal - Number(step.answer)) < 0.001) {
        playOkSound();
        completeCurrentNaviStep(step);
      } else {
        playNgSound();
        if (global.innerWidth < 840) closeKeypad();
        showFeedback(false, "おしい！もう一度紙で計算してみよう。ヒント：" + step.wrongHint);
      }
    } else {
      if (Math.abs(userVal - Number(activeInstance.finalAnswer)) < 0.001) {
        finishStage();
      } else {
        playNgSound();
        if (global.innerWidth < 840) closeKeypad();
        showFeedback(false, "おしい！計算を見直すか、上の「ヒントを見る」を1段階だけ開いてみよう。");
      }
    }
  }

  function handleKeypad(key) {
    if (inputLocked) return;
    if (activeMode === "navi") {
      const step = activeInstance.steps[stepIndex];
      if (!step || step.type !== "number") return;
    }

    if (key === "ENTER") {
      submitNumericAnswer();
      return;
    }
    if (key === "BS") numericInput = numericInput.slice(0, -1);
    else if (key === "C") numericInput = "";
    else if (key === ".") {
      if (numericInput.indexOf(".") === -1) numericInput = numericInput ? numericInput + "." : "0.";
    } else if (key === "00") {
      if (numericInput && numericInput !== "0" && numericInput.length <= 7) numericInput += "00";
    } else {
      if (numericInput.length < 9) numericInput = numericInput === "0" ? key : numericInput + key;
    }
    updateAnswerSlot();
  }

  function revealNextSoloHint() {
    if (activeMode !== "solo" || !activeInstance) return;
    const maxH = activeInstance.soloHints.length;
    if (soloHintStep >= maxH) return;

    soloHintStep += 1;
    diagramReveal = Math.max(diagramReveal, soloHintStep);

    let animateNow = false;
    if (activeStage.hasAnim && soloHintStep >= 2 && !diagramMoved) {
      diagramMoved = true;
      animateNow = true;
    }
    if (soloHintStep >= 2) {
      stepExpFlags.showHeight = true;
      stepExpFlags.mirror30 = true;
      stepExpFlags.merge180 = true;
      stepExpFlags.rotBack = true;
      stepExpFlags.showMarks = true;
      stepExpFlags.showParallel = true;
      stepExpFlags.showSlipper = true;
      stepExpFlags.showBeam = true;
      stepExpFlags.mirror21 = true;
      stepExpFlags.showExtend = true;
      stepExpFlags.sortRope = true;
      stepExpFlags.sortRope6 = true;
      stepExpFlags.groupPi = true;
      stepExpFlags.sortRing = true;
      stepExpFlags.mergeArcs = true;
      stepExpFlags.beamOnigiri = true;
      stepExpFlags.beamCushion = true;
      stepExpFlags.mergeReuleaux = true;
      stepExpFlags.beamCircles3 = true;
      stepExpFlags.splitClover4 = true;
      stepExpFlags.splitOuter = true;
      stepExpFlags.colorSpiral = true;
      stepExpFlags.rollTri = true;
      stepExpFlags.rollRect = true;
      stepExpFlags.rollSector = true;
      stepExpFlags.sortSqOut = true;
      stepExpFlags.sortTriOut = true;
      stepExpFlags.rollSqIn = true;
      stepExpFlags.mergeRakusei = true;
      stepExpFlags.trick221 = true;
      stepExpFlags.line223 = true;
      stepExpFlags.beam102 = true;
      stepExpFlags.beam103 = true;
      stepExpFlags.ratio115 = true;
      stepExpFlags.ext254 = true;
      stepExpFlags.rot255 = true;
    }

    playTone(520, 0.09, "sine", 0.06);
    renderDiagram(animateNow);
    renderPlayWorkArea();
  }

  function finishStage() {
    const usedHint = activeMode === "solo" && soloHintStep > 0;
    global.ZukeiStore.recordStageClear(activeStage.id, activeMode, usedHint);
    playClearSound();

    const badgeEl = document.getElementById("clear-badge");
    const titleEl = document.getElementById("clear-title");
    const subEl = document.getElementById("clear-sub");
    const diagHost = document.getElementById("clear-diagram-host");
    const stepsEl = document.getElementById("clear-summary-steps");
    const soloBtn = document.getElementById("btn-clear-solo");

    if (badgeEl) {
      badgeEl.textContent =
        activeMode === "navi" ? "作戦＆ナビクリア！" :
        usedHint ? "自力チャレンジクリア！" : "ノーヒント自力制覇！";
    }
    if (titleEl) titleEl.textContent = "Stage " + activeStage.num + "：答え " + activeInstance.finalAnswer + " " + activeInstance.unit;
    if (subEl) {
      subEl.textContent =
        activeMode === "navi"
          ? "解き方の根拠がつかめたね！次は数字を変えた「自力チャレンジ」に挑戦してみよう。"
          : usedHint
            ? "ヒントを活かして解き切ったね！次はノーヒントで別数値に挑戦してみよう。"
            : "見事ノーヒントで解き切りました！この型は完全に自分の武器になったね。";
    }

    if (diagHost) {
      diagHost.innerHTML = activeStage.renderSvg(activeInstance.params, {
        reveal: 5,
        moved: Boolean(activeStage.hasAnim),
        expFlags: { showHeight: true, mirror30: true, merge180: true, rotBack: true, showMarks: true, showParallel: true, showSlipper: true, showBeam: true, mirror21: true, showExtend: true, sortRope: true, sortRope6: true, groupPi: true, sortRing: true, mergeArcs: true, beamOnigiri: true, beamCushion: true, mergeReuleaux: true, beamCircles3: true, splitClover4: true, splitOuter: true, colorSpiral: true, rollTri: true, rollRect: true, rollSector: true, sortSqOut: true, sortTriOut: true, rollSqIn: true, mergeRakusei: true, trick221: true, line223: true, beam102: true, beam103: true, ratio115: true, ext254: true, rot255: true }
      });
    }

    if (stepsEl) {
      stepsEl.innerHTML = activeInstance.summarySteps
        .map(function (line) { return "<li>" + esc(line) + "</li>"; })
        .join("");
    }

    if (soloBtn) {
      if (activeMode === "navi") {
        soloBtn.hidden = false;
        soloBtn.textContent = "数値替え「自力チャレンジ」へ進む";
        soloBtn.onclick = function () { startStage(activeStage.id, "solo"); };
      } else {
        const chStages = global.ZukeiAreaData.getStagesByChapter(activeStage.chapter || "ch1");
        const nextStage = chStages.find(function (s) { return s.num === activeStage.num + 1; });
        if (nextStage) {
          soloBtn.hidden = false;
          soloBtn.textContent = "次の Stage " + nextStage.num + "（作戦ブリーフィング）へ進む";
          soloBtn.onclick = function () { openBriefingScreen(nextStage.id); };
        } else {
          soloBtn.hidden = true;
        }
      }
    }

    showScreen("screen-clear");
  }

  function setScratchpadEnabled(on) {
    padEnabled = Boolean(on);
    const btn = document.getElementById("btn-pad-toggle");
    const lbl = document.getElementById("pad-toggle-label");
    const tools = document.getElementById("pad-tools");
    if (btn) btn.setAttribute("aria-pressed", padEnabled ? "true" : "false");
    if (lbl) lbl.textContent = padEnabled ? "メモ：ON" : "メモ：OFF";
    if (tools) tools.hidden = !padEnabled;
    if (global.ZukeiScratchpad) {
      global.ZukeiScratchpad.setColor(padColor);
      global.ZukeiScratchpad.setEnabled(padEnabled);
    }
  }

  function openSettings() {
    const st = global.ZukeiStore.getStore();
    const m = global.ZukeiStore.getActiveMember();
    document.getElementById("settings-rename-input").value = m.name;
    document.getElementById("btn-delete-member").disabled = st.members.length <= 1;
    showScreen("screen-settings");
  }

  function openPinModal(titleText, onVerified) {
    pinBuffer = "";
    pinSuccessCallback = onVerified;
    document.getElementById("pin-modal-title").textContent = titleText || "保護者用 暗証番号";
    document.getElementById("pin-display").textContent = "-------";
    document.getElementById("pin-error").hidden = true;
    document.getElementById("modal-pin").hidden = false;
  }

  function handlePinKey(key) {
    const errEl = document.getElementById("pin-error");
    errEl.hidden = true;

    if (key === "C") pinBuffer = "";
    else if (key === "BS") pinBuffer = pinBuffer.slice(0, -1);
    else if (pinBuffer.length < 7) pinBuffer += key;

    document.getElementById("pin-display").textContent = "*".repeat(pinBuffer.length) + "-".repeat(7 - pinBuffer.length);

    if (pinBuffer.length === 7) {
      if (global.ZukeiStore.verifyParentPin(pinBuffer)) {
        document.getElementById("modal-pin").hidden = true;
        if (typeof pinSuccessCallback === "function") pinSuccessCallback();
      } else {
        playNgSound();
        errEl.hidden = false;
        pinBuffer = "";
        document.getElementById("pin-display").textContent = "-------";
      }
    }
  }

  function bindEvents() {
    document.getElementById("btn-topbar-member").onclick = openSettings;
    document.getElementById("btn-open-settings").onclick = openSettings;

    /* 実験室3タブ切替 */
    const labTabs = document.getElementById("home-lab-tabs");
    if (labTabs) {
      labTabs.onclick = function (ev) {
        const btn = ev.target.closest("button[data-lab-group]");
        if (!btn) return;
        activeLabGroup = btn.getAttribute("data-lab-group") || "basic";
        renderHome();
      };
    }

    /* 章タブ切替 */
    const chTabs = document.getElementById("home-chapter-tabs");
    if (chTabs) {
      chTabs.onclick = function (ev) {
        const btn = ev.target.closest("button[data-chapter]");
        if (!btn) return;
        activeChapterId = btn.getAttribute("data-chapter") || "ch1";
        renderHome();
      };
    }

    document.getElementById("btn-briefing-back").onclick = function () {
      showScreen("screen-home");
      renderHome();
    };
    document.getElementById("btn-play-briefing").onclick = openBriefingRefModal;
    document.getElementById("btn-play-quit").onclick = function () {
      showScreen("screen-home");
      renderHome();
    };
    document.getElementById("btn-solo-hint").onclick = revealNextSoloHint;

    document.getElementById("btn-pad-toggle").onclick = function () {
      setScratchpadEnabled(!padEnabled);
    };
    document.getElementById("btn-pad-pen-red").onclick = function () {
      padColor = "#dc2626";
      document.getElementById("btn-pad-pen-red").classList.add("is-active");
      document.getElementById("btn-pad-pen-blue").classList.remove("is-active");
      if (global.ZukeiScratchpad) global.ZukeiScratchpad.setColor(padColor);
    };
    document.getElementById("btn-pad-pen-blue").onclick = function () {
      padColor = "#2563eb";
      document.getElementById("btn-pad-pen-blue").classList.add("is-active");
      document.getElementById("btn-pad-pen-red").classList.remove("is-active");
      if (global.ZukeiScratchpad) global.ZukeiScratchpad.setColor(padColor);
    };
    document.getElementById("btn-pad-undo").onclick = function () {
      if (global.ZukeiScratchpad) global.ZukeiScratchpad.undo();
    };
    document.getElementById("btn-pad-clear").onclick = function () {
      if (global.ZukeiScratchpad) global.ZukeiScratchpad.clear();
    };

    document.getElementById("play-keypad").onclick = function (ev) {
      const btn = ev.target.closest("button[data-key]");
      if (!btn) return;
      handleKeypad(btn.getAttribute("data-key"));
    };
    document.getElementById("btn-close-keypad").onclick = closeKeypad;
    document.getElementById("play-keypad-backdrop").onclick = closeKeypad;

    global.addEventListener("keydown", function (ev) {
      const playSec = document.getElementById("screen-play");
      if (!playSec || playSec.hidden) return;
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;

      if (/^[0-9]$/.test(ev.key)) { ev.preventDefault(); handleKeypad(ev.key); }
      else if (ev.key === ".") { ev.preventDefault(); handleKeypad("."); }
      else if (ev.key === "Backspace") { ev.preventDefault(); handleKeypad("BS"); }
      else if (ev.key === "Escape") { ev.preventDefault(); if (numericInput) handleKeypad("C"); else closeKeypad(); }
      else if (ev.key === "Enter") { ev.preventDefault(); handleKeypad("ENTER"); }
    });

    document.getElementById("btn-clear-again").onclick = function () {
      if (activeStage) startStage(activeStage.id, activeMode);
    };
    document.getElementById("btn-clear-home").onclick = function () {
      showScreen("screen-home");
      renderHome();
    };
    document.querySelectorAll(".btn-back-home").forEach(function (b) {
      b.onclick = function () {
        showScreen("screen-home");
        renderHome();
      };
    });

    document.getElementById("btn-add-member").onclick = function () {
      const inp = document.getElementById("settings-new-member-input");
      const m = global.ZukeiStore.addMember(inp.value);
      if (!m) { showToast("名前を入力してください。"); return; }
      inp.value = "";
      openSettings();
      showToast("「" + m.name + "」を追加しました。");
    };
    document.getElementById("btn-rename-member").onclick = function () {
      const inp = document.getElementById("settings-rename-input");
      if (!global.ZukeiStore.renameActiveMember(inp.value)) return;
      showToast("名前を変更しました。");
    };
    document.getElementById("btn-delete-member").onclick = function () {
      const st = global.ZukeiStore.getStore();
      if (st.members.length <= 1) return;
      const cur = global.ZukeiStore.getActiveMember();
      openPinModal("「" + cur.name + "」を削除（保護者パス）", function () {
        if (!global.ZukeiStore.deleteActiveMember()) return;
        openSettings();
        showToast("「" + cur.name + "」を削除しました。");
      });
    };

    document.getElementById("pin-keypad").onclick = function (ev) {
      const btn = ev.target.closest("button[data-pin]");
      if (!btn) return;
      handlePinKey(btn.getAttribute("data-pin"));
    };
    document.getElementById("btn-close-pin").onclick = function () {
      document.getElementById("modal-pin").hidden = true;
    };
    document.getElementById("btn-close-lab-ref").onclick = function () {
      document.getElementById("modal-lab-ref").hidden = true;
    };
    document.getElementById("btn-close-briefing-ref").onclick = function () {
      document.getElementById("modal-briefing-ref").hidden = true;
    };
  }

  function bootstrap() {
    if (global.ZukeiScratchpad) {
      global.ZukeiScratchpad.init(document.getElementById("scratchpad-canvas"));
    }
    bindEvents();
    showScreen("screen-home");
    renderHome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})(window);
