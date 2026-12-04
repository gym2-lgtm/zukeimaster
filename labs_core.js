/* ==========================================================================
   js/labs_core.js
   図解マスター：図形実験室（全15ラボ）共通エンジン
   - 3タブ（基本 1〜5 / 角度と曲線 6〜10 / 5年応用 11〜15）一覧描画
   - 3ステップ進行（1. しくみと合図 → 2. 触って確認 → 3. 補助線テスト）
   - スライダーリアルタイム更新・ボタン操作・2点タップ補助線テスト・ミニ復習モーダル
   ========================================================================== */

(function (global) {
  "use strict";

  let activeLab = null;
  let activeStep = 0;
  let labCallbacks = {};
  let expState = {};
  let missionSelectedNode = null;
  let missionSolved = false;
  let missionErrorMsg = "";
  let animRafId = null;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllLabs() {
    const list = (global.ZukeiLabModules || []).slice();
    list.sort(function (a, b) { return (a.num || 0) - (b.num || 0); });
    return list;
  }

  function getLabById(id) {
    const all = getAllLabs();
    return all.find(function (l) { return l.id === id; }) || all[0];
  }

  function renderHomeGrid(member, groupId, onSelectLab) {
    const gridEl = document.getElementById("home-lab-grid");
    const progEl = document.getElementById("home-lab-progress");
    if (!gridEl) return;

    const all = getAllLabs();
    const doneTotal = all.filter(function (l) {
      return global.ZukeiStore && global.ZukeiStore.isLabDone(l.id, member);
    }).length;

    if (progEl) {
      progEl.textContent = "習得 " + doneTotal + " / " + all.length;
      progEl.classList.toggle("is-green", all.length > 0 && doneTotal === all.length);
    }

    const filtered = all.filter(function (l) { return !groupId || l.group === groupId; });
    gridEl.innerHTML = filtered.map(function (lab) {
      const done = global.ZukeiStore && global.ZukeiStore.isLabDone(lab.id, member);
      return (
        '<button type="button" class="lab-card-btn ' + (done ? "is-done" : "") + '" data-lab-id="' + esc(lab.id) + '">' +
        '<div class="lab-card-top">' +
        '<span class="lab-num-tag">Lab ' + lab.num + "</span>" +
        '<span class="status-pill ' + (done ? "is-green" : "") + '">' + (done ? "習得済" : "ひらく") + "</span>" +
        "</div>" +
        '<span class="lab-card-name">' + esc(lab.title) + "</span>" +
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

  function renderMissionSvg(lab) {
    const m = lab.mission;
    const vb = m.viewBox || "0 0 360 202";
    let svg = '<svg class="geo-svg" viewBox="' + vb + '" role="img" aria-label="補助線テスト">';
    svg += '<rect x="1" y="1" width="358" height="200" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />';

    if (typeof m.renderBg === "function") {
      svg += m.renderBg(missionSolved);
    }

    if (missionSolved) {
      const pair = m.solvedPair || m.targetPair;
      if (pair && pair.length === 2) {
        const n1 = m.nodes.find(function (n) { return n.id === pair[0]; });
        const n2 = m.nodes.find(function (n) { return n.id === pair[1]; });
        if (n1 && n2) {
          svg += '<line x1="' + n1.x + '" y1="' + n1.y + '" x2="' + n2.x + '" y2="' + n2.y + '" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="6 3" />';
        }
      }
    }

    m.nodes.forEach(function (n) {
      const isSel = missionSelectedNode === n.id;
      const winPair = m.solvedPair || m.targetPair || [];
      const isTarget = missionSolved && winPair.indexOf(n.id) !== -1;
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

  function openLab(labId, callbacks) {
    if (animRafId) {
      global.cancelAnimationFrame(animRafId);
      animRafId = null;
    }
    activeLab = getLabById(labId);
    activeStep = 0;
    labCallbacks = callbacks || {};
    missionSelectedNode = null;
    missionSolved = false;
    missionErrorMsg = "";
    if (activeLab.mission) activeLab.mission.solvedPair = null;
    expState = Object.assign({}, activeLab.defaultState || {});

    const all = getAllLabs();
    const badge = document.getElementById("lab-badge");
    const title = document.getElementById("lab-title");
    if (badge) badge.textContent = "Lab " + activeLab.num + " / " + all.length;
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
          const all = getAllLabs();
          const nextLab = all.find(function (l) { return l.num === activeLab.num + 1; });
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

  function wrapExperimentLayout(rawHtml) {
    const tmp = document.createElement("div");
    tmp.innerHTML = rawHtml;
    const svgStage = tmp.querySelector(".lab-svg-stage");
    if (!svgStage) return rawHtml;
    const leftHtml = svgStage.outerHTML;
    svgStage.remove();
    const rightHtml = tmp.innerHTML;
    return '<div class="lab-exp-grid">' + leftHtml + '<div class="lab-exp-right">' + rightHtml + "</div></div>";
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
      body.onclick = null;
      const cuesHtml = (activeLab.cues || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
      body.innerHTML =
        '<div class="lab-intro-card"><p>' + esc(activeLab.intro) + "</p></div>" +
        '<div class="lab-cue-card">' +
        "<h4>このワザを使う合図（ねらい目）</h4>" +
        "<ul>" + cuesHtml + "</ul>" +
        "</div>" +
        '<div class="lab-rule-banner">' + esc(activeLab.rule) + "</div>";

      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.textContent = "実際に触って確認する ＞";
      }
    } else if (activeStep === 1) {
      body.innerHTML = wrapExperimentLayout(activeLab.renderExperiment(expState));
      bindExperimentEvents(body);

      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.textContent = "補助線テストへ ＞";
      }
    } else {
      const selPill = missionSelectedNode && !missionSolved
        ? '<span class="lab-selected-pill">選択中：点 ' + esc(missionSelectedNode) + "</span>"
        : "";

      body.innerHTML =
        '<div class="lab-mission-header">' +
        '<span class="lab-mission-kicker">補助線テスト</span>' +
        '<p class="lab-mission-title">' + esc(activeLab.mission.prompt) + "</p>" +
        '<div class="lab-mission-guide-row">' +
        '<span class="lab-mission-guide">青い点を2つタップして線を結びます</span>' +
        selPill +
        "</div>" +
        "</div>" +
        '<div class="lab-svg-stage">' + renderMissionSvg(activeLab) + "</div>" +
        (missionSolved
          ? '<div class="feedback-box is-ok">' + esc(activeLab.mission.okMsg) + "</div>"
          : missionErrorMsg
            ? '<div class="feedback-box is-ng">' + esc(missionErrorMsg) + "</div>"
            : "");

      body.onclick = function (ev) {
        if (missionSolved) return;
        const g = ev.target.closest("[data-tap-node]");
        if (!g) return;
        handleMissionTap(g.getAttribute("data-tap-node"));
      };

      if (nextBtn) {
        if (missionSolved) {
          nextBtn.disabled = false;
          const all = getAllLabs();
          const nextLab = all.find(function (l) { return l.num === activeLab.num + 1; });
          nextBtn.textContent = nextLab ? "次の Lab " + nextLab.num + " へ進む ＞" : "全15ラボ完了！ホームへ戻る";
        } else {
          nextBtn.disabled = true;
          nextBtn.textContent = "2つの点を結んでクリアしよう";
        }
      }
    }
  }

  function bindExperimentEvents(body) {
    body.onclick = function (ev) {
      const btn = ev.target.closest("button[data-exp-set]");
      if (!btn) return;
      const raw = btn.getAttribute("data-exp-set");
      const colonIdx = raw.indexOf(":");
      const k = raw.slice(0, colonIdx);
      const v = raw.slice(colonIdx + 1);

      if (/^-?\d+(\.\d+)?$/.test(v)) {
        expState[k] = Number(v);
      } else {
        expState[k] = v;
      }

      if (typeof activeLab.onExpAfterSet === "function") {
        activeLab.onExpAfterSet(k, expState[k], expState, renderLabStep);
      } else {
        renderLabStep();
      }
    };

    body.querySelectorAll("input[data-exp-slider]").forEach(function (slider) {
      slider.oninput = function (ev) {
        const k = slider.getAttribute("data-exp-slider");
        expState[k] = Number(ev.target.value);
        /* スライダー操作中はSVGと数値カードのみ差し替えて操作感を維持 */
        const temp = document.createElement("div");
        temp.innerHTML = activeLab.renderExperiment(expState);
        const curStage = body.querySelector(".lab-svg-stage");
        const newStage = temp.querySelector(".lab-svg-stage");
        if (curStage && newStage) curStage.innerHTML = newStage.innerHTML;
        const curMetrics = body.querySelector(".lab-metrics-strip");
        const newMetrics = temp.querySelector(".lab-metrics-strip");
        if (curMetrics && newMetrics) curMetrics.innerHTML = newMetrics.innerHTML;
      };
    });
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

    const m = activeLab.mission;
    const validPairs = Array.isArray(m.targetPairs) ? m.targetPairs : [m.targetPair];
    let matchedPair = null;

    validPairs.forEach(function (tp) {
      if (!tp || tp.length !== 2) return;
      if (
        (missionSelectedNode === tp[0] && nodeId === tp[1]) ||
        (missionSelectedNode === tp[1] && nodeId === tp[0])
      ) {
        matchedPair = tp;
      }
    });

    if (matchedPair) {
      missionSolved = true;
      m.solvedPair = matchedPair;
      missionErrorMsg = "";
      if (global.ZukeiStore) global.ZukeiStore.markLabDone(activeLab.id);
      if (typeof labCallbacks.onLabCleared === "function") {
        labCallbacks.onLabCleared(activeLab);
      }
    } else {
      missionSelectedNode = null;
      missionErrorMsg = "おしい！別の2点だよ。ヒント：" + m.hint;
      if (typeof labCallbacks.onWrong === "function") labCallbacks.onWrong();
    }
    renderLabStep();
  }

  function renderRefModalContent(labId) {
    const lab = getLabById(labId);
    const cuesHtml = (lab.cues || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    return (
      '<div class="lab-intro-card"><p>' + esc(lab.intro) + "</p></div>" +
      '<div class="lab-rule-banner">' + esc(lab.rule) + "</div>" +
      '<div class="lab-cue-card"><h4>このワザを使う合図（ねらい目）</h4><ul>' + cuesHtml + "</ul></div>"
    );
  }

  global.ZukeiLabs = {
    getAllLabs: getAllLabs,
    getLabById: getLabById,
    renderHomeGrid: renderHomeGrid,
    openLab: openLab,
    renderRefModalContent: renderRefModalContent
  };
})(window);
