/* ==========================================================================
   js/store.js
   図解マスター：メンバー管理・全15ラボ＆ステージ進捗保存・保護者パス（1192296）
   ========================================================================== */

(function (global) {
  "use strict";

  const STORAGE_KEY = "zukei_master_area_save_v1";
  const PARENT_PIN = "1192296";

  let store = null;

  function uniqueList(arr) {
    const out = [];
    (arr || []).forEach(function (v) {
      if (v && out.indexOf(v) === -1) out.push(v);
    });
    return out;
  }

  function createMember(id, name) {
    return {
      id: id,
      name: name,
      completedLabs: [],
      stages: {
        stage_hex18: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_oct8: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_sq_arc: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_deg30: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_dodec12: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_merge180: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_semi_rot: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_pent_f: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_poly_eq: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_parallel: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_iso_chain: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_semi_beam: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_sq_fold21: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_setsquares: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch2_hex120: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch3_cans_basic: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch3_cans6: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch3_semis3: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch3_sector_ring: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch3_leaf_perim: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch4_onigiri: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch4_cushion: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch4_reuleaux: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch4_circles3: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch4_clover4: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch4_poly_outer: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch4_spiral: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch5_roll_tri: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch5_roll_rect: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch5_roll_sector: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch5_roll_sq_out: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch5_roll_tri_out: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch5_roll_sq_in: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_rakusei12: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_q221: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_q223: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_q102: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_q103: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_q115: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_q254: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 },
        stage_ch6_q255: { naviCleared: 0, soloCleared: 0, noHintCleared: 0 }
      }
    };
  }

  function createDefaultStore() {
    const m1 = createMember("m_1", "プレイヤー1");
    return {
      version: 3,
      activeMemberId: m1.id,
      members: [m1]
    };
  }

  function normalizeMember(raw, idx) {
    const base = createMember(raw.id || "m_" + idx, raw.name || "プレイヤー" + (idx + 1));
    const merged = Object.assign({}, base, raw);
    merged.completedLabs = Array.isArray(raw.completedLabs) ? uniqueList(raw.completedLabs) : [];
    merged.stages = Object.assign({}, base.stages, raw.stages || {});
    Object.keys(merged.stages).forEach(function (k) {
      merged.stages[k] = Object.assign({ naviCleared: 0, soloCleared: 0, noHintCleared: 0 }, merged.stages[k] || {});
    });
    return merged;
  }

  function load() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        store = createDefaultStore();
        save();
        return store;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.members) || parsed.members.length === 0) {
        store = createDefaultStore();
        save();
        return store;
      }
      parsed.members = parsed.members.map(normalizeMember);
      if (!parsed.members.some(function (m) { return m.id === parsed.activeMemberId; })) {
        parsed.activeMemberId = parsed.members[0].id;
      }
      store = parsed;
    } catch (e) {
      store = createDefaultStore();
    }
    save();
    return store;
  }

  function save() {
    if (!store) return;
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      /* ignore */
    }
  }

  function getStore() {
    if (!store) load();
    return store;
  }

  function getActiveMember() {
    const st = getStore();
    return st.members.find(function (m) { return m.id === st.activeMemberId; }) || st.members[0];
  }

  function setActiveMember(id) {
    const st = getStore();
    if (st.members.some(function (m) { return m.id === id; })) {
      st.activeMemberId = id;
      save();
      return true;
    }
    return false;
  }

  function addMember(name) {
    const clean = String(name || "").trim().slice(0, 12);
    if (!clean) return null;
    const st = getStore();
    const m = createMember("m_" + Date.now(), clean);
    st.members.push(m);
    st.activeMemberId = m.id;
    save();
    return m;
  }

  function renameActiveMember(name) {
    const clean = String(name || "").trim().slice(0, 12);
    if (!clean) return false;
    const m = getActiveMember();
    m.name = clean;
    save();
    return true;
  }

  function deleteActiveMember() {
    const st = getStore();
    if (st.members.length <= 1) return false;
    const cur = getActiveMember();
    st.members = st.members.filter(function (m) { return m.id !== cur.id; });
    st.activeMemberId = st.members[0].id;
    save();
    return true;
  }

  function verifyParentPin(pin) {
    return String(pin || "") === PARENT_PIN;
  }

  function markLabDone(labId) {
    const m = getActiveMember();
    if (!Array.isArray(m.completedLabs)) m.completedLabs = [];
    let isFirst = false;
    if (m.completedLabs.indexOf(labId) === -1) {
      m.completedLabs.push(labId);
      isFirst = true;
    }
    save();
    return { isFirst: isFirst };
  }

  function isLabDone(labId, member) {
    const m = member || getActiveMember();
    return Array.isArray(m.completedLabs) && m.completedLabs.indexOf(labId) !== -1;
  }

  function countClearedLabs(member) {
    const m = member || getActiveMember();
    return Array.isArray(m.completedLabs) ? m.completedLabs.length : 0;
  }

  function recordStageClear(stageId, mode, usedHint) {
    const m = getActiveMember();
    if (!m.stages[stageId]) {
      m.stages[stageId] = { naviCleared: 0, soloCleared: 0, noHintCleared: 0 };
    }
    const st = m.stages[stageId];
    if (mode === "navi") {
      st.naviCleared += 1;
    } else {
      st.soloCleared += 1;
      if (!usedHint) st.noHintCleared += 1;
    }
    save();
  }

  function countClearedTotal(member) {
    const m = member || getActiveMember();
    let count = countClearedLabs(m);
    Object.keys(m.stages || {}).forEach(function (k) {
      const s = m.stages[k];
      if (s && s.naviCleared > 0) count += 1;
      if (s && s.soloCleared > 0) count += 1;
    });
    return count;
  }

  load();

  global.ZukeiStore = {
    getStore: getStore,
    getActiveMember: getActiveMember,
    setActiveMember: setActiveMember,
    addMember: addMember,
    renameActiveMember: renameActiveMember,
    deleteActiveMember: deleteActiveMember,
    verifyParentPin: verifyParentPin,
    markLabDone: markLabDone,
    isLabDone: isLabDone,
    countClearedLabs: countClearedLabs,
    recordStageClear: recordStageClear,
    countClearedTotal: countClearedTotal
  };
})(window);
