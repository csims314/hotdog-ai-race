/* Interactive Pass / Fail Arena Photo Inspector */
(function () {
  const GROUP_NAMES = {
    P1: "P1 · Classic Bun",
    P2: "P2 · Bare Dog",
    P3: "P3 · Split / Spiral",
    P4: "P4 · Chopped / Dish",
    P5: "P5 · Wrapped / Hidden",
    N1: "N1 · Unrelated Food",
    N2: "N2 · Other Sausage",
    N3: "N3 · Sliced Sausage",
    N4: "N4 · Sausage in Bun",
    N5: "N5 · Decoy / Carrot Dog",
  };
  const GROUP_ORDER = ["all", "P1", "P2", "P3", "P4", "P5", "N1", "N2", "N3", "N4", "N5"];
  const MODEL_ORDER = ["frontier", "claude", "agy", "codex", "baseline_a"];

  let DATA = null;
  let state = {
    model: "claude",
    filter: "fail",
    group: "all",
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readQuery() {
    const sp = new URLSearchParams(window.location.search);
    const m = sp.get("model");
    const f = sp.get("filter");
    const g = sp.get("group");
    if (m && DATA.models[m]) state.model = m;
    if (f && ["fail", "pass", "all"].includes(f)) state.filter = f;
    if (g && GROUP_ORDER.includes(g)) state.group = g;
  }

  function pushQuery() {
    const url = new URL(window.location.href);
    url.searchParams.set("model", state.model);
    url.searchParams.set("filter", state.filter);
    if (state.group === "all") url.searchParams.delete("group");
    else url.searchParams.set("group", state.group);
    window.history.replaceState({}, "", url.toString());
  }

  function errorKind(item, pr) {
    if (pr.pass) {
      return item.label === 1 ? "Correct Hot Dog" : "Correct Not Hot Dog";
    }
    return item.label === 1 ? "Missed Hot Dog (FN)" : "False Alarm (FP)";
  }

  function predLabel(pred) {
    return pred === 1 ? "🌭 Hot Dog" : "🚫 Not Hot Dog";
  }

  function render() {
    const modelObj = DATA.models[state.model];
    const availModels = MODEL_ORDER.filter((id) => DATA.models[id]);

    const upd = document.getElementById("gal-updated");
    if (upd) {
      upd.textContent = `${DATA.dataset_version} · Evaluated ${DATA.evaluated_at.replace("T", " ")}`;
    }

    // 1. Model tabs
    document.getElementById("gal-model-tabs").innerHTML = availModels
      .map((id) => {
        const m = DATA.models[id];
        const active = id === state.model ? "active" : "";
        return `<button type="button" class="gal-tab ${active}" data-model="${esc(id)}" style="--tab-col:${esc(m.color)}">
          <span>${esc(m.short_name)}</span>
          <strong>${esc(m.accuracy_pct)}%</strong>
        </button>`;
      })
      .join("");

    // Count pass / fail for selected model
    const allForModel = DATA.items.filter((it) => it.preds && it.preds[state.model]);
    const nPass = allForModel.filter((it) => it.preds[state.model].pass).length;
    const nFail = allForModel.length - nPass;
    const nFP = allForModel.filter((it) => !it.preds[state.model].pass && it.label === 0).length;
    const nFN = allForModel.filter((it) => !it.preds[state.model].pass && it.label === 1).length;

    // Model summary banner
    document.getElementById("gal-model-banner").innerHTML = `
      <div class="gal-banner-left" style="border-left:4px solid ${esc(modelObj.color)}">
        <div class="gal-banner-title">${esc(modelObj.name)}</div>
        <div class="gal-banner-sub">${esc(modelObj.subtitle)}</div>
      </div>
      <div class="gal-banner-stats">
        <span class="gal-stat-pill gal-stat-pass">✅ ${nPass} Pass</span>
        <span class="gal-stat-pill gal-stat-fail">❌ ${nFail} Fail</span>
        <span class="gal-stat-pill gal-stat-meta">🚨 ${nFP} False Alarms · 🙈 ${nFN} Missed Hot Dogs</span>
      </div>`;

    // 2. Status filter tabs
    const statusOpts = [
      { id: "fail", label: `❌ Fails (${nFail})` },
      { id: "pass", label: `✅ Passes (${nPass})` },
      { id: "all", label: `📸 All (${allForModel.length})` },
    ];
    document.getElementById("gal-status-tabs").innerHTML = statusOpts
      .map(
        (o) =>
          `<button type="button" class="gal-chip ${state.filter === o.id ? "active" : ""}" data-filter="${o.id}">${esc(o.label)}</button>`
      )
      .join("");

    // 3. Group filter tabs
    document.getElementById("gal-group-tabs").innerHTML = GROUP_ORDER.map((g) => {
      const subset = g === "all" ? allForModel : allForModel.filter((it) => it.group === g);
      const cnt = subset.filter((it) =>
        state.filter === "all" ? true : state.filter === "pass" ? it.preds[state.model].pass : !it.preds[state.model].pass
      ).length;
      const lbl = g === "all" ? `All (${cnt})` : `${g} (${cnt})`;
      return `<button type="button" class="gal-chip gal-chip-sm ${state.group === g ? "active" : ""}" data-group="${g}" title="${esc(GROUP_NAMES[g] || "All groups")}">${esc(lbl)}</button>`;
    }).join("");

    // Filter items
    const shown = allForModel.filter((it) => {
      const pr = it.preds[state.model];
      if (state.filter === "pass" && !pr.pass) return false;
      if (state.filter === "fail" && pr.pass) return false;
      if (state.group !== "all" && it.group !== state.group) return false;
      return true;
    });

    const word = state.filter === "fail" ? "Failed" : state.filter === "pass" ? "Passed" : "All";
    const grpTxt = state.group === "all" ? "across all 10 groups" : `in ${GROUP_NAMES[state.group]}`;
    document.getElementById("gal-grid-title").textContent = `${modelObj.short_name}: ${shown.length} ${word} Photo${shown.length === 1 ? "" : "s"} (${grpTxt})`;

    const grid = document.getElementById("gal-grid");
    if (!shown.length) {
      grid.innerHTML = `<div class="gal-empty">🎉 Zero ${word.toLowerCase()} photos in this filter! Try switching filter or group above.</div>`;
    } else {
      grid.innerHTML = shown
        .map((it) => {
          const pr = it.preds[state.model];
          const cls = pr.pass ? "gal-card-pass" : "gal-card-fail";
          const badge = pr.pass ? "✅ PASS" : "❌ FAIL";
          const detailLine =
            pr.reason != null
              ? `<div class="gal-reason">"${esc(pr.reason)}"</div>`
              : `<div class="gal-score-line">Score: <strong>${(pr.score * 100).toFixed(1)}%</strong>${
                  modelObj.threshold != null ? ` · Cutoff: ${(modelObj.threshold * 100).toFixed(1)}%` : " (Top-1)"
                }</div>`;
          return `
          <article class="gal-card ${cls}" data-aid="${esc(it.arena_id)}" tabindex="0" role="button">
            <div class="gal-img-wrap">
              <img src="${esc(it.thumb)}" alt="${esc(it.title || it.arena_id)}" loading="lazy" />
              <span class="gal-badge ${pr.pass ? "badge-pass" : "badge-fail"}">${badge}</span>
              <span class="gal-group-tag">${esc(it.group)}</span>
            </div>
            <div class="gal-card-body">
              <div class="gal-verdict-kind">${esc(errorKind(it, pr))}</div>
              <div class="gal-kv">
                <span>Truth: <strong>${predLabel(it.label)}</strong></span>
                <span>Said: <strong>${predLabel(pr.pred)}</strong></span>
              </div>
              ${detailLine}
              <div class="gal-id-row">
                <span>${esc(it.arena_id)}</span>
                <span class="gal-tap-hint">Compare all 5 →</span>
              </div>
            </div>
          </article>`;
        })
        .join("");
    }

    // Bind events
    document.querySelectorAll("[data-model]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.model = btn.dataset.model;
        pushQuery();
        render();
      });
    });
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        pushQuery();
        render();
      });
    });
    document.querySelectorAll("[data-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.group = btn.dataset.group;
        pushQuery();
        render();
      });
    });
    document.querySelectorAll(".gal-card").forEach((card) => {
      const open = () => openModal(card.dataset.aid);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(aid) {
    const it = DATA.items.find((x) => x.arena_id === aid);
    if (!it) return;
    const availModels = MODEL_ORDER.filter((id) => DATA.models[id] && it.preds[id]);
    const fReason = it.preds.frontier && it.preds.frontier.reason ? it.preds.frontier.reason : "";

    const rowsHtml = availModels
      .map((id) => {
        const m = DATA.models[id];
        const pr = it.preds[id];
        const scoreTxt =
          pr.score != null
            ? `${(pr.score * 100).toFixed(1)}%${m.threshold != null ? ` (cutoff ${(m.threshold * 100).toFixed(1)}%)` : " (top-1)"}`
            : "Blind vision LLM";
        return `
        <div class="gal-cmp-row ${pr.pass ? "cmp-pass" : "cmp-fail"}">
          <span class="gal-cmp-dot" style="background:${esc(m.color)}"></span>
          <div class="gal-cmp-name">
            <strong>${esc(m.short_name)}</strong>
            <small>${esc(scoreTxt)}</small>
          </div>
          <div class="gal-cmp-call">${predLabel(pr.pred)}</div>
          <div class="gal-cmp-res">${pr.pass ? "✅ PASS" : "❌ FAIL"}</div>
        </div>`;
      })
      .join("");

    const srcLink = it.source_url
      ? `<a href="${esc(it.source_url)}" target="_blank" rel="noopener noreferrer" class="gal-src-link">Open original source (${esc(it.license || "CC")}) ↗</a>`
      : "";

    document.getElementById("gal-modal-body").innerHTML = `
      <div class="gal-modal-grid">
        <div class="gal-modal-photo">
          <img src="${esc(it.thumb)}" alt="${esc(it.title || it.arena_id)}" />
          <div class="gal-modal-meta">
            <div><strong>${esc(it.arena_id)}</strong> · ${esc(GROUP_NAMES[it.group] || it.group)}</div>
            <div>Ground Truth: <strong>${predLabel(it.label)}</strong></div>
            <div class="gal-modal-title">${esc(it.title)}</div>
            ${srcLink}
          </div>
        </div>
        <div class="gal-modal-votes">
          <h3>How all 5 models voted on this photo</h3>
          <div class="gal-cmp-list">${rowsHtml}</div>
          ${fReason ? `<div class="gal-frontier-note"><strong>🧠 Frontier AI visual reasoning:</strong> "${esc(fReason)}"</div>` : ""}
        </div>
      </div>`;

    document.getElementById("gal-modal").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("gal-modal").classList.add("hidden");
  }

  async function init() {
    try {
      const res = await fetch("arena_gallery_data.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) DATA = await res.json();
    } catch (_) {}
    if (!DATA && window.ARENA_GALLERY_DATA) DATA = window.ARENA_GALLERY_DATA;
    if (!DATA) {
      document.getElementById("gal-grid-title").textContent = "Could not load Arena gallery data.";
      return;
    }
    readQuery();
    render();
    document.getElementById("gal-modal-close").addEventListener("click", closeModal);
    document.getElementById("gal-modal-bg").addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  init();
})();
