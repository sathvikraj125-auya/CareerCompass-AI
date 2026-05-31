(() => {
    if (window.__ccai_feature_pack_2_loaded) return;
    window.__ccai_feature_pack_2_loaded = true;

    const KEYS = {
        draftPrefix: "ccai_draft_",
        snapshots: "ccai_snapshots_v2",
        pinned: "ccai_pinned_v2",
        prefs: "ccai_prefs_v2",
        mode: "cc_mode"
    };

    const state = {
        search: "",
        focusMode: false,
        compactMode: false,
        toolCard: null,
        snapshotBox: null,
        pinnedBox: null,
        compareBox: null,
        overviewBox: null,
        searchInput: null
    };

    function ready(fn) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", fn, { once: true });
        } else {
            fn();
        }
    }

    function qs(sel, root = document) {
        return root.querySelector(sel);
    }

    function qsa(sel, root = document) {
        return Array.from(root.querySelectorAll(sel));
    }

    function safeParse(json, fallback) {
        try {
            return JSON.parse(json);
        } catch {
            return fallback;
        }
    }

    function getJSON(key, fallback) {
        return safeParse(localStorage.getItem(key) || "", fallback);
    }

    function setJSON(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function escapeHtml(value) {
        return String(value ?? "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#39;");
    }

    function toast(message) {
        let el = qs("#ccaiToast");
        if (!el) {
            el = document.createElement("div");
            el.id = "ccaiToast";
            el.className = "ccai-toast";
            document.body.appendChild(el);
        }

        el.textContent = message;
        el.classList.add("show");

        clearTimeout(window.__ccaiToastTimer);
        window.__ccaiToastTimer = setTimeout(() => {
            el.classList.remove("show");
        }, 1800);
    }

    function injectStyles() {
        if (qs("#ccaiAddonStyles")) return;

        const style = document.createElement("style");
        style.id = "ccaiAddonStyles";
        style.textContent = `
            .ccai-toast{
                position:fixed;
                left:50%;
                bottom:18px;
                transform:translateX(-50%) translateY(16px);
                opacity:0;
                pointer-events:none;
                z-index:9999;
                padding:12px 16px;
                border-radius:999px;
                background:rgba(17,28,46,.96);
                border:1px solid rgba(255,255,255,.10);
                color:var(--text);
                box-shadow:0 16px 40px rgba(0,0,0,.24);
                transition:opacity .18s ease, transform .18s ease;
                font-weight:700;
                font-size:13px;
                max-width:min(92vw, 560px);
                text-align:center;
            }

            .ccai-toast.show{
                opacity:1;
                transform:translateX(-50%) translateY(0);
            }

            body.ccai-focus-mode .sidebar{
                width:72px !important;
                min-width:72px !important;
                overflow:hidden !important;
                padding:12px !important;
            }

            body.ccai-focus-mode .sidebar > *{
                display:none !important;
            }

            body.ccai-focus-mode .app{
                grid-template-columns:72px 1fr !important;
            }

            body.ccai-focus-mode .main{
                width:100%;
            }

            #ccaiExitFocus{
                display:none;
            }

            body.ccai-focus-mode #ccaiExitFocus{
                display:inline-flex !important;
                position:fixed;
                left:16px;
                top:16px;
                z-index:10000;
                padding:12px 16px;
                border-radius:999px;
                background:linear-gradient(135deg, var(--accent), var(--accent2));
                color:#fff;
                font-weight:800;
                box-shadow:0 16px 40px rgba(0,0,0,.28);
            }

            body.ccai-compact-mode .panel,
            body.ccai-compact-mode .side-card{
                padding:12px !important;
            }

            body.ccai-compact-mode .hero h1{
                font-size:38px !important;
            }

            body.ccai-compact-mode .stack-item{
                padding:10px !important;
            }

            body.ccai-compact-mode .card{
                padding:14px !important;
            }

            .ccai-overview{
                padding:16px 18px;
                display:flex;
                flex-wrap:wrap;
                gap:10px;
                align-items:center;
                justify-content:space-between;
            }

            .ccai-overview-left,
            .ccai-overview-right{
                display:flex;
                flex-wrap:wrap;
                gap:8px;
                align-items:center;
            }

            .ccai-chip{
                display:inline-flex;
                align-items:center;
                gap:6px;
                padding:8px 12px;
                border-radius:999px;
                background:var(--panel2);
                border:1px solid var(--border);
                color:var(--text);
                font-size:12px;
                font-weight:700;
                white-space:nowrap;
            }

            .ccai-chip strong{
                color:var(--accent2);
            }

            .ccai-tool-grid{
                display:grid;
                grid-template-columns:repeat(2, minmax(0, 1fr));
                gap:8px;
            }

            .ccai-tool-grid .secondary-btn{
                width:100%;
            }

            .ccai-mini-grid{
                display:grid;
                grid-template-columns:repeat(3, minmax(0, 1fr));
                gap:8px;
                margin-top:10px;
            }

            .ccai-mini-grid button{
                padding:10px 10px;
                border-radius:12px;
                font-size:12px;
            }

            .ccai-section-search{
                width:100%;
                margin-top:10px;
            }

            .ccai-snapshot-list{
                display:flex;
                flex-direction:column;
                gap:8px;
                margin-top:10px;
                max-height:220px;
                overflow:auto;
            }

            .ccai-snapshot-item{
                display:flex;
                flex-direction:column;
                gap:4px;
                text-align:left;
                width:100%;
                padding:10px 12px;
                border-radius:14px;
                background:rgba(255,255,255,.03);
                border:1px solid var(--border);
                color:var(--text);
            }

            .ccai-snapshot-item strong{
                font-size:13px;
            }

            .ccai-snapshot-item span{
                font-size:12px;
                color:var(--muted);
            }

            .ccai-inline-box{
                margin-top:10px;
                padding:12px;
                border-radius:14px;
                border:1px solid var(--border);
                background:rgba(255,255,255,.03);
                color:var(--text);
                font-size:13px;
                line-height:1.55;
                white-space:pre-wrap;
            }

            .ccai-pinned-card{
                display:flex;
                flex-direction:column;
                gap:8px;
                padding:12px;
                border-radius:14px;
                background:rgba(255,255,255,.03);
                border:1px solid var(--border);
            }

            .ccai-pinned-card strong{
                font-size:14px;
            }

            .ccai-pinned-card small{
                color:var(--muted);
            }

            .ccai-pinned-actions{
                display:flex;
                gap:8px;
                flex-wrap:wrap;
            }

            .ccai-pinned-actions button{
                padding:8px 10px;
                font-size:12px;
                border-radius:12px;
            }

            .ccai-collapsed .stack-list,
            .ccai-collapsed .chip-list,
            .ccai-collapsed .bullet-list,
            .ccai-collapsed .stack-item,
            .ccai-collapsed .side-text{
                display:none !important;
            }

            .ccai-collapsible{
                cursor:pointer;
                user-select:none;
            }

            .ccai-collapsible::after{
                content:"▾";
                margin-left:auto;
                color:var(--muted);
                font-size:12px;
            }

            .ccai-collapsed .ccai-collapsible::after{
                content:"▸";
            }

            @media print{
                .sidebar,
                .action-row,
                .result-actions,
                .ccai-overview,
                .ccai-tool-grid,
                .ccai-mini-grid,
                .ccai-snapshot-list,
                #ccaiToast,
                #ccaiExitFocus{
                    display:none !important;
                }

                body{
                    background:#fff !important;
                    color:#000 !important;
                }

                .app{
                    grid-template-columns:1fr !important;
                    padding:0 !important;
                }

                .panel{
                    box-shadow:none !important;
                    border:1px solid #ddd !important;
                    background:#fff !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function getMode() {
        return localStorage.getItem(KEYS.mode) || qs(".mode-btn.active")?.dataset.mode || "roadmap";
    }

    function getFormValues() {
        return {
            career: qs("#career")?.value || "",
            level: qs("#level")?.value || "",
            hours: qs("#hours")?.value || "",
            interests: qs("#interests")?.value || "",
            location: qs("#location")?.value || "",
            goals: qs("#goals")?.value || ""
        };
    }

    function setFormValues(values = {}) {
        ["career", "level", "hours", "interests", "location", "goals"].forEach((id) => {
            const el = qs(`#${id}`);
            if (el && values[id] !== undefined) el.value = values[id];
        });
    }

    function draftKey(mode = getMode()) {
        return `${KEYS.draftPrefix}${mode}`;
    }

    function saveDraft() {
        localStorage.setItem(draftKey(), JSON.stringify(getFormValues()));
        updateDraftStatus();
    }

    function restoreDraft(mode = getMode()) {
        const saved = getJSON(draftKey(mode), null);
        if (saved) setFormValues(saved);
        updateDraftStatus();
    }

    function clearDraft(mode = getMode()) {
        localStorage.removeItem(draftKey(mode));
        updateDraftStatus();
    }

    function updateDraftStatus() {
        const el = qs("#ccaiDraftStatus");
        if (!el) return;
        const saved = localStorage.getItem(draftKey(getMode()));
        el.textContent = saved ? `Draft saved for ${getMode()}.` : `No draft saved for ${getMode()}.`;
    }

    function getCurrentResult() {
        const raw = localStorage.getItem("cc_last_result");
        return raw ? safeParse(raw, null) : null;
    }

    function getSnapshots() {
        return getJSON(KEYS.snapshots, []);
    }

    function setSnapshots(list) {
        setJSON(KEYS.snapshots, list.slice(0, 12));
        renderSnapshots();
    }

    function saveSnapshot(data) {
        if (!data) return;

        const snapshot = {
            id: `snap_${Date.now()}`,
            timestamp: new Date().toLocaleString(),
            mode: getMode(),
            title: data.title || "Career roadmap",
            score: Number(data.score || 0),
            summary: data.summary || "",
            signature: JSON.stringify(data),
            data
        };

        const snapshots = getSnapshots();
        const latest = snapshots[0];
        if (latest && latest.signature === snapshot.signature) return;

        snapshots.unshift(snapshot);
        setSnapshots(snapshots);
    }

    function pinCurrentResult() {
        const data = getCurrentResult();
        if (!data) {
            toast("Nothing to pin yet.");
            return;
        }

        setJSON(KEYS.pinned, {
            timestamp: new Date().toLocaleString(),
            mode: getMode(),
            data
        });

        renderPinned();
        toast("Result pinned.");
    }

    function unpinCurrentResult() {
        localStorage.removeItem(KEYS.pinned);
        renderPinned();
        toast("Pin cleared.");
    }

    function getPinned() {
        return getJSON(KEYS.pinned, null);
    }

    function guessTrack(text = "") {
        const t = String(text).toLowerCase();
        if (/(ai|machine learning|ml|llm|genai|prompt|deep learning)/.test(t)) return "AI";
        if (/(web|frontend|react|node|javascript|typescript|full stack)/.test(t)) return "Web";
        if (/(mobile|android|ios|flutter|react native|app)/.test(t)) return "Mobile";
        if (/(design|ui|ux|figma|product design)/.test(t)) return "Design";
        if (/(security|cyber|hacking|network|owasp)/.test(t)) return "Security";
        if (/(data|sql|tableau|power bi|analytics|pandas)/.test(t)) return "Data";
        return "General";
    }

    function estimateWeeks() {
        const level = (qs("#level")?.value || "Beginner").toLowerCase();
        const hours = Number(qs("#hours")?.value || 2);
        let base = 10;

        if (hours >= 6) base = 6;
        else if (hours >= 4) base = 8;
        else if (hours >= 2) base = 10;
        else base = 12;

        if (level === "intermediate") base -= 1;
        if (level === "advanced") base -= 2;
        if (level === "beginner") base += 2;

        base = Math.max(3, base);
        return `${base}-${base + 3} weeks`;
    }

    function buildOverviewChips(data) {
        const values = getFormValues();
        const track = guessTrack(`${values.career} ${values.interests} ${values.goals}`);
        const score = Number(data?.score || 0);
        const difficulty = data?.difficulty || "Moderate";
        const mode = getMode();
        const hours = values.hours || "2";
        const weeks = estimateWeeks();

        return `
            <span class="ccai-chip"><strong>Track</strong> ${escapeHtml(track)}</span>
            <span class="ccai-chip"><strong>Score</strong> ${escapeHtml(score)}</span>
            <span class="ccai-chip"><strong>Difficulty</strong> ${escapeHtml(difficulty)}</span>
            <span class="ccai-chip"><strong>Hours</strong> ${escapeHtml(hours)}/day</span>
            <span class="ccai-chip"><strong>Focus</strong> ${escapeHtml(weeks)}</span>
            <span class="ccai-chip"><strong>Mode</strong> ${escapeHtml(mode)}</span>
        `;
    }

    function updateOverview(data) {
        const resultWrap = qs("#resultWrap");
        if (!resultWrap) return;

        if (!state.overviewBox) {
            state.overviewBox = document.createElement("div");
            state.overviewBox.id = "ccaiOverview";
            state.overviewBox.className = "panel ccai-overview";
            resultWrap.insertBefore(state.overviewBox, resultWrap.firstChild);
        }

        state.overviewBox.innerHTML = `
            <div class="ccai-overview-left">${buildOverviewChips(data)}</div>
            <div class="ccai-overview-right">
                <span class="ccai-chip"><strong>Saved</strong> ${getSnapshots().length}</span>
                <span class="ccai-chip"><strong>Pin</strong> ${getPinned() ? "On" : "Off"}</span>
            </div>
        `;
        state.overviewBox.classList.remove("hidden");
    }

    function buildMarkdown(data) {
        if (!data) return "# CareerCompass AI\n\nNo roadmap available.";

        const lines = [];
        lines.push(`# ${data.title || "Career roadmap"}`);
        lines.push("");
        lines.push(`Score: ${data.score ?? 0}/100`);
        lines.push(`Difficulty: ${data.difficulty || "Moderate"}`);
        lines.push("");
        if (data.summary) {
            lines.push(data.summary);
            lines.push("");
        }

        const addSection = (title, items) => {
            if (!Array.isArray(items) || !items.length) return;
            lines.push(`## ${title}`);
            lines.push("");
            items.forEach((item) => {
                if (typeof item === "string") {
                    lines.push(`- ${item}`);
                } else if (item && typeof item === "object") {
                    const parts = [];
                    Object.entries(item).forEach(([k, v]) => {
                        if (Array.isArray(v)) {
                            parts.push(`${k}: ${v.join(", ")}`);
                        } else if (v !== undefined && v !== null && String(v).trim() !== "") {
                            parts.push(`${k}: ${v}`);
                        }
                    });
                    lines.push(`- ${parts.join(" | ")}`);
                }
            });
            lines.push("");
        };

        addSection("Roadmap", data.roadmap?.map((p) => ({
            phase: p.phase,
            title: p.title,
            duration: p.duration,
            focus: p.focus,
            actions: Array.isArray(p.actions) ? p.actions : []
        })));
        addSection("Skills", data.skills);
        addSection("Projects", data.projects);
        addSection("Salary Path", data.salaryPath);
        addSection("Resources", data.resources);
        addSection("Mistakes to Avoid", data.mistakes);
        addSection("Interview Prep", data.interviewQuestions);
        addSection("Daily Routine", data.dailyRoutine);
        addSection("Next Steps", data.nextSteps);

        return lines.join("\n");
    }

    function downloadFile(filename, content, mime = "text/plain") {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function copyText(text) {
        if (!text) {
            toast("Nothing to copy.");
            return;
        }

        navigator.clipboard.writeText(text)
            .then(() => toast("Copied."))
            .catch(() => toast("Copy failed."));
    }

    function exportMarkdown() {
        const data = getCurrentResult();
        if (!data) {
            toast("No roadmap to export.");
            return;
        }

        const values = getFormValues();
        const name = (values.career || "career").replace(/\s+/g, "-").toLowerCase();
        downloadFile(`CareerCompass-${name}.md`, buildMarkdown(data), "text/markdown");
        toast("Markdown exported.");
    }

    function printRoadmap() {
        if (!getCurrentResult()) {
            toast("Nothing to print.");
            return;
        }
        window.print();
    }

    function compareLatestSnapshots() {
        const snaps = getSnapshots();
        if (snaps.length < 2) {
            toast("Need at least two saved roadmaps.");
            return;
        }

        const [latest, prev] = snaps;
        const scoreDiff = (latest.score || 0) - (prev.score || 0);
        const roadmapDiff = (latest.data?.roadmap?.length || 0) - (prev.data?.roadmap?.length || 0);
        const projectDiff = (latest.data?.projects?.length || 0) - (prev.data?.projects?.length || 0);

        if (!state.compareBox) {
            state.compareBox = document.createElement("div");
            state.compareBox.className = "ccai-inline-box";
            state.compareBox.id = "ccaiCompareBox";
            const toolCard = qs("#ccaiToolCard");
            if (toolCard) toolCard.appendChild(state.compareBox);
        }

        state.compareBox.textContent =
            `Latest: ${latest.title} (${latest.score}/100)\n` +
            `Previous: ${prev.title} (${prev.score}/100)\n` +
            `Score change: ${scoreDiff > 0 ? "+" : ""}${scoreDiff}\n` +
            `Roadmap sections change: ${roadmapDiff > 0 ? "+" : ""}${roadmapDiff}\n` +
            `Project count change: ${projectDiff > 0 ? "+" : ""}${projectDiff}`;

        toast("Compared last two snapshots.");
    }

    function renderPinned() {
        if (!state.pinnedBox) return;

        const pinned = getPinned();
        if (!pinned) {
            state.pinnedBox.innerHTML = `<div class="side-text">No pinned roadmap yet.</div>`;
            return;
        }

        const d = pinned.data || {};
        state.pinnedBox.innerHTML = `
            <div class="ccai-pinned-card">
                <strong>${escapeHtml(d.title || "Pinned roadmap")}</strong>
                <small>${escapeHtml(pinned.timestamp || "")}</small>
                <small>Score: ${escapeHtml(d.score ?? 0)} | Difficulty: ${escapeHtml(d.difficulty || "Moderate")}</small>
                <div class="ccai-pinned-actions">
                    <button type="button" class="secondary-btn" id="ccaiOpenPinned">Open</button>
                    <button type="button" class="secondary-btn" id="ccaiUnpinPinned">Unpin</button>
                </div>
            </div>
        `;

        qs("#ccaiOpenPinned")?.addEventListener("click", () => {
            window.renderResult(d);
            qs("#resultWrap")?.scrollIntoView({ behavior: "smooth", block: "start" });
            toast("Pinned roadmap opened.");
        });

        qs("#ccaiUnpinPinned")?.addEventListener("click", unpinCurrentResult);
    }

    function renderSnapshots() {
        if (!state.snapshotBox) return;

        const snaps = getSnapshots();
        if (!snaps.length) {
            state.snapshotBox.innerHTML = `<div class="side-text">No snapshots yet.</div>`;
            return;
        }

        state.snapshotBox.innerHTML = "";
        snaps.slice(0, 6).forEach((snap) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "ccai-snapshot-item";
            btn.innerHTML = `
                <strong>${escapeHtml(snap.title || "Roadmap")}</strong>
                <span>${escapeHtml(snap.timestamp || "")}</span>
                <span>Score: ${escapeHtml(snap.score ?? 0)} | ${escapeHtml(snap.mode || "roadmap")}</span>
            `;
            btn.addEventListener("click", () => {
                window.renderResult(snap.data);
                qs("#resultWrap")?.scrollIntoView({ behavior: "smooth", block: "start" });
                toast("Snapshot loaded.");
            });
            state.snapshotBox.appendChild(btn);
        });
    }

    function applyResultSearch() {
        const resultWrap = qs("#resultWrap");
        if (!resultWrap) return;

        const query = (state.search || "").trim().toLowerCase();
        const cards = qsa(".card", resultWrap);

        cards.forEach((card) => {
            const txt = card.textContent.toLowerCase();
            card.style.display = !query || txt.includes(query) ? "" : "none";
        });

        if (state.overviewBox) {
            state.overviewBox.style.display = !query || state.overviewBox.textContent.toLowerCase().includes(query) ? "" : "none";
        }
    }

    function saveCurrentSnapshotIfNeeded(data) {
        if (!data) return;
        saveSnapshot(data);
        renderSnapshots();
        renderPinned();
        updateOverview(data);
    }

    function buildSamplePack(kind) {
        const packs = {
            ai: {
                career: "AI Engineer",
                level: "Beginner",
                hours: "3",
                interests: "AI, machine learning, Python, automation",
                location: "India",
                goals: "Internship or first job"
            },
            web: {
                career: "Frontend Developer",
                level: "Beginner",
                hours: "3",
                interests: "UI, JavaScript, React, product design",
                location: "India",
                goals: "Full stack job"
            },
            data: {
                career: "Data Analyst",
                level: "Beginner",
                hours: "2",
                interests: "SQL, dashboards, business insights",
                location: "India",
                goals: "Entry level role"
            },
            design: {
                career: "UI/UX Designer",
                level: "Beginner",
                hours: "2",
                interests: "Figma, UX, product design, prototyping",
                location: "India",
                goals: "Portfolio and internship"
            },
            mobile: {
                career: "Mobile App Developer",
                level: "Beginner",
                hours: "3",
                interests: "React Native, apps, UI, deployment",
                location: "India",
                goals: "App development job"
            },
            generic: {
                career: "Software Developer",
                level: "Beginner",
                hours: "2",
                interests: "Coding, projects, problem solving",
                location: "India",
                goals: "First job"
            }
        };

        const pack = packs[kind] || packs.ai;
        setFormValues(pack);
        saveDraft();
        toast(`${kind.toUpperCase()} sample loaded.`);
    }

    function ensureExitFocusButton() {
        if (qs("#ccaiExitFocus")) return;

        const btn = document.createElement("button");
        btn.id = "ccaiExitFocus";
        btn.type = "button";
        btn.textContent = "Exit focus mode";
        btn.addEventListener("click", () => {
            state.focusMode = false;
            document.body.classList.remove("ccai-focus-mode");
            localStorage.setItem(KEYS.prefs, JSON.stringify({
                focusMode: state.focusMode,
                compactMode: state.compactMode
            }));
            toast("Focus mode off.");
        });

        document.body.appendChild(btn);
    }

    function buildToolCard() {
        const sidebar = qs(".sidebar");
        if (!sidebar) return;

        const card = document.createElement("div");
        card.id = "ccaiToolCard";
        card.className = "side-card addon-panel";
        card.innerHTML = `
            <div class="side-title">Pro tools</div>

            <input id="ccaiSearch" class="ccai-section-search" type="text" placeholder="Search result sections" />

            <div id="ccaiDraftStatus" class="accent-hint">Draft status pending.</div>

            <div class="tool-grid ccai-tool-grid" style="margin-top:10px;">
                <button type="button" class="secondary-btn" id="ccaiCopySummary">Copy summary</button>
                <button type="button" class="secondary-btn" id="ccaiExportMd">Export Markdown</button>
                <button type="button" class="secondary-btn" id="ccaiPrint">Print</button>
                <button type="button" class="secondary-btn" id="ccaiPin">Pin result</button>
                <button type="button" class="secondary-btn" id="ccaiCompare">Compare last 2</button>
                <button type="button" class="secondary-btn" id="ccaiClearSnaps">Clear snapshots</button>
                <button type="button" class="secondary-btn" id="ccaiFocus">Focus mode</button>
                <button type="button" class="secondary-btn" id="ccaiCompact">Compact mode</button>
                <button type="button" class="secondary-btn" id="ccaiClearDraft">Clear draft</button>
                <button type="button" class="secondary-btn" id="ccaiRefreshPins">Refresh saved</button>
            </div>

            <div class="side-title" style="margin-top:14px;">Quick sample packs</div>
            <div class="ccai-mini-grid">
                <button type="button" class="secondary-btn" data-sample-pack="ai">AI</button>
                <button type="button" class="secondary-btn" data-sample-pack="web">Web</button>
                <button type="button" class="secondary-btn" data-sample-pack="data">Data</button>
                <button type="button" class="secondary-btn" data-sample-pack="design">Design</button>
                <button type="button" class="secondary-btn" data-sample-pack="mobile">Mobile</button>
                <button type="button" class="secondary-btn" data-sample-pack="generic">General</button>
            </div>

            <div class="side-title" style="margin-top:14px;">Pinned roadmap</div>
            <div id="ccaiPinnedBox"></div>

            <div class="side-title" style="margin-top:14px;">Saved snapshots</div>
            <div id="ccaiSnapshotBox" class="ccai-snapshot-list"></div>
        `;

        sidebar.appendChild(card);
        state.toolCard = card;
        state.searchInput = qs("#ccaiSearch", card);
        state.pinnedBox = qs("#ccaiPinnedBox", card);
        state.snapshotBox = qs("#ccaiSnapshotBox", card);

        state.searchInput?.addEventListener("input", () => {
            state.search = state.searchInput.value || "";
            applyResultSearch();
        });

        qs("#ccaiCopySummary", card)?.addEventListener("click", () => {
            const data = getCurrentResult();
            if (!data) {
                toast("No result yet.");
                return;
            }
            copyText(data.summary || data.title || "Career roadmap");
        });

        qs("#ccaiExportMd", card)?.addEventListener("click", exportMarkdown);
        qs("#ccaiPrint", card)?.addEventListener("click", printRoadmap);
        qs("#ccaiPin", card)?.addEventListener("click", pinCurrentResult);
        qs("#ccaiCompare", card)?.addEventListener("click", compareLatestSnapshots);
        qs("#ccaiClearSnaps", card)?.addEventListener("click", () => {
            localStorage.removeItem(KEYS.snapshots);
            renderSnapshots();
            toast("Snapshots cleared.");
        });
        qs("#ccaiFocus", card)?.addEventListener("click", () => {
            state.focusMode = !state.focusMode;
            document.body.classList.toggle("ccai-focus-mode", state.focusMode);
            localStorage.setItem(KEYS.prefs, JSON.stringify({
                focusMode: state.focusMode,
                compactMode: state.compactMode
            }));
            ensureExitFocusButton();
            toast(state.focusMode ? "Focus mode enabled. Click exit button to leave." : "Focus mode disabled.");
        });
        qs("#ccaiCompact", card)?.addEventListener("click", () => {
            state.compactMode = !state.compactMode;
            document.body.classList.toggle("ccai-compact-mode", state.compactMode);
            localStorage.setItem(KEYS.prefs, JSON.stringify({
                focusMode: state.focusMode,
                compactMode: state.compactMode
            }));
            toast(state.compactMode ? "Compact mode on." : "Compact mode off.");
        });
        qs("#ccaiClearDraft", card)?.addEventListener("click", () => {
            clearDraft();
            toast("Draft cleared for this mode.");
        });
        qs("#ccaiRefreshPins", card)?.addEventListener("click", () => {
            renderPinned();
            renderSnapshots();
            toast("Saved items refreshed.");
        });

        qsa("[data-sample-pack]", card).forEach((btn) => {
            btn.addEventListener("click", () => buildSamplePack(btn.dataset.samplePack));
        });
    }

    function bindAutosave() {
        ["career", "level", "hours", "interests", "location", "goals"].forEach((id) => {
            qs(`#${id}`)?.addEventListener("input", () => {
                saveDraft();
                applyResultSearch();
            });
        });

        qs("#sampleBtn")?.addEventListener("click", () => {
            setTimeout(saveDraft, 0);
        });

        qs("#clearBtn")?.addEventListener("click", () => {
            setTimeout(() => {
                clearDraft();
                applyResultSearch();
            }, 0);
        });

        qsa(".mode-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                setTimeout(() => {
                    restoreDraft(btn.dataset.mode || getMode());
                    updateDraftStatus();
                }, 0);
            });
        });
    }

    function bindCollapseCards() {
        document.addEventListener("click", (e) => {
            const head = e.target.closest?.(".card-head");
            if (!head) return;

            const card = head.closest(".card");
            if (!card) return;

            card.classList.toggle("ccai-collapsed");
        });
    }

    function bindKeyboardShortcuts() {
        document.addEventListener("keydown", (e) => {
            if (e.ctrlKey && e.key === "Enter") {
                e.preventDefault();
                qs("#generateBtn")?.click();
            }

            if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") {
                e.preventDefault();
                exportMarkdown();
            }

            if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "p") {
                e.preventDefault();
                printRoadmap();
            }

            if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "s") {
                e.preventDefault();
                pinCurrentResult();
            }

            if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "f") {
                e.preventDefault();
                state.focusMode = !state.focusMode;
                document.body.classList.toggle("ccai-focus-mode", state.focusMode);
                ensureExitFocusButton();
                toast(state.focusMode ? "Focus mode enabled." : "Focus mode disabled.");
            }

            if (e.key === "Escape") {
                if (state.focusMode) {
                    state.focusMode = false;
                    document.body.classList.remove("ccai-focus-mode");
                    toast("Focus mode off.");
                }
                if (state.searchInput) {
                    state.searchInput.value = "";
                    state.search = "";
                    applyResultSearch();
                }
            }
        });
    }

    function patchBaseFunctions() {
        if (typeof window.setMode === "function") {
            const baseSetMode = window.setMode;
            window.setMode = function patchedSetMode(mode) {
                baseSetMode(mode);
                restoreDraft(mode);
                updateDraftStatus();
            };
        }

        if (typeof window.renderResult === "function") {
            const baseRenderResult = window.renderResult;
            window.renderResult = function patchedRenderResult(data) {
                baseRenderResult(data);
                saveCurrentSnapshotIfNeeded(data);
                applyResultSearch();
            };
        }

        if (typeof window.reuseLastResult === "function") {
            const baseReuse = window.reuseLastResult;
            window.reuseLastResult = function patchedReuseLastResult() {
                baseReuse();
                setTimeout(() => {
                    const data = getCurrentResult();
                    if (data) saveCurrentSnapshotIfNeeded(data);
                }, 0);
            };
        }
    }

    function initPrefs() {
        const prefs = getJSON(KEYS.prefs, {});
        state.focusMode = !!prefs.focusMode;
        state.compactMode = !!prefs.compactMode;
        document.body.classList.toggle("ccai-focus-mode", state.focusMode);
        document.body.classList.toggle("ccai-compact-mode", state.compactMode);
    }

    function init() {
        injectStyles();
        initPrefs();
        patchBaseFunctions();
        buildToolCard();
        ensureExitFocusButton();
        bindAutosave();
        bindCollapseCards();
        bindKeyboardShortcuts();
        restoreDraft(getMode());
        updateDraftStatus();
        renderPinned();
        renderSnapshots();
        applyResultSearch();

        const existing = getCurrentResult();
        if (existing) saveCurrentSnapshotIfNeeded(existing);

        toast("CareerCompass Pro tools loaded.");
    }

    ready(init);
})();