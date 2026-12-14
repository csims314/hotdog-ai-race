/* Hot Dog AI Race — Detailed 15-Year-Old-Friendly Side-by-Side Comparison Page */
(function () {
  let currentData = null;
  let lastSnapshotNum = null;
  let activeCategory = "all";
  let searchQuery = "";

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

  function buildRows(data, sortedAgents) {
    const arenaById = Object.fromEntries(
      ((data.fair_arena && data.fair_arena.entries) || []).map((e) => [e.agent_id, e])
    );

    const rows = [
      // --- SECTION 1: PROGRESS & SCORES ---
      {
        section: "🏆 Part 1: Live Standings & Progress (Who's Winning Right Now?)",
        cat: "progress",
        title: "Current Rank & Score",
        plain: "Score out of 100 based on code (20), fake data (25), models/pilot (25), real photos (20), and strict plan rules (10).",
        val: (c) => {
          const medals = { 1: "🥇 #1", 2: "🥈 #2", 3: "🥉 #3" };
          return `<div class="big-score-cell" style="color:${esc(c.color)}">${medals[c.rank] || "#" + c.rank} · ${c.overall_score} / 100</div><div class="sub-line">${esc(c.badge)}</div>`;
        },
      },
      {
        cat: "progress",
        title: "What It's Doing Right Now",
        plain: "The exact step this AI agent is actively working on in its folder at this moment.",
        val: (c) => `<strong>${esc(c.status_stage)}</strong><div class="sub-line">Folder: <code>${esc(c.folder)}</code></div>`,
      },
      {
        cat: "progress",
        title: "Model Built By This Agent",
        plain: "Always shows WHICH agent trained the model (not just 'MobileNetV3' or 'B200').",
        val: (c) => {
          const a = arenaById[c.id];
          const ready = a && a.ready;
          return `<span class="status-badge ${ready ? "st-done" : "st-pending"}">${ready ? "✅ Checkpoint Saved (.pt)" : "⏳ Not Trained Yet"}</span><div>${esc(c.metrics.model_built_label)}</div>`;
        },
      },
      {
        cat: "progress",
        title: "Self-Reported Pilot Score",
        plain: "How well the agent's model scored on ITS OWN 100-photo test set (vs baseline Model A). Remember: each agent made its own test, so this isn't apples-to-apples yet!",
        val: (c) => {
          if (c.pilot_breakdown) {
            const p = c.pilot_breakdown;
            return `<strong style="color:${esc(c.color)}">${esc(c.short_name)}'s ${esc(p.challenger_name)}: ${p.b_total}/100</strong><div class="sub-line">Beat Baseline A (${p.a_total}/100) by <strong>+${p.delta_pp} pts</strong> on ${esc(p.track)}</div>`;
          }
          return `<span class="muted-text">${esc(c.metrics.best_pilot_score)}</span><div class="sub-line">Needs labeled data first before training A &amp; B200.</div>`;
        },
      },
      {
        cat: "progress",
        title: "Fair Shared-Dataset Score",
        plain: "How all 3 agents' frozen models perform on the EXACT SAME unseen photos — the only truly fair head-to-head test!",
        val: (c) => {
          const a = arenaById[c.id];
          return a
            ? `<strong>${esc(a.shared_score)}</strong><div class="sub-line">${esc(a.status_note)}</div>`
            : `<span class="muted-text">Not run yet</span>`;
        },
      },
      {
        cat: "progress",
        title: "Real 1,000-Photo Final Exam",
        plain: "The ultimate boss fight: 950/1,000 on verified REAL photos + at least 90/100 in every single category + beat Model A.",
        val: (c) => `<strong>${esc(c.metrics.real_exam_score)}</strong><div class="sub-line">${esc(c.milestones.real_exam.detail)}</div>`,
      },
      {
        cat: "progress",
        title: "Paid API Money Spent",
        plain: "How much real cash this agent spent on cloud AI calls (open-weight models on local/OpenBench GPUs cost $0!).",
        val: (c) => `<strong>$${Number(c.metrics.spend_usd).toFixed(2)}</strong><div class="sub-line">${esc(c.compare_extras?.spend_note || "")}</div>`,
      },

      // --- SECTION 2: MODEL ARCHITECTURE, LAYERS, PARAMS & TRAINING ---
      {
        section: "🧠 Part 2: Model Architecture, Parameters, Layers & Training Time",
        cat: "models",
        title: "Deployed Classifier & CNN vs Transformer Layers",
        plain: "Are there Transformer layers inside the hot dog spotter? NO — it's a fast 13-block CNN (MobileNetV3-Small, 0 Transformer layers)!",
        val: (c) => esc(c.model_specs?.deployed_backbone || "MobileNetV3-Small CNN (0 Transformer layers)"),
      },
      {
        cat: "models",
        title: "Offline Teacher Transformers (Data Creation)",
        plain: "Giant Transformer models ONLY run offline to generate fake photos (DiTs) and blind-label them (VLMs) — teacher-student distillation!",
        val: (c) => esc(c.model_specs?.offline_transformers || ""),
      },
      {
        cat: "models",
        title: "Input Width, Internal Resize & Feature Vector Width",
        plain: "Source canvas width (512×512), internal network input (224×224×3 full frame, no crop), padding RGB, and pooled clue vector width (576 vs 1,280).",
        val: (c) => esc(c.model_specs?.input_and_feature_width || ""),
      },
      {
        cat: "models",
        title: "Parameter Count (Full vs Trimmed vs Trained)",
        plain: "Exact count of adjustable math weights across Baseline A (2.54M), trimmed B (927,585 total / 577 trained), Stage C (57,025 trained), and Stage D (4.01M / 1,281 trained).",
        val: (c) => esc(c.model_specs?.param_counts || ""),
      },
      {
        cat: "models",
        title: "Measured Training Time, Speed & CPU Latency",
        plain: "How fast the head trained, feature extraction time, single-photo prediction speed (ms), and peak RAM usage.",
        val: (c) => esc(c.model_specs?.training_and_latency || ""),
      },
      {
        cat: "models",
        title: "Exact Data Used to Train & Test Model",
        plain: "Exactly how many fake vs real photos went into training, threshold tuning, and pilot/exam scoring.",
        val: (c) => esc(c.model_specs?.data_used_for_model || ""),
      },
      {
        cat: "models",
        title: "Checkpoint Format & Folded Scaler Math",
        plain: "How each agent saves its trained model (.pt full state_dict vs tiny .npz weights vs human-readable JSON!).",
        val: (c) => esc(c.model_specs?.checkpoint_format || ""),
      },
      {
        cat: "models",
        title: "Stage-C Unfrozen Layer & Augmentation Choices",
        plain: "When fine-tuning block features[-1] (56,448 params) + head, notice the real difference: Codex uses NO flips/jitter, while Claude & AGY add flips + brightness/contrast jitter!",
        val: (c) => esc(c.model_specs?.stage_c_choices || ""),
      },
      {
        cat: "models",
        title: "Compute, Precision & Reproducibility Flags",
        plain: "CPU vs CUDA auto-detect, thread caps, sklearn LBFGS regularization flags, and random seed.",
        val: (c) => esc(c.model_specs?.compute_and_precision || ""),
      },

      // --- SECTION 3: DATA CHOICES ---
      {
        section: "🍕 Part 3: Data Choices (How They Make, Label & Hunt Photos)",
        cat: "data",
        title: "Fake ('Synthetic') Image AIs",
        plain: "Which image-generating AIs they chose to draw fake training pictures of hot dogs, bratwursts, carrot dogs, and empty buns.",
        val: (c) => esc(c.data_choices.generators),
      },
      {
        cat: "data",
        title: "Cross-Generator Anti-Cheat?",
        plain: "If you train AND test on the same image AI, the model might cheat by memorizing its art style. Using a 2nd image AI for testing stops that!",
        val: (c) => esc(c.compare_extras?.cross_gen || "Not specified"),
      },
      {
        cat: "data",
        title: "Fake Photos Made & Accepted",
        plain: "How many fake photos they generated vs how many passed the strict 2-AI blind quality check (target: 200 -> 800 -> 2,000).",
        val: (c) => `<strong>${c.metrics.synthetic_generated.toLocaleString()} generated</strong> · <strong style="color:${esc(c.color)}">${c.metrics.synthetic_accepted.toLocaleString()} accepted</strong><div class="sub-line">${esc(c.milestones.blind_labeling.detail)}</div>`,
      },
      {
        cat: "data",
        title: "Blind Two-AI Vision Labelers",
        plain: "Two DIFFERENT vision AIs look ONLY at the pixels (never the prompt!) and vote 'hot dog', 'other', or 'unsure'. Both must agree!",
        val: (c) => esc(c.data_choices.labelers),
      },
      {
        cat: "data",
        title: "Real Photos Collected & Verified",
        plain: "Real camera photos hunted from Wikimedia Commons (need 100 tune + 200 select + 1,000 final = 1,300 verified real photos).",
        val: (c) => `<strong>${c.metrics.real_downloaded.toLocaleString()} downloaded</strong> · <strong>${c.metrics.real_verified.toLocaleString()} verified</strong><div class="sub-line">${esc(c.data_choices.real_source)}</div>`,
      },
      {
        cat: "data",
        title: "Biggest Data Plot Twist / Drama",
        plain: "The weirdest or hardest real-world ML failure this agent ran into while building its dataset!",
        val: (c) => `<div class="cell-drama">${esc(c.data_choices.hardest_category_drama)}</div>`,
      },

      // --- SECTION 4: TECHNICAL CHOICES ---
      {
        section: "⚙️ Part 4: Technical Choices (Code, Servers, Math & Speed)",
        cat: "tech",
        title: "Web App Engine (Browser Game)",
        plain: "What Python tool powers the local browser challenge where a human can guess Hot Dog vs Other.",
        val: (c) => `<strong>${esc(c.technical_choices.web_stack)}</strong><div class="sub-line">${esc(c.milestones.browser_app.detail)}</div>`,
      },
      {
        cat: "tech",
        title: "Image Padding & Resize Style",
        plain: "Every photo becomes a 512×512 square (without cropping edges!) and resizes to 224×224. Notice the sneaky padding color difference!",
        val: (c) => esc(c.technical_choices.padding),
      },
      {
        cat: "tech",
        title: "Hardware & Compute Setup",
        plain: "Where the heavy lifting runs — laptop CPU, remote OpenBench GPUs, local Ollama, or cloud AI workflows.",
        val: (c) => esc(c.technical_choices.ml_compute),
      },
      {
        cat: "tech",
        title: "Model Size & Training Speed",
        plain: "How many trainable 'knobs' (parameters) their model has and how fast it trained (smaller & faster wins ties!).",
        val: (c) => `<strong>${esc(c.metrics.model_params)}</strong><div class="sub-line">Train time: ${esc(c.metrics.training_time)}</div>`,
      },
      {
        cat: "tech",
        title: "Tests & Anti-Cheating Proof",
        plain: "Automated unit + browser tests (Playwright) proving no labels leak to the browser, no duplicates sneak in, and scoring math is exact.",
        val: (c) => `<strong>${esc(c.metrics.tests_status)}</strong><div class="sub-line">${esc(c.compare_extras?.anti_cheat || c.score_breakdown.plan_rigor.note)}</div>`,
      },

      // --- SECTION 5: VIBE CHECK ---
      {
        section: "🎯 Part 5: The 15-Year-Old Verdict (Tricks, Strengths & Next Moves)",
        cat: "verdict",
        title: "Coolest Engineering Trick",
        plain: "The smartest move this agent pulled off that's genuinely worth learning if you're new to ML!",
        val: (c) => `<div class="cell-trick">${esc(c.technical_choices.cool_trick)}</div>`,
      },
      {
        cat: "verdict",
        title: "Biggest Superpower Right Now",
        plain: "Where this agent is beating the other two right now.",
        val: (c) => esc(c.technical_choices.strength),
      },
      {
        cat: "verdict",
        title: "Biggest Bottleneck (What's Slowing It)",
        plain: "The main roadblock keeping this agent from jumping ahead.",
        val: (c) => `<div class="cell-drama">${esc(c.technical_choices.bottleneck)}</div>`,
      },
      {
        cat: "verdict",
        title: "What It Must Do Next To Win",
        plain: "The single highest-impact next move for this agent in the next 15–60 minutes.",
        val: (c) => `<strong>${esc(c.compare_extras?.next_move || "Keep pushing toward verified real photos and B200/B800 training!")}</strong>`,
      },
    ];

    return rows;
  }

  function render(data) {
    const m = data.meta;
    document.getElementById("snapshot-num").textContent = `#${m.snapshot_number}`;
    document.getElementById("updated-human").textContent = m.updated_at_human;
    document.getElementById("analyst-headline").textContent = m.analyst_headline;
    document.getElementById("honest-caveat").textContent = m.honest_caveat;

    const agyBanner = document.getElementById("agy-folder-banner");
    if (m.agy_folder_note) {
      agyBanner.style.display = "block";
      document.getElementById("agy-folder-note").textContent = m.agy_folder_note;
    } else {
      agyBanner.style.display = "none";
    }

    const sorted = [...data.competitors].sort((a, b) => a.rank - b.rank);
    const medals = { 1: "🥇 #1", 2: "🥈 #2", 3: "🥉 #3" };

    document.getElementById("big-compare-thead").innerHTML = `
      <tr>
        <th class="col-topic">What We're Comparing <span class="th-sub">(Plain-English Guide)</span></th>
        ${sorted
          .map(
            (c) => `
          <th class="col-agent" style="border-top:5px solid ${esc(c.color)}">
            <div class="th-medal">${medals[c.rank] || "#" + c.rank} · ${c.overall_score}/100</div>
            <div class="th-name" style="color:${esc(c.color)}">${esc(c.name)}</div>
            <div class="th-folder">📁 ${esc(c.folder)}</div>
          </th>`
          )
          .join("")}
      </tr>`;

    const rows = buildRows(data, sorted);
    const q = searchQuery.trim().toLowerCase();
    let html = "";
    let lastShownSection = null;

    for (const row of rows) {
      if (activeCategory !== "all" && row.cat !== activeCategory) continue;

      const cellHtmls = sorted.map((c) => row.val(c));
      if (q) {
        const hay = (row.title + " " + row.plain + " " + cellHtmls.join(" ")).toLowerCase();
        if (!hay.includes(q)) continue;
      }

      if (row.section && row.section !== lastShownSection) {
        html += `<tr class="section-divider-row"><td colspan="${sorted.length + 1}">${esc(row.section)}</td></tr>`;
        lastShownSection = row.section;
      }

      html += `
        <tr>
          <td class="topic-cell">
            <div class="topic-title">${esc(row.title)}</div>
            <div class="topic-plain">${esc(row.plain)}</div>
          </td>
          ${cellHtmls
            .map(
              (h, idx) => `
            <td class="agent-cell" style="--agent-col:${esc(sorted[idx].color)}">
              <div class="mobile-agent-tag" style="color:${esc(sorted[idx].color)}">${medals[sorted[idx].rank] || "#" + sorted[idx].rank} ${esc(sorted[idx].name)} (${sorted[idx].overall_score}/100)</div>
              ${h}
            </td>`
            )
            .join("")}
        </tr>`;
    }

    document.getElementById("big-compare-tbody").innerHTML =
      html || `<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:28px;">No rows match your filter.</td></tr>`;
  }

  async function fetchLatest(manual = false) {
    let data = null;
    try {
      const res = await fetch("dashboard_data.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) data = await res.json();
    } catch (_) {
      if (window.DASHBOARD_DATA) data = window.DASHBOARD_DATA;
    }
    if (!data && window.DASHBOARD_DATA) data = window.DASHBOARD_DATA;
    if (!data) return;

    const isNew = lastSnapshotNum !== null && data.meta.snapshot_number !== lastSnapshotNum;
    lastSnapshotNum = data.meta.snapshot_number;
    currentData = data;
    render(data);

    if (isNew) {
      showToast(`🌭 Snapshot #${data.meta.snapshot_number} loaded!`);
    } else if (manual) {
      showToast("Up to date — viewing the latest snapshot!");
    }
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
    el.textContent = `${String(Math.floor(totalSec / 60)).padStart(2, "0")}:${String(totalSec % 60).padStart(2, "0")}`;
  }

  document.getElementById("refresh-btn").addEventListener("click", () => fetchLatest(true));

  document.querySelectorAll("#cat-filters .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#cat-filters .tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.cat;
      if (currentData) render(currentData);
    });
  });

  document.getElementById("row-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (currentData) render(currentData);
  });

  fetchLatest(false);
  setInterval(() => fetchLatest(false), 30000);
  setInterval(updateCountdown, 1000);
})();
