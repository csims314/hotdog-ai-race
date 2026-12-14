/* Hot Dog AI Race Dashboard — Live Frontend */
(function () {
  let currentData = null;
  let lastSnapshotNum = null;
  let activeChartMetric = "scores";
  let activeOverviewMetric = "scores";
  let activeTurnAgent = "all";

  const STAGE_META = [
    { key: "setup_and_tests", title: "1. Setup & Tests", desc: "Python tools, anti-cheat checks & test suite" },
    { key: "synthetic_gen", title: "2. Synthetic Image Factory", desc: "Generating fake balanced hot dog & decoy photos" },
    { key: "blind_labeling", title: "3. Blind Two-AI Labeling", desc: "Two separate vision AIs verify pixels without seeing prompts" },
    { key: "model_training", title: "4. Model Training & Pilot", desc: "Comparing pretrained Model A vs tiny trained B200/B800..." },
    { key: "browser_app", title: "5. Browser Challenge App", desc: "Local web game where humans guess & inspect mistakes" },
    { key: "real_exam", title: "6. Real Photos & 1,000 Exam", desc: "Verified real photos (100 tune + 200 select + 1,000 final)" },
  ];

  const STATUS_LABEL = {
    done: "Done",
    active: "In Progress",
    early: "Started",
    pending: "Waiting",
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 3200);
  }

  async function fetchLatest(manual = false) {
    let data = null;
    try {
      const res = await fetch("dashboard_data.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) data = await res.json();
    } catch (_) {
      // Fallback when opened directly via file://
      if (window.DASHBOARD_DATA) data = window.DASHBOARD_DATA;
    }
    if (!data && window.DASHBOARD_DATA) {
      data = window.DASHBOARD_DATA;
    }
    if (!data) return;

    const isNewSnapshot = lastSnapshotNum !== null && data.meta.snapshot_number !== lastSnapshotNum;
    lastSnapshotNum = data.meta.snapshot_number;
    currentData = data;
    renderAll(data);

    if (isNewSnapshot) {
      showToast(`🌭 Snapshot #${data.meta.snapshot_number} loaded!`);
    } else if (manual) {
      showToast("Checked for updates — you're viewing the latest snapshot!");
    }
  }

  function renderAll(data) {
    renderHeader(data);
    renderOverview(data);
    renderMission(data);
    renderPodium(data);
    renderMilestones(data);
    renderArena(data);
    renderPilot(data);
    renderModelDeepDive(data);
    renderCompare(data);
    renderChart(data, activeChartMetric);
    renderTurnChart(data, activeTurnAgent);
    renderTurnsSwimlanes(data);
    renderUpdates(data);
    const gs = document.getElementById("glossary-search");
    renderGlossary(data, gs ? gs.value : "");
  }

  function renderHeader(data) {
    const m = data.meta;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("snapshot-num", `#${m.snapshot_number}`);
    set("updated-human", m.updated_at_human);
    set("analyst-headline", m.analyst_headline);
    set("honest-caveat", m.honest_caveat);

    const agyBanner = document.getElementById("agy-folder-banner");
    if (agyBanner) {
      if (m.agy_folder_note) {
        agyBanner.style.display = "block";
        set("agy-folder-note", m.agy_folder_note);
      } else {
        agyBanner.style.display = "none";
      }
    }
  }

  function renderOverview(data) {
    const sb = document.getElementById("arena-scoreboard");
    if (!sb) return;

    const arena = data.fair_arena || {};
    const byId = Object.fromEntries(data.competitors.map((c) => [c.id, c]));
    const latestScores =
      (arena.accuracy_history && arena.accuracy_history.length
        ? arena.accuracy_history[arena.accuracy_history.length - 1].scores
        : {}) || {};
    const basePct = latestScores.baseline_a != null ? Number(latestScores.baseline_a) : 53;
    const frontier = arena.frontier_ceiling || null;

    const rows = (arena.entries || []).map((e) => {
      const c = byId[e.agent_id];
      const pct = e.arena_pct != null ? Number(e.arena_pct) : null;
      const delta = pct != null ? +(pct - basePct).toFixed(1) : null;
      const spendVal = c ? Number(c.metrics.spend_usd) : 0;
      const spend = spendVal > 0 ? `$0 billed (~$${spendVal.toFixed(2)} sub)` : `$0.00`;
      const trainTime = c ? c.metrics.training_time.split(" ")[0].replace(/s$/, "") + "s" : "";
      const shortModel = (e.checkpoint_label || "").replace(/^[^·]+·\s*/, "");
      return {
        rowType: "agent",
        galId: e.agent_id,
        name: e.agent_name,
        model: shortModel,
        pct,
        delta,
        color: c ? c.color : "#3a86ff",
        note: e.status_note,
        meta: `${trainTime} train · ${spend}`,
      };
    });

    if (frontier && frontier.accuracy_pct != null) {
      rows.push({
        rowType: "frontier",
        galId: "frontier",
        name: "Frontier AI Ceiling (Gemini 4 Neon · Blind)",
        model: "Giant multimodal cloud AI · 100% blind, full 512px",
        pct: Number(frontier.accuracy_pct),
        delta: +(Number(frontier.accuracy_pct) - basePct).toFixed(1),
        color: "#7b61ff",
        note: frontier.note || "Upper visual ceiling on these exact 100 real photos!",
        meta: "Blind subagent reference · NOT a tiny offline CNN",
      });
    }

    rows.push({
      rowType: "baseline",
      galId: "baseline_a",
      name: "Stock Baseline A (Floor)",
      model: "Pretrained MobileNetV3 (0 training)",
      pct: basePct,
      delta: 0,
      color: "#64748b",
      note: "Out-of-the-box AI to beat — strong on classic bun hot dogs, fails split/chopped.",
      meta: "0s train · $0.00",
    });

    rows.sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1));

    let agentRank = 0;
    const medals = { 1: "🥇", 2: "🥈", 3: "🥉" };

    sb.innerHTML = rows
      .map((r) => {
        const prefix = r.rowType === "frontier" ? "🧠" : r.rowType === "baseline" ? "📏" : medals[++agentRank] || "";
        const scoreTxt = r.pct != null ? `${r.pct}%` : "Pending";
        const nPass = r.pct != null ? Math.round(r.pct) : null;
        const nFail = nPass != null ? 100 - nPass : null;
        const deltaTxt =
          r.rowType === "baseline"
            ? "floor"
            : r.rowType === "frontier"
            ? "ceiling"
            : r.delta == null
            ? ""
            : r.delta >= 0
            ? `+${r.delta} pts vs A`
            : `${r.delta} pts vs A`;
        const isRef = r.rowType !== "agent";
        const pfLinks =
          r.galId && nPass != null
            ? `<span class="sb-links">
                <a class="sb-pf-link sb-pf-pass" href="gallery.html?model=${esc(r.galId)}&amp;filter=pass">✅ Pass (${nPass})</a>
                <a class="sb-pf-link sb-pf-fail" href="gallery.html?model=${esc(r.galId)}&amp;filter=fail">❌ Fail (${nFail})</a>
              </span>`
            : "";
        return `
        <div class="sb-row ${isRef ? "sb-baseline" : ""}" style="--row-col:${esc(r.color)}">
          <div class="sb-top">
            <div>
              <span class="sb-title">${prefix} ${esc(r.name)}</span>
              <span class="sb-model">${esc(r.model)}</span>
            </div>
            <div>
              <span class="sb-score">${esc(scoreTxt)}</span>
              <span class="sb-delta">${esc(deltaTxt)}</span>
            </div>
          </div>
          <div class="sb-bar-wrap" aria-label="${esc(r.name)} ${esc(scoreTxt)}">
            <div class="sb-bar-fill" style="width:${Math.max(0, Math.min(100, r.pct || 0))}%"></div>
            <div class="sb-goal-mark" title="95% Goal"></div>
          </div>
          <div class="sb-note">
            <span>${esc(r.note)}</span>
            <span class="sb-links">${pfLinks}<strong>${esc(r.meta)}</strong></span>
          </div>
        </div>`;
      })
      .join("");

    renderArenaTimeChart(data);

    const bl = document.getElementById("arena-bottom-bullets");
    if (bl) {
      const latestLog = (data.updates_log && data.updates_log[data.updates_log.length - 1]) || null;
      const bullets = latestLog ? latestLog.bullets.slice(0, 3) : [];
      bl.innerHTML = bullets.map((b) => `<li>${esc(b)}</li>`).join("");
    }
  }

  function renderOverviewProgressChart(data, mode) {
    const wrap = document.getElementById("overview-progress-chart");
    if (!wrap) return;
    const noteEl = document.getElementById("overview-chart-note");
    if (mode === "turns") {
      renderTurnChartInto(wrap, data, "all");
      if (noteEl) noteEl.textContent = "Progress score (/100) from Turn 1 to each agent's latest turn — amber dots = pivots, purple = milestones!";
    } else {
      renderTimeChartInto(wrap, data, mode);
      if (noteEl) {
        noteEl.textContent =
          mode === "real_downloaded"
            ? "Total real Wikimedia/Flickr photos downloaded over time by each agent."
            : mode === "synthetic_accepted"
            ? "Blind-verified fake training photos accepted over time (target: 200 -> 800 -> 2,000)."
            : "Overall pipeline progress (/100) from 7:50 AM onward — updated every 15 minutes!";
      }
    }
  }

  function renderMission(data) {
    const mEl = document.getElementById("mission-text");
    if (!mEl) return;
    const ex = data.challenge_explainer;
    mEl.textContent = ex.mission;
    document.getElementById("bun-rule-text").textContent = ex.bun_rule;
    document.getElementById("win-conditions").innerHTML = ex.win_conditions
      .map(
        (w) => `
        <div class="win-item">
          <div class="win-item-top">
            <span>${esc(w.label)}</span>
            <span class="win-target">${esc(w.target)}</span>
          </div>
          <div class="win-why">${esc(w.why)}</div>
        </div>`
      )
      .join("");
  }

  function renderPodium(data) {
    const grid = document.getElementById("podium-grid");
    if (!grid) return;
    const sorted = [...data.competitors].sort((a, b) => a.rank - b.rank);
    const medals = { 1: "🥇 #1 Place", 2: "🥈 #2 Place", 3: "🥉 #3 Place" };
    const arenaById = Object.fromEntries(
      ((data.fair_arena && data.fair_arena.entries) || []).map((e) => [e.agent_id, e])
    );

    document.getElementById("podium-grid").innerHTML = sorted
      .map((c) => {
        const bd = c.score_breakdown;
        const arenaEntry = arenaById[c.id];
        const sharedLabel =
          arenaEntry && arenaEntry.arena_pct != null
            ? `${arenaEntry.arena_pct}% (${arenaEntry.arena_correct}/100)`
            : "Waiting on model";
        const rows = [
          ["Code & App", bd.code_and_app],
          ["Synthetic Data", bd.synthetic_data],
          ["Models & Pilot", bd.models_and_pilot],
          ["Real Photos", bd.real_photos],
          ["Plan Rigor", bd.plan_rigor],
        ];
        return `
        <article class="ai-card" style="--accent:${esc(c.color)}">
          <div class="ai-card-top">
            <div>
              <div class="rank-medal rank-${c.rank}">${medals[c.rank] || `#${c.rank}`} · ${esc(c.badge)}</div>
              <h3 class="ai-name">${esc(c.name)}</h3>
              <div class="ai-folder">📁 ${esc(c.folder)}</div>
            </div>
            <div class="score-circle">
              <span class="score-num">${c.overall_score}</span>
              <span class="score-den">/ 100 progress</span>
            </div>
          </div>

          <div class="stage-pill">⚡ Now: ${esc(c.status_stage)}</div>

          <div class="progress-track" aria-label="${esc(c.name)} overall progress ${c.overall_score}%">
            <div class="progress-fill" style="width:${Math.min(100, c.overall_score)}%"></div>
          </div>

          <div class="kpi-grid">
            <div class="kpi-box kpi-fair">
              <span class="kpi-label">⚖️ Neutral Arena Judge</span>
              <span class="kpi-val">${esc(sharedLabel)}</span>
              <span class="kpi-sub">Our 100 unseen real photos (Fair!)</span>
            </div>
            <div class="kpi-box kpi-self">
              <span class="kpi-label">⚠️ Self-Tested Score</span>
              <span class="kpi-val">${esc(c.metrics.best_pilot_score)}</span>
              <span class="kpi-sub">${c.pilot_breakdown ? "Scored on own fake photos only" : "No model trained yet"}</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">Fake Photos Made</span>
              <span class="kpi-val">${c.metrics.synthetic_generated.toLocaleString()} <small>(${c.metrics.synthetic_accepted} ok)</small></span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">Real Photos Pool</span>
              <span class="kpi-val">${c.metrics.real_downloaded.toLocaleString()} <small>(${c.metrics.real_verified} rev · $${Number(c.metrics.spend_usd).toFixed(2)})</small></span>
            </div>
          </div>

          <details class="breakdown-details">
            <summary>Why ${c.overall_score}/100? Click to see full rubric</summary>
            <div class="breakdown-list">
              ${rows
                .map(
                  ([label, item]) => `
                  <div class="bd-row">
                    <div class="bd-top">
                      <span>${esc(label)}</span>
                      <span>${item.score} / ${item.max}</span>
                    </div>
                    <div class="bd-note">${esc(item.note)}</div>
                  </div>`
                )
                .join("")}
            </div>
          </details>
        </article>`;
      })
      .join("");
  }

  function renderMilestones(data) {
    const tbody = document.getElementById("milestone-tbody");
    if (!tbody) return;
    const byId = Object.fromEntries(data.competitors.map((c) => [c.id, c]));
    const order = ["codex", "agy", "claude"];

    tbody.innerHTML = STAGE_META.map((st) => {
      const cells = order
        .map((id) => {
          const comp = byId[id];
          const m = comp.milestones[st.key];
          return `
          <td data-agent="${esc(comp.name)}" style="--agent-col:${esc(comp.color)}">
            <div class="mobile-agent-tag" style="color:${esc(comp.color)}">${esc(comp.name)}</div>
            <span class="status-badge st-${esc(m.status)}">${STATUS_LABEL[m.status] || m.status} · ${m.pct}%</span>
            <div class="cell-detail">${esc(m.detail)}</div>
            <div class="mini-bar">
              <div class="mini-bar-fill" style="width:${m.pct}%; background:${esc(comp.color)}"></div>
            </div>
          </td>`;
        })
        .join("");

      return `
        <tr>
          <td class="stage-cell">
            <div class="stage-title">${esc(st.title)}</div>
            <div class="stage-desc">${esc(st.desc)}</div>
          </td>
          ${cells}
        </tr>`;
    }).join("");
  }

  function renderArena(data) {
    const arena = data.fair_arena;
    const grid = document.getElementById("arena-grid");
    if (!arena || !grid) return;
    document.getElementById("arena-status-badge").textContent = arena.status_badge;
    document.getElementById("arena-explainer").textContent = arena.explainer;

    const byId = Object.fromEntries(data.competitors.map((c) => [c.id, c]));
    grid.innerHTML = arena.entries
      .map((e) => {
        const comp = byId[e.agent_id];
        const col = comp ? comp.color : "#64748b";
        const badgeClass = e.ready ? "st-done" : "st-pending";
        return `
        <div class="compare-card" style="--accent:${esc(col)}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <h3 style="margin:0">${esc(e.agent_name)}</h3>
            <span class="status-badge ${badgeClass}">${e.ready ? "✅ Scored by Judge" : "⏳ Waiting on Model"}</span>
          </div>
          <div class="compare-item">
            <strong>🤖 Frozen Model Judged</strong>
            ${esc(e.checkpoint_label)}
          </div>
          <div class="compare-item" style="background:#f5f2ff;border-color:#d8ccff;">
            <strong>⚖️ Neutral Arena Judge Score (100 Unseen Real Photos)</strong>
            <span style="font-size:1.05rem;font-weight:900;color:${esc(col)}">${esc(e.shared_score)}</span>
          </div>
          <div class="compare-item">
            <strong>📌 Judge Notes</strong>
            ${esc(e.status_note)}
          </div>
        </div>`;
      })
      .join("");

    renderArenaTimeChart(data);
    renderArenaGroupsChart(data);
  }

  function renderArenaTimeChart(data) {
    const wrap = document.getElementById("arena-time-chart");
    if (!wrap) return;
    const hist = (data.fair_arena && data.fair_arena.accuracy_history) || [];
    const byId = Object.fromEntries(data.competitors.map((c) => [c.id, c]));
    const seriesList = [
      { id: "frontier", name: "Frontier AI (Blind)", color: "#7b61ff", dashed: true },
      { id: "baseline_a", name: "Baseline A (Floor)", color: "#64748b", dashed: true },
      { id: "claude", name: byId.claude ? byId.claude.name : "Claude Agent", color: byId.claude ? byId.claude.color : "#3A86FF", dashed: false },
      { id: "codex", name: byId.codex ? byId.codex.name : "Codex Agent", color: byId.codex ? byId.codex.color : "#2A9D8F", dashed: false },
      { id: "agy", name: byId.agy ? byId.agy.name : "AGY Agent", color: byId.agy ? byId.agy.color : "#E63946", dashed: false },
    ];

    const W = 540, H = 240, padL = 44, padR = 96, padT = 18, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xFor = (i) => (hist.length <= 1 ? padL + plotW / 2 : padL + (i / (hist.length - 1)) * plotW);
    const yFor = (v) => padT + plotH - (v / 100) * plotH;

    let gridSvg = "";
    for (let v = 0; v <= 100; v += 25) {
      const y = yFor(v);
      gridSvg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e6e1d6" stroke-dasharray="3,3" />`;
      gridSvg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5a6275">${v}%</text>`;
    }
    // 95% goal line
    const y95 = yFor(95);
    gridSvg += `<line x1="${padL}" y1="${y95}" x2="${W - padR}" y2="${y95}" stroke="#7b61ff" stroke-dasharray="5,4" stroke-width="1.5" />`;
    gridSvg += `<text x="${W - padR - 4}" y="${y95 - 4}" text-anchor="end" font-size="10" font-weight="800" fill="#7b61ff">95% Goal</text>`;

    const xLabels = hist
      .map((h, i) => `<text x="${xFor(i)}" y="${H - 10}" text-anchor="middle" font-size="10.5" fill="#5a6275">${esc(h.time_label)}</text>`)
      .join("");

    let svgBody = "";
    const endLabels = [];
    for (const s of seriesList) {
      const pts = [];
      hist.forEach((h, i) => {
        const val = h.scores ? h.scores[s.id] : null;
        if (val != null) pts.push([xFor(i), yFor(val), val, h.time_label]);
      });
      if (!pts.length) continue;
      if (pts.length > 1) {
        const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
        svgBody += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.dashed ? 2 : 3}" ${s.dashed ? 'stroke-dasharray="5,4"' : ""} stroke-linecap="round" />`;
      }
      pts.forEach((p) => {
        svgBody += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" fill="${s.color}" stroke="#fff" stroke-width="1.8"><title>${s.name} (${p[3]}): ${p[2]}% on Neutral Arena Judge 100 real photos</title></circle>`;
      });
      const last = pts[pts.length - 1];
      endLabels.push({ name: s.name.replace(" Agent", "").replace(" (Stock)", ""), col: s.color, x: last[0], y: last[1], val: last[2] });
    }
    endLabels.sort((a, b) => a.y - b.y);
    for (let i = 1; i < endLabels.length; i++) {
      if (endLabels[i].y - endLabels[i - 1].y < 15) endLabels[i].y = endLabels[i - 1].y + 15;
    }
    for (const lb of endLabels) {
      svgBody += `<text x="${(lb.x + 8).toFixed(1)}" y="${(lb.y + 4).toFixed(1)}" font-size="11" font-weight="800" fill="${lb.col}">${esc(lb.name)}: ${lb.val}%</text>`;
    }

    const legend = seriesList
      .map((s) => `<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px;font-size:0.75rem;font-weight:700;color:${s.color}">● ${esc(s.name)}</span>`)
      .join("");
    wrap.innerHTML = `<div style="margin-bottom:6px">${legend}</div><svg viewBox="0 0 ${W} ${H}" width="100%" height="240" role="img" aria-label="Neutral Arena Judge accuracy over time">${gridSvg}${xLabels}${svgBody}</svg>`;
  }

  function renderArenaGroupsChart(data) {
    const el = document.getElementById("arena-groups-chart");
    if (!el || !data.fair_arena || !data.fair_arena.group_comparison) return;
    const rows = data.fair_arena.group_comparison;
    const byId = Object.fromEntries(data.competitors.map((c) => [c.id, c]));

    el.innerHTML = rows
      .map((g) => {
        const bars = [
          { label: "Baseline A", val: g.baseline_a, col: "#94a3b8" },
          { label: "Claude B200", val: g.claude, col: byId.claude ? byId.claude.color : "#3A86FF" },
          { label: "Codex B200", val: g.codex, col: byId.codex ? byId.codex.color : "#2A9D8F" },
        ];
        if (g.agy != null) {
          bars.push({ label: "AGY Model", val: g.agy, col: byId.agy ? byId.agy.color : "#E63946" });
        }
        return `
        <div class="g-row">
          <div class="g-head">
            <span>${esc(g.id)} · ${esc(g.name)}</span>
            <span>A:${g.baseline_a} · Claude:<strong>${g.claude}</strong> · Codex:<strong>${g.codex}</strong>${g.agy != null ? ` · AGY:<strong>${g.agy}</strong>` : ""} /10</span>
          </div>
          <div class="dual-bars">
            ${bars
              .map(
                (b) => `
              <div class="bar-line">
                <span class="bar-label" style="color:${b.col}">${esc(b.label)}</span>
                <div class="bar-bg"><div class="bar-b" style="width:${Math.round((b.val / 10) * 100)}%;background:${b.col}"></div></div>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
      })
      .join("");
  }

  function renderPilot(data) {
    const el = document.getElementById("pilot-container");
    if (!el) return;
    const sorted = [...data.competitors].sort((a, b) => a.rank - b.rank);
    el.innerHTML = sorted
      .map((c) => {
        const pb = c.pilot_breakdown;
        if (!pb) {
          return `
          <div class="pilot-card pilot-pending">
            <span class="agent-chip" style="border-color:${esc(c.color)};color:${esc(c.color)}">🤖 Agent: ${esc(c.name)}</span>
            <h3>${esc(c.name)} — No Trained Model Score Yet</h3>
            <p>Currently at: <strong>${esc(c.status_stage)}</strong></p>
            <p style="font-size:0.82rem;margin-top:4px;">As soon as ${esc(c.name)} trains &amp; scores its own challenger model, its 10-category bar chart (clearly labeled with ${esc(c.name)}) will appear right here!</p>
          </div>`;
        }

        const barsHtml = pb.groups
          .map((g) => {
            const aPct = Math.round((g.a / g.n) * 100);
            const bPct = Math.round((g.b / g.n) * 100);
            return `
            <div class="g-row">
              <div class="g-head">
                <span>${esc(g.id)} · ${esc(g.name)}</span>
                <span>Baseline A: ${g.a}/${g.n} → ${esc(c.short_name)}'s ${esc(pb.challenger_name)}: <strong>${g.b}/${g.n}</strong></span>
              </div>
              <div class="dual-bars">
                <div class="bar-line">
                  <span class="bar-label">Baseline A</span>
                  <div class="bar-bg"><div class="bar-a" style="width:${aPct}%"></div></div>
                </div>
                <div class="bar-line">
                  <span class="bar-label" style="color:${esc(c.color)}">${esc(c.short_name)} · ${esc(pb.challenger_name)}</span>
                  <div class="bar-bg"><div class="bar-b" style="width:${bPct}%; background:${esc(c.color)}"></div></div>
                </div>
              </div>
            </div>`;
          })
          .join("");

        return `
        <div class="pilot-card" style="border-top:4px solid ${esc(c.color)}">
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <span class="scope-badge scope-self">⚠️ SELF-TESTED ON ${esc(c.short_name).toUpperCase()}'S OWN PHOTOS (NOT APPLES-TO-APPLES)</span>
            <span class="agent-chip" style="margin:0;border-color:${esc(c.color)};color:${esc(c.color)}">🤖 Built By: ${esc(c.name)}</span>
          </div>
          <h3>${esc(c.name)}'s ${esc(pb.challenger_name)} · ${esc(pb.track)}</h3>
          <div class="pilot-summary-row">
            <div class="pilot-stat">Pretrained Baseline A: <strong>${pb.a_total}%</strong> <small>(CI ${pb.a_ci[0]}–${pb.a_ci[1]}%)</small></div>
            <div class="pilot-stat">${esc(c.short_name)}'s ${esc(pb.challenger_name)}: <strong style="color:${esc(c.color)}">${pb.b_total}%</strong> <small>(CI ${pb.b_ci[0]}–${pb.b_ci[1]}%)</small></div>
            <div class="pilot-stat">Gain vs A: <strong>+${pb.delta_pp} pts!</strong></div>
          </div>
          <div class="group-bars">${barsHtml}</div>
        </div>`;
      })
      .join("");
  }

  function renderModelDeepDive(data) {
    const ex = data.model_architecture_explainer;
    if (ex) {
      const tEl = document.getElementById("cnn-vs-tx-title");
      const bEl = document.getElementById("cnn-vs-tx-body");
      const blEl = document.getElementById("model-bottom-line");
      if (tEl) tEl.textContent = ex.headline;
      if (bEl) bEl.textContent = ex.cnn_vs_transformer;
      if (blEl) blEl.textContent = ex.bottom_line || "";

      const ladderEl = document.getElementById("model-ladder-grid");
      if (ladderEl) {
        ladderEl.innerHTML = ex.ladder
          .map(
            (st) => `
          <div class="ladder-card">
            <div class="ladder-stage">${esc(st.stage)}</div>
            <div class="ladder-arch">${esc(st.arch)}</div>
            <div class="ladder-stats">
              <div><span>Brain Size</span><strong>${esc(st.total_params)}</strong></div>
              <div><span>Trained Knobs</span><strong style="color:var(--green)">${esc(st.trained_params)}</strong></div>
              <div><span>Photo Size</span><strong>${esc(st.input_width)}</strong></div>
              <div><span>Visual Clues</span><strong>${esc(st.feature_width)}</strong></div>
            </div>
            <div class="ladder-layers"><strong>Layers:</strong> ${esc(st.layers)}</div>
            <div class="ladder-plain">${esc(st.plain)}</div>
          </div>`
          )
          .join("");
      }
    }

    const thead = document.getElementById("model-specs-thead");
    const tbody = document.getElementById("model-specs-tbody");
    if (!thead || !tbody) return;

    const sorted = [...data.competitors].sort((a, b) => a.rank - b.rank);
    const medals = { 1: "🥇 #1", 2: "🥈 #2", 3: "🥉 #3" };

    thead.innerHTML = `
      <tr>
        <th class="col-topic">What We're Comparing <span class="th-sub">(Plain-English Meaning)</span></th>
        ${sorted
          .map(
            (c) => `
          <th class="col-agent" style="border-top:5px solid ${esc(c.color)}">
            <div class="th-medal">${medals[c.rank] || "#" + c.rank}</div>
            <div class="th-name" style="color:${esc(c.color)}">${esc(c.name)}</div>
            <div class="th-folder">${esc(c.metrics.model_built_label)}</div>
          </th>`
          )
          .join("")}
      </tr>`;

    const specRows = [
      ["1. What Kind of Brain? (CNN vs Transformer)", "Does the hot dog spotter use Transformer layers like ChatGPT, or a tiny fast photo-scanner CNN?", "deployed_backbone"],
      ["2. Giant AI 'Teachers' (Offline Only)", "Which huge AI models draw and double-check the fake homework photos before training?", "offline_transformers"],
      ["3. Photo Size, Borders & Visual Clues", "How big the image is entering the brain (512→224px), border padding color, and how many visual clues (576) it reads.", "input_and_feature_width"],
      ["4. How Big Is the Brain? (Parameters)", "Total 'knobs' in the model vs how many knobs actually got trained (hint: only 577!).", "param_counts"],
      ["5. Training Time & Guessing Speed", "How fast the model learns and how many milliseconds it takes to guess one photo.", "training_and_latency"],
      ["6. What Data Went Into the Model?", "How many fake vs real photos trained, tuned, and tested this agent's model.", "data_used_for_model"],
      ["7. How They Save the Brain", "Whether they save the whole 3.8 MB brain (.pt), just a tiny 4 KB cheat sheet (.npz), or readable text (.json).", "checkpoint_format"],
      ["8. Extra-Study Practice Tricks (Stage C)", "If it needs 3 extra study rounds on the last eye layer, does it flip/brighten photos so the AI gets tougher?", "stage_c_choices"],
      ["9. Laptop CPU vs GPU Setup", "Where the training runs and how they keep results 100% repeatable.", "compute_and_precision"],
    ];

    tbody.innerHTML = specRows
      .map(
        ([title, plain, key]) => `
      <tr>
        <td class="topic-cell">
          <div class="topic-title">${esc(title)}</div>
          <div class="topic-plain">${esc(plain)}</div>
        </td>
        ${sorted
          .map(
            (c) => `
          <td class="agent-cell" style="--agent-col:${esc(c.color)}">
            <div class="mobile-agent-tag" style="color:${esc(c.color)}">${medals[c.rank] || "#" + c.rank} ${esc(c.name)}</div>
            ${esc((c.model_specs && c.model_specs[key]) || "Not recorded yet")}
          </td>`
          )
          .join("")}
      </tr>`
      )
      .join("");
  }

  function renderCompare(data) {
    const dataGrid = document.getElementById("data-compare-grid");
    const techGrid = document.getElementById("tech-compare-grid");
    if (!dataGrid || !techGrid) return;
    const sorted = [...data.competitors].sort((a, b) => a.rank - b.rank);

    dataGrid.innerHTML = sorted
      .map(
        (c) => `
      <div class="compare-card" style="--accent:${esc(c.color)}">
        <h3>${esc(c.name)} <small style="color:var(--muted);font-weight:600">(#${c.rank})</small></h3>
        <div class="compare-item">
          <strong>🎨 Fake Photo Generators</strong>
          ${esc(c.data_choices.generators)}
        </div>
        <div class="compare-item">
          <strong>👀 Blind Vision Labelers (2 Families)</strong>
          ${esc(c.data_choices.labelers)}
        </div>
        <div class="compare-item">
          <strong>📸 Real Photo Hunting</strong>
          ${esc(c.data_choices.real_source)}
        </div>
        <div class="compare-item drama-box">
          <strong>🔥 Hardest Data Plot Twist</strong>
          ${esc(c.data_choices.hardest_category_drama)}
        </div>
      </div>`
      )
      .join("");

    document.getElementById("tech-compare-grid").innerHTML = sorted
      .map(
        (c) => `
      <div class="compare-card" style="--accent:${esc(c.color)}">
        <h3>${esc(c.name)} <small style="color:var(--muted);font-weight:600">(#${c.rank})</small></h3>
        <div class="compare-item">
          <strong>🌐 Web App Engine</strong>
          ${esc(c.technical_choices.web_stack)}
        </div>
        <div class="compare-item">
          <strong>⚡ Compute &amp; Hardware Strategy</strong>
          ${esc(c.technical_choices.ml_compute)}
        </div>
        <div class="compare-item">
          <strong>🖼️ Image Padding &amp; Resize</strong>
          ${esc(c.technical_choices.padding)}
        </div>
        <div class="compare-item trick-box">
          <strong>🧠 Coolest Engineering Trick</strong>
          ${esc(c.technical_choices.cool_trick)}
        </div>
        <div class="compare-item">
          <strong>✅ Biggest Strength</strong>
          ${esc(c.technical_choices.strength)}
        </div>
        <div class="compare-item drama-box">
          <strong>🚧 Current Bottleneck</strong>
          ${esc(c.technical_choices.bottleneck)}
        </div>
      </div>`
      )
      .join("");
  }

  function renderChart(data, metricKey) {
    const wrap = document.getElementById("chart-wrap");
    if (!wrap) return;
    renderTimeChartInto(wrap, data, metricKey);

    const noteEl = document.getElementById("time-chart-note");
    if (noteEl) {
      noteEl.textContent =
        metricKey === "pilot_accuracy"
          ? "⚠️ Caution: Pilot % is SELF-TESTED on each agent's own test photos — NOT an apples-to-apples shared test!"
          : metricKey === "arena_accuracy"
          ? "⚖️ NEUTRAL ARENA JUDGE: Fair apples-to-apples accuracy (%) on Antigravity's locked 100 unseen real photos (Baseline A = 55%)!"
          : "Hover any dot to see exact numbers. Overall Score measures pipeline progress (/100); every 15 minutes a new point gets plotted!";
    }
  }

  function renderTimeChartInto(wrap, data, metricKey) {
    const hist = data.history || [];
    const byId = Object.fromEntries(data.competitors.map((c) => [c.id, c]));
    const ids = ["codex", "agy", "claude"];

    const W = 560, H = 245, padL = 48, padR = 78, padT = 20, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    let maxVal = metricKey === "scores" || metricKey === "pilot_accuracy" || metricKey === "arena_accuracy" ? 100 : 10;
    for (const h of hist) {
      for (const id of ids) {
        const v = (h[metricKey] && h[metricKey][id]) || 0;
        if (v > maxVal) maxVal = v;
      }
    }
    if (metricKey !== "scores" && metricKey !== "pilot_accuracy" && metricKey !== "arena_accuracy") {
      maxVal = Math.ceil((maxVal * 1.15) / 50) * 50 || 100;
    }

    const xFor = (i) =>
      hist.length === 1 ? padL + plotW / 2 : padL + (i / (hist.length - 1)) * plotW;
    const yFor = (v) => padT + plotH - (v / maxVal) * plotH;

    let gridSvg = "";
    for (let t = 0; t <= 4; t++) {
      const val = Math.round((maxVal * t) / 4);
      const y = yFor(val);
      gridSvg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e6e1d6" stroke-dasharray="3,3" />`;
      gridSvg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5a6275">${val}${metricKey === "pilot_accuracy" || metricKey === "arena_accuracy" ? "%" : ""}</text>`;
    }

    const labelStep = hist.length > 7 ? Math.ceil(hist.length / 6) : 1;
    let xLabels = hist
      .map((h, i) =>
        i % labelStep === 0 || i === hist.length - 1
          ? `<text x="${xFor(i)}" y="${H - 10}" text-anchor="middle" font-size="10.5" fill="#5a6275">${esc(h.time_label)}</text>`
          : ""
      )
      .join("");

    let seriesSvg = "";
    const endLabels = [];
    for (const id of ids) {
      const col = byId[id].color;
      const pts = hist.map((h, i) => [
        xFor(i),
        yFor((h[metricKey] && h[metricKey][id]) || 0),
        (h[metricKey] && h[metricKey][id]) || 0,
      ]);
      if (pts.length > 1) {
        const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
        seriesSvg += `<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`;
      }
      pts.forEach((p, idx) => {
        seriesSvg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="${col}" stroke="#fff" stroke-width="1.8"><title>${byId[id].name} (${hist[idx].time_label}): ${p[2]}</title></circle>`;
      });
      const last = pts[pts.length - 1];
      endLabels.push({ id, name: byId[id].short_name || byId[id].name, col, x: last[0], y: last[1], val: last[2] });
    }

    // Prevent overlapping end labels
    endLabels.sort((a, b) => a.y - b.y);
    for (let i = 1; i < endLabels.length; i++) {
      if (endLabels[i].y - endLabels[i - 1].y < 14) {
        endLabels[i].y = endLabels[i - 1].y + 14;
      }
    }
    for (const lb of endLabels) {
      seriesSvg += `<text x="${(lb.x + 8).toFixed(1)}" y="${(lb.y + 4).toFixed(1)}" font-size="11" font-weight="800" fill="${lb.col}">${esc(lb.name)}: ${lb.val}</text>`;
    }

    const legend = ids
      .map(
        (id) =>
          `<span style="display:inline-flex;align-items:center;gap:5px;margin-right:14px;font-size:0.8rem;font-weight:700;color:${byId[id].color}">● ${esc(byId[id].name)}</span>`
      )
      .join("");

    wrap.innerHTML = `
      <div style="margin-bottom:6px">${legend}</div>
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="245" role="img" aria-label="Progress over time chart">
        ${gridSvg}
        ${xLabels}
        ${seriesSvg}
      </svg>`;
  }

  function renderTurnChart(data, filterAgent) {
    const wrap = document.getElementById("turn-chart-wrap");
    if (!wrap) return;
    renderTurnChartInto(wrap, data, filterAgent);
  }

  function renderTurnChartInto(wrap, data, filterAgent) {
    const turnsMap = data.agent_turns || {};
    const byId = Object.fromEntries(data.competitors.map((c) => [c.id, c]));
    const ids = filterAgent === "all" ? ["codex", "claude", "agy"] : [filterAgent];

    let maxTurns = 1;
    for (const id of ["codex", "claude", "agy"]) {
      const list = turnsMap[id] || [];
      if (list.length > maxTurns) maxTurns = list.length;
    }

    const W = 560, H = 245, padL = 44, padR = 76, padT = 20, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xFor = (turnNum) =>
      maxTurns <= 1 ? padL + plotW / 2 : padL + ((turnNum - 1) / (maxTurns - 1)) * plotW;
    const yFor = (score) => padT + plotH - (score / 100) * plotH;

    let gridSvg = "";
    for (let v = 0; v <= 100; v += 25) {
      const y = yFor(v);
      gridSvg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e6e1d6" stroke-dasharray="3,3" />`;
      gridSvg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5a6275">${v}</text>`;
    }

    let xLabels = "";
    for (let t = 1; t <= maxTurns; t++) {
      xLabels += `<text x="${xFor(t)}" y="${H - 10}" text-anchor="middle" font-size="10.5" fill="#5a6275">T${t}</text>`;
    }

    let seriesSvg = "";
    const endLabels = [];
    for (const id of ids) {
      const list = turnsMap[id] || [];
      if (!list.length) continue;
      const col = byId[id].color;
      const pts = list.map((item) => [xFor(item.turn), yFor(item.score), item]);

      if (pts.length > 1) {
        const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
        seriesSvg += `<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`;
      }

      pts.forEach((p) => {
        const item = p[2];
        const r = item.kind === "star" ? 6.2 : item.kind === "pivot" ? 5.6 : 4.5;
        const fill = item.kind === "pivot" ? "#e9a326" : item.kind === "star" ? "#7b61ff" : col;
        seriesSvg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1.8"><title>${byId[id].name} · Turn ${item.turn} (${item.time}): ${item.label} — Score ${item.score}/100</title></circle>`;
      });

      const last = pts[pts.length - 1];
      endLabels.push({ name: byId[id].short_name || byId[id].name, col, x: last[0], y: last[1], val: last[2].score });
    }

    endLabels.sort((a, b) => a.y - b.y);
    for (let i = 1; i < endLabels.length; i++) {
      if (endLabels[i].y - endLabels[i - 1].y < 14) {
        endLabels[i].y = endLabels[i - 1].y + 14;
      }
    }
    for (const lb of endLabels) {
      seriesSvg += `<text x="${(lb.x + 8).toFixed(1)}" y="${(lb.y + 4).toFixed(1)}" font-size="11" font-weight="800" fill="${lb.col}">${esc(lb.name)}: ${lb.val}</text>`;
    }

    const legend = ids
      .map(
        (id) =>
          `<span style="display:inline-flex;align-items:center;gap:5px;margin-right:14px;font-size:0.8rem;font-weight:700;color:${byId[id].color}">● ${esc(byId[id].name)} (${(turnsMap[id] || []).length} turns)</span>`
      )
      .join("");

    wrap.innerHTML = `
      <div style="margin-bottom:6px">${legend}</div>
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="245" role="img" aria-label="Turn-by-turn progress chart">
        ${gridSvg}
        ${xLabels}
        ${seriesSvg}
      </svg>`;
  }

  function renderTurnsSwimlanes(data) {
    const el = document.getElementById("turns-swimlanes");
    if (!el) return;
    const turnsMap = data.agent_turns || {};
    const sorted = [...data.competitors].sort((a, b) => a.rank - b.rank);

    el.innerHTML = sorted
      .map((c) => {
        const turns = [...(turnsMap[c.id] || [])].reverse();
        const rows = turns
          .map(
            (t) => `
          <div class="turn-item kind-${esc(t.kind || "gain")}">
            <div class="turn-item-top">
              <span class="turn-tag">Turn ${t.turn} · ${esc(t.label)}</span>
              <span class="turn-score-pill" style="color:${esc(c.color)}">${t.score}/100</span>
            </div>
            <div class="turn-time">🕒 ${esc(t.time)}</div>
            <div class="turn-summary">${esc(t.detail)}</div>
          </div>`
          )
          .join("");

        return `
        <div class="compare-card" style="--accent:${esc(c.color)}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <h3 style="margin:0">${esc(c.name)}</h3>
            <span class="status-badge st-early">${turns.length} Turns Logged</span>
          </div>
          <div class="turn-list">${rows}</div>
        </div>`;
      })
      .join("");
  }

  function renderUpdates(data) {
    const el = document.getElementById("updates-feed");
    if (!el) return;
    const items = [...(data.updates_log || [])].reverse();
    el.innerHTML = items
      .map(
        (u) => `
      <div class="update-entry">
        <div class="update-meta">Snapshot #${u.snapshot} · ${esc(u.time)}</div>
        <div class="update-title">${esc(u.title)}</div>
        <ul>${u.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </div>`
      )
      .join("");
  }

  function renderGlossary(data, query = "") {
    const el = document.getElementById("glossary-grid");
    if (!el) return;
    const q = query.trim().toLowerCase();
    const list = (data.glossary || []).filter(
      (g) => !q || g.term.toLowerCase().includes(q) || g.plain.toLowerCase().includes(q)
    );
    el.innerHTML =
      list.length > 0
        ? list
            .map(
              (g) => `
            <div class="gloss-card">
              <div class="gloss-term">${esc(g.term)}</div>
              <p class="gloss-plain">${esc(g.plain)}</p>
            </div>`
            )
            .join("")
        : `<p style="color:var(--muted)">No matching ML terms found.</p>`;
  }

  function updateCountdown() {
    const el = document.getElementById("countdown");
    if (!currentData || !currentData.meta.next_update_iso) {
      el.textContent = "15:00";
      return;
    }
    const diffMs = new Date(currentData.meta.next_update_iso).getTime() - Date.now();
    if (diffMs <= 0) {
      el.textContent = "Updating now...";
      return;
    }
    const totalSec = Math.floor(diffMs / 1000);
    const min = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const sec = String(totalSec % 60).padStart(2, "0");
    el.textContent = `${min}:${sec}`;
  }

  // Event listeners
  document.getElementById("refresh-btn").addEventListener("click", () => fetchLatest(true));

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.tab;
      document.getElementById("panel-data").classList.toggle("hidden", mode === "tech");
      document.getElementById("panel-tech").classList.toggle("hidden", mode === "data");
    });
  });

  document.querySelectorAll("#time-chart-switcher .mini-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#time-chart-switcher .mini-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeChartMetric = btn.dataset.metric;
      if (currentData) renderChart(currentData, activeChartMetric);
    });
  });

  document.querySelectorAll("#turn-agent-filter .mini-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#turn-agent-filter .mini-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTurnAgent = btn.dataset.agent;
      if (currentData) renderTurnChart(currentData, activeTurnAgent);
    });
  });

  document.querySelectorAll("#overview-chart-switcher .mini-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#overview-chart-switcher .mini-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeOverviewMetric = btn.dataset.metric;
      if (currentData) renderOverviewProgressChart(currentData, activeOverviewMetric);
    });
  });

  const gSearch = document.getElementById("glossary-search");
  if (gSearch) {
    gSearch.addEventListener("input", (e) => {
      if (currentData) renderGlossary(currentData, e.target.value);
    });
  }

  // Boot + live polling every 30 seconds
  fetchLatest(false);
  setInterval(() => fetchLatest(false), 30000);
  setInterval(updateCountdown, 1000);
})();
