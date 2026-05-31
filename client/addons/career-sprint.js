(() => {
    if (window.__ccai_career_sprint_loaded) return;
    window.__ccai_career_sprint_loaded = true;

    const css = `
        :root{
            --ccai-sprint-accent:#4f8cff;
            --ccai-sprint-accent-2:#7aa7ff;
            --ccai-sprint-soft:rgba(79,140,255,.10);
            --ccai-sprint-border:rgba(79,140,255,.20);
        }

        .ccai-sprint-panel{
            margin-top:16px;
            padding:18px;
            border-radius:22px;
            border:1px solid var(--ccai-sprint-border);
            background:
                radial-gradient(circle at top left, rgba(79,140,255,.10), transparent 28%),
                linear-gradient(180deg, rgba(79,140,255,.04), transparent 42%),
                var(--panel);
            position:relative;
            overflow:hidden;
            animation:ccaiSprintFade .35s ease both;
        }

        .ccai-sprint-panel::before{
            content:"";
            position:absolute;
            inset:-1px;
            border-radius:22px;
            pointer-events:none;
            background:linear-gradient(120deg, transparent 0%, rgba(79,140,255,.08) 42%, transparent 100%);
            opacity:.28;
        }

        .ccai-sprint-head{
            display:flex;
            align-items:flex-start;
            justify-content:space-between;
            gap:14px;
            flex-wrap:wrap;
            margin-bottom:14px;
        }

        .ccai-sprint-title{
            display:grid;
            gap:6px;
        }

        .ccai-sprint-title strong{
            color:var(--text);
            font-size:16px;
            letter-spacing:-0.02em;
        }

        .ccai-sprint-title span{
            color:var(--muted);
            font-size:13px;
            line-height:1.55;
        }

        .ccai-sprint-chip{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:var(--ccai-sprint-soft);
            border:1px solid var(--ccai-sprint-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            white-space:nowrap;
        }

        .ccai-sprint-chip .dot{
            width:8px;
            height:8px;
            border-radius:50%;
            background:var(--ccai-sprint-accent);
            box-shadow:0 0 0 0 rgba(79,140,255,.34);
            animation:ccaiSprintPulse 2.2s ease-in-out infinite;
        }

        .ccai-sprint-grid{
            display:grid;
            grid-template-columns:1fr 280px;
            gap:16px;
            align-items:stretch;
        }

        .ccai-sprint-canvas{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
            display:grid;
            gap:14px;
        }

        .ccai-sprint-cars{
            display:flex;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-sprint-car{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:rgba(255,255,255,.03);
            border:1px solid var(--border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            cursor:pointer;
            user-select:none;
            transition:transform .15s ease, border-color .15s ease, background .15s ease;
        }

        .ccai-sprint-car:hover{
            transform:translateY(-1px);
            border-color:rgba(79,140,255,.28);
        }

        .ccai-sprint-car.active{
            background:var(--ccai-sprint-soft);
            border-color:var(--ccai-sprint-border);
        }

        .ccai-sprint-car .icon{
            color:var(--ccai-sprint-accent-2);
        }

        .ccai-sprint-track-wrap{
            padding:12px;
            border-radius:18px;
            background:var(--panel);
            border:1px solid var(--border);
        }

        .ccai-sprint-track-top{
            display:flex;
            justify-content:space-between;
            gap:10px;
            flex-wrap:wrap;
            margin-bottom:10px;
        }

        .ccai-sprint-track-top strong{
            color:var(--text);
            font-size:14px;
        }

        .ccai-sprint-track-top span{
            color:var(--muted);
            font-size:12px;
        }

        .ccai-sprint-track{
            position:relative;
            height:84px;
            border-radius:18px;
            background:
                linear-gradient(180deg, rgba(255,255,255,.03), transparent 40%),
                rgba(255,255,255,.01);
            border:1px solid var(--border);
            overflow:hidden;
        }

        .ccai-sprint-line{
            position:absolute;
            left:16px;
            right:16px;
            top:50%;
            height:2px;
            transform:translateY(-50%);
            background:linear-gradient(90deg, rgba(79,140,255,.22), rgba(255,255,255,.08), rgba(79,140,255,.22));
        }

        .ccai-sprint-stop{
            position:absolute;
            top:50%;
            width:18px;
            height:18px;
            margin-top:-9px;
            border-radius:50%;
            border:2px solid rgba(255,255,255,.16);
            background:var(--panel2);
            transform:translateX(-50%);
            z-index:1;
        }

        .ccai-sprint-stop.active{
            border-color:rgba(79,140,255,.54);
            background:var(--ccai-sprint-accent);
            box-shadow:0 0 0 0 rgba(79,140,255,.34);
            animation:ccaiSprintBeat 1.8s ease-in-out infinite;
        }

        .ccai-sprint-actor{
            position:absolute;
            top:50%;
            width:28px;
            height:28px;
            margin-top:-14px;
            margin-left:-14px;
            border-radius:50%;
            background:linear-gradient(135deg, var(--ccai-sprint-accent), var(--ccai-sprint-accent-2));
            box-shadow:0 10px 24px rgba(79,140,255,.22);
            display:grid;
            place-items:center;
            color:#fff;
            font-size:14px;
            font-weight:900;
            transform:translateX(0%);
            transition:transform .65s cubic-bezier(.2,.8,.2,1);
            z-index:2;
        }

        .ccai-sprint-actor::after{
            content:"";
            position:absolute;
            inset:-8px;
            border-radius:50%;
            border:1px solid rgba(79,140,255,.16);
            animation:ccaiSprintRing 2.8s ease-in-out infinite;
        }

        .ccai-sprint-labels{
            display:flex;
            justify-content:space-between;
            gap:10px;
            margin-top:10px;
            color:var(--muted);
            font-size:11px;
            font-weight:700;
        }

        .ccai-sprint-side{
            display:grid;
            gap:12px;
        }

        .ccai-sprint-card{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
        }

        .ccai-sprint-card strong{
            display:block;
            color:var(--text);
            font-size:14px;
            margin-bottom:6px;
        }

        .ccai-sprint-card p{
            margin:0;
            color:var(--muted);
            font-size:13px;
            line-height:1.55;
        }

        .ccai-sprint-meter{
            display:grid;
            gap:8px;
        }

        .ccai-sprint-meter-top{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-sprint-meter-top span{
            color:var(--muted);
            font-size:12px;
            font-weight:700;
        }

        .ccai-sprint-meter-top strong{
            color:var(--text);
            font-size:14px;
        }

        .ccai-sprint-bar{
            height:10px;
            border-radius:999px;
            overflow:hidden;
            background:rgba(255,255,255,.04);
            border:1px solid var(--border);
        }

        .ccai-sprint-bar-fill{
            width:var(--w, 0%);
            height:100%;
            border-radius:inherit;
            background:linear-gradient(90deg, var(--ccai-sprint-accent), var(--ccai-sprint-accent-2));
            transition:width .55s ease;
            position:relative;
        }

        .ccai-sprint-bar-fill::after{
            content:"";
            position:absolute;
            inset:0;
            background:linear-gradient(90deg, transparent, rgba(255,255,255,.24), transparent);
            transform:translateX(-100%);
            animation:ccaiSprintShine 3.4s ease-in-out infinite;
        }

        .ccai-sprint-actions{
            display:flex;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-sprint-btn{
            padding:10px 14px;
            border-radius:14px;
            border:1px solid var(--border);
            background:var(--panel);
            color:var(--text);
            font-size:13px;
            font-weight:800;
            cursor:pointer;
            transition:transform .15s ease, border-color .15s ease, background .15s ease;
        }

        .ccai-sprint-btn:hover{
            transform:translateY(-1px);
            border-color:rgba(79,140,255,.28);
        }

        .ccai-sprint-btn.primary{
            background:linear-gradient(135deg, var(--ccai-sprint-accent), var(--ccai-sprint-accent-2));
            color:#fff;
            border-color:transparent;
        }

        .ccai-sprint-footer{
            color:var(--muted);
            font-size:12px;
            line-height:1.5;
        }

        .ccai-sprint-footer strong{
            color:var(--text);
        }

        @keyframes ccaiSprintPulse{
            0%,100%{ box-shadow:0 0 0 0 rgba(79,140,255,.34); }
            50%{ box-shadow:0 0 0 8px rgba(79,140,255,0); }
        }

        @keyframes ccaiSprintBeat{
            0%,100%{ transform:translateX(-50%) scale(1); }
            50%{ transform:translateX(-50%) scale(1.08); }
        }

        @keyframes ccaiSprintRing{
            0%,100%{ opacity:.2; transform:scale(.96); }
            50%{ opacity:.45; transform:scale(1.04); }
        }

        @keyframes ccaiSprintShine{
            0%{ transform:translateX(-100%); }
            55%{ transform:translateX(100%); }
            100%{ transform:translateX(100%); }
        }

        @keyframes ccaiSprintFade{
            from{ opacity:0; transform:translateY(8px); }
            to{ opacity:1; transform:translateY(0); }
        }

        @media (max-width: 980px){
            .ccai-sprint-grid{
                grid-template-columns:1fr;
            }
        }

        @media (prefers-reduced-motion: reduce){
            .ccai-sprint-chip .dot,
            .ccai-sprint-stop.active,
            .ccai-sprint-actor::after,
            .ccai-sprint-bar-fill::after{
                animation:none !important;
            }

            .ccai-sprint-actor,
            .ccai-sprint-bar-fill{
                transition:none !important;
            }
        }
    `;

    const tracks = [
        {
            key: "medical",
            icon: "✚",
            label: "Medical",
            hint: "Science, discipline, and patient care.",
            steps: ["Pick the path", "Strengthen basics", "Prepare for exams", "Get clinical exposure", "Specialize"]
        },
        {
            key: "engineering",
            icon: "⌁",
            label: "Engineering",
            hint: "Core concepts, projects, and problem solving.",
            steps: ["Choose branch", "Build fundamentals", "Use tools", "Make projects", "Prepare placement"]
        },
        {
            key: "business",
            icon: "◫",
            label: "Business",
            hint: "Strategy, execution, and market understanding.",
            steps: ["Find demand", "Study customers", "Ship work", "Track metrics", "Grow"]
        },
        {
            key: "law",
            icon: "⚖",
            label: "Law",
            hint: "Reading, reasoning, and structured communication.",
            steps: ["Enter route", "Read cases", "Practice writing", "Build arguments", "Become ready"]
        },
        {
            key: "general",
            icon: "◆",
            label: "General",
            hint: "A clean fallback for any career input.",
            steps: ["Choose path", "Build skills", "Create proof", "Refine profile", "Apply"]
        }
    ];

    function injectStyles() {
        if (document.getElementById("ccai-sprint-style")) return;
        const style = document.createElement("style");
        style.id = "ccai-sprint-style";
        style.textContent = css;
        document.head.appendChild(style);
    }

    function getCareerText() {
        return String(document.getElementById("careerInput")?.value || "").trim();
    }

    function detectTrack(text) {
        const t = text.toLowerCase();
        if (/(doctor|medical|surgeon|dentist|nurse|pharmacist|physiotherapist|radiologist|pediatrician|cardiologist|neurologist|psychiatrist)/i.test(t)) return "medical";
        if (/(ece|eee|mechanical|civil|chemical|aerospace|automobile|engineer|engineering|industrial|production|instrumentation|mechatronics)/i.test(t)) return "engineering";
        if (/(business|entrepreneur|startup|founder|sales|marketing|manager|operations)/i.test(t)) return "business";
        if (/(law|lawyer|judge|advocate|legal|public prosecutor)/i.test(t)) return "law";
        return "general";
    }

    function currentTrack() {
        const text = `${getCareerText()} ${(localStorage.getItem("cc_last_result_v2") || "")}`.trim();
        return tracks.find((x) => x.key === detectTrack(text)) || tracks[4];
    }

    function insertPanel() {
        const hero = document.querySelector(".hero");
        const form = document.querySelector(".form-card");
        if (!hero || !form || document.querySelector(".ccai-sprint-panel")) return;

        const track = currentTrack();

        const panel = document.createElement("section");
        panel.className = "ccai-sprint-panel";
        panel.innerHTML = `
            <div class="ccai-sprint-head">
                <div class="ccai-sprint-title">
                    <strong>Career Sprint</strong>
                    <span>Small motion layer. It feels like a game, but stays calm and professional.</span>
                </div>
                <div class="ccai-sprint-chip"><span class="dot"></span><span data-sprint-track>${track.label} route</span></div>
            </div>

            <div class="ccai-sprint-grid">
                <div class="ccai-sprint-canvas">
                    <div class="ccai-sprint-cars" data-sprint-cars></div>

                    <div class="ccai-sprint-track-wrap">
                        <div class="ccai-sprint-track-top">
                            <strong data-sprint-step-title>Step 1</strong>
                            <span data-sprint-step-note>${track.hint}</span>
                        </div>

                        <div class="ccai-sprint-track">
                            <div class="ccai-sprint-line"></div>
                            <div class="ccai-sprint-actor" data-sprint-actor>▶</div>
                            <div class="ccai-sprint-stops" data-sprint-stops></div>
                        </div>

                        <div class="ccai-sprint-labels">
                            <span>Start</span>
                            <span>Middle</span>
                            <span>Finish</span>
                        </div>
                    </div>

                    <div class="ccai-sprint-actions">
                        <button class="ccai-sprint-btn primary" data-sprint-start>Run sprint</button>
                        <button class="ccai-sprint-btn" data-sprint-reset>Reset</button>
                    </div>

                    <div class="ccai-sprint-footer">
                        <strong>Goal:</strong> keep the app from feeling like a wall of text.
                        <br />
                        This is subtle motion, not flashy game noise.
                    </div>
                </div>

                <div class="ccai-sprint-side">
                    <div class="ccai-sprint-card">
                        <strong data-sprint-title>${track.label} path</strong>
                        <p data-sprint-hint>${track.hint}</p>
                    </div>

                    <div class="ccai-sprint-card ccai-sprint-meter">
                        <div class="ccai-sprint-meter-top">
                            <strong>Journey progress</strong>
                            <span data-sprint-progress>0%</span>
                        </div>
                        <div class="ccai-sprint-bar">
                            <div class="ccai-sprint-bar-fill" data-sprint-fill style="--w:0%"></div>
                        </div>
                    </div>

                    <div class="ccai-sprint-card">
                        <strong>Next move</strong>
                        <p data-sprint-next>Start the sprint to animate the career path.</p>
                    </div>
                </div>
            </div>
        `;

        form.insertAdjacentElement("beforebegin", panel);
        buildCars(panel);
        buildStops(panel, track);
    }

    function buildCars(panel) {
        const wrap = panel.querySelector("[data-sprint-cars]");
        if (!wrap) return;

        wrap.innerHTML = tracks.map((track) => `
            <div class="ccai-sprint-car" data-track-key="${track.key}">
                <span class="icon">${track.icon}</span>
                <span>${track.label}</span>
            </div>
        `).join("");
    }

    function buildStops(panel, track) {
        const stopsWrap = panel.querySelector("[data-sprint-stops]");
        if (!stopsWrap) return;

        const count = track.steps.length;
        const leftPad = 6;
        const rightPad = 6;
        const usable = 100 - leftPad - rightPad;

        stopsWrap.innerHTML = track.steps.map((_, idx) => {
            const left = leftPad + (usable * (idx / Math.max(1, count - 1)));
            return `<div class="ccai-sprint-stop" data-stop-index="${idx}" style="left:${left}%"></div>`;
        }).join("");
    }

    let sprintTimer = null;
    let activeIndex = 0;

    function syncUI(panel, trackKey, index = 0, running = false) {
        const track = tracks.find((x) => x.key === trackKey) || tracks[4];
        const title = panel.querySelector("[data-sprint-title]");
        const hint = panel.querySelector("[data-sprint-hint]");
        const next = panel.querySelector("[data-sprint-next]");
        const trackLabel = panel.querySelector("[data-sprint-track]");
        const stepTitle = panel.querySelector("[data-sprint-step-title]");
        const stepNote = panel.querySelector("[data-sprint-step-note]");
        const progress = panel.querySelector("[data-sprint-progress]");
        const fill = panel.querySelector("[data-sprint-fill]");
        const actor = panel.querySelector("[data-sprint-actor]");
        const stops = Array.from(panel.querySelectorAll(".ccai-sprint-stop"));
        const cars = Array.from(panel.querySelectorAll(".ccai-sprint-car"));

        if (title) title.textContent = `${track.label} path`;
        if (hint) hint.textContent = track.hint;
        if (trackLabel) trackLabel.textContent = `${track.label} route`;
        if (stepTitle) stepTitle.textContent = track.steps[index] ? `Step ${index + 1}` : "Ready";
        if (stepNote) stepNote.textContent = track.hint;

        cars.forEach((el) => {
            el.classList.toggle("active", el.dataset.trackKey === trackKey);
        });

        stops.forEach((el, idx) => {
            el.classList.toggle("active", idx === index);
        });

        const pct = Math.round((index / Math.max(1, track.steps.length - 1)) * 100);
        if (progress) progress.textContent = `${pct}%`;
        if (fill) fill.style.setProperty("--w", `${pct}%`);
        if (actor) {
            const leftPad = 6;
            const rightPad = 6;
            const usable = 100 - leftPad - rightPad;
            const left = leftPad + (usable * (index / Math.max(1, track.steps.length - 1)));
            actor.style.transform = `translateX(${left}%)`;
        }

        if (next) {
            next.textContent = running
                ? `Now moving through ${track.steps[index] || "the route"}.`
                : `Ready to run the ${track.label.toLowerCase()} sprint.`;
        }
    }

    function startSprint(panel) {
        const trackKey = detectTrack(getCareerText());
        const track = tracks.find((x) => x.key === trackKey) || tracks[4];

        if (sprintTimer) clearInterval(sprintTimer);

        activeIndex = 0;
        syncUI(panel, track.key, activeIndex, true);

        sprintTimer = setInterval(() => {
            activeIndex += 1;

            if (activeIndex >= track.steps.length) {
                clearInterval(sprintTimer);
                sprintTimer = null;
                activeIndex = track.steps.length - 1;
                syncUI(panel, track.key, activeIndex, false);
                const next = panel.querySelector("[data-sprint-next]");
                if (next) next.textContent = `Sprint complete. Use the roadmap below to continue the path.`;
                return;
            }

            syncUI(panel, track.key, activeIndex, true);
        }, 850);
    }

    function resetSprint(panel) {
        if (sprintTimer) clearInterval(sprintTimer);
        sprintTimer = null;
        activeIndex = 0;
        const trackKey = detectTrack(getCareerText());
        syncUI(panel, trackKey, 0, false);
    }

    function wireEvents(panel) {
        panel.querySelector("[data-sprint-start]")?.addEventListener("click", () => startSprint(panel));
        panel.querySelector("[data-sprint-reset]")?.addEventListener("click", () => resetSprint(panel));

        panel.querySelectorAll("[data-track-key]").forEach((el) => {
            el.addEventListener("click", () => {
                const key = el.dataset.trackKey;
                const track = tracks.find((x) => x.key === key) || tracks[4];
                activeIndex = 0;
                if (sprintTimer) clearInterval(sprintTimer);
                sprintTimer = null;
                syncUI(panel, key, 0, false);
                buildStops(panel, track);
                const actor = panel.querySelector("[data-sprint-actor]");
                if (actor) actor.style.transform = "translateX(0%)";
            });
        });
    }

    function refresh() {
        const panel = document.querySelector(".ccai-sprint-panel");
        if (!panel) return;

        const key = detectTrack(getCareerText());
        const track = tracks.find((x) => x.key === key) || tracks[4];

        const stopWrap = panel.querySelector("[data-sprint-stops]");
        if (stopWrap && stopWrap.children.length !== track.steps.length) {
            buildStops(panel, track);
        }

        syncUI(panel, key, activeIndex, Boolean(sprintTimer));
    }

    function boot() {
        injectStyles();
        insertPanel();

        const panel = document.querySelector(".ccai-sprint-panel");
        if (panel) wireEvents(panel);

        refresh();

        setInterval(refresh, 1500);
        window.addEventListener("focus", refresh);
        document.addEventListener("input", (e) => {
            if (e.target && e.target.id === "careerInput") refresh();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();