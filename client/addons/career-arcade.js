(() => {
    if (window.__ccai_career_arcade_loaded) return;
    window.__ccai_career_arcade_loaded = true;

    const css = `
        :root{
            --ccai-arcade-accent:#4f8cff;
            --ccai-arcade-accent-2:#7aa7ff;
            --ccai-arcade-soft:rgba(79,140,255,.10);
            --ccai-arcade-border:rgba(79,140,255,.22);
        }

        .ccai-arcade-panel{
            margin-top:16px;
            padding:18px;
            border-radius:22px;
            border:1px solid var(--ccai-arcade-border);
            background:
                radial-gradient(circle at top left, rgba(79,140,255,.10), transparent 28%),
                linear-gradient(180deg, rgba(79,140,255,.04), transparent 42%),
                var(--panel);
            position:relative;
            overflow:hidden;
            animation:ccaiArcadeFade .35s ease both;
        }

        .ccai-arcade-panel::before{
            content:"";
            position:absolute;
            inset:-1px;
            border-radius:22px;
            pointer-events:none;
            background:linear-gradient(120deg, transparent 0%, rgba(79,140,255,.08) 42%, transparent 100%);
            opacity:.28;
        }

        .ccai-arcade-head{
            display:flex;
            align-items:flex-start;
            justify-content:space-between;
            gap:14px;
            flex-wrap:wrap;
            margin-bottom:14px;
        }

        .ccai-arcade-title{
            display:grid;
            gap:6px;
        }

        .ccai-arcade-title strong{
            color:var(--text);
            font-size:16px;
            letter-spacing:-0.02em;
        }

        .ccai-arcade-title span{
            color:var(--muted);
            font-size:13px;
            line-height:1.55;
        }

        .ccai-arcade-chip{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:var(--ccai-arcade-soft);
            border:1px solid var(--ccai-arcade-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            white-space:nowrap;
        }

        .ccai-arcade-chip .dot{
            width:8px;
            height:8px;
            border-radius:50%;
            background:var(--ccai-arcade-accent);
            box-shadow:0 0 0 0 rgba(79,140,255,.34);
            animation:ccaiArcadePulse 2.2s ease-in-out infinite;
        }

        .ccai-arcade-grid{
            display:grid;
            grid-template-columns:1fr 280px;
            gap:16px;
            align-items:stretch;
        }

        .ccai-arcade-main{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
            display:grid;
            gap:14px;
        }

        .ccai-arcade-routes{
            display:flex;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-arcade-route{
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

        .ccai-arcade-route:hover{
            transform:translateY(-1px);
            border-color:rgba(79,140,255,.28);
        }

        .ccai-arcade-route.active{
            background:var(--ccai-arcade-soft);
            border-color:var(--ccai-arcade-border);
        }

        .ccai-arcade-route .icon{
            color:var(--ccai-arcade-accent-2);
        }

        .ccai-arcade-track-wrap{
            padding:12px;
            border-radius:18px;
            background:var(--panel);
            border:1px solid var(--border);
        }

        .ccai-arcade-track-top{
            display:flex;
            justify-content:space-between;
            gap:10px;
            flex-wrap:wrap;
            margin-bottom:10px;
        }

        .ccai-arcade-track-top strong{
            color:var(--text);
            font-size:14px;
        }

        .ccai-arcade-track-top span{
            color:var(--muted);
            font-size:12px;
        }

        .ccai-arcade-track{
            position:relative;
            height:84px;
            border-radius:18px;
            background:
                linear-gradient(180deg, rgba(255,255,255,.03), transparent 40%),
                rgba(255,255,255,.01);
            border:1px solid var(--border);
            overflow:hidden;
        }

        .ccai-arcade-line{
            position:absolute;
            left:16px;
            right:16px;
            top:50%;
            height:2px;
            transform:translateY(-50%);
            background:linear-gradient(90deg, rgba(79,140,255,.22), rgba(255,255,255,.08), rgba(79,140,255,.22));
        }

        .ccai-arcade-stop{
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

        .ccai-arcade-stop.active{
            border-color:rgba(79,140,255,.54);
            background:var(--ccai-arcade-accent);
            box-shadow:0 0 0 0 rgba(79,140,255,.34);
            animation:ccaiArcadeBeat 1.8s ease-in-out infinite;
        }

        .ccai-arcade-token{
            position:absolute;
            top:50%;
            width:28px;
            height:28px;
            margin-top:-14px;
            margin-left:-14px;
            border-radius:50%;
            background:linear-gradient(135deg, var(--ccai-arcade-accent), var(--ccai-arcade-accent-2));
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

        .ccai-arcade-token::after{
            content:"";
            position:absolute;
            inset:-8px;
            border-radius:50%;
            border:1px solid rgba(79,140,255,.16);
            animation:ccaiArcadeRing 2.8s ease-in-out infinite;
        }

        .ccai-arcade-labels{
            display:flex;
            justify-content:space-between;
            gap:10px;
            margin-top:10px;
            color:var(--muted);
            font-size:11px;
            font-weight:700;
        }

        .ccai-arcade-side{
            display:grid;
            gap:12px;
        }

        .ccai-arcade-card{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
        }

        .ccai-arcade-card strong{
            display:block;
            color:var(--text);
            font-size:14px;
            margin-bottom:6px;
        }

        .ccai-arcade-card p{
            margin:0;
            color:var(--muted);
            font-size:13px;
            line-height:1.55;
        }

        .ccai-arcade-meter{
            display:grid;
            gap:8px;
        }

        .ccai-arcade-meter-top{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-arcade-meter-top span{
            color:var(--muted);
            font-size:12px;
            font-weight:700;
        }

        .ccai-arcade-meter-top strong{
            color:var(--text);
            font-size:14px;
        }

        .ccai-arcade-bar{
            height:10px;
            border-radius:999px;
            overflow:hidden;
            background:rgba(255,255,255,.04);
            border:1px solid var(--border);
        }

        .ccai-arcade-bar-fill{
            width:var(--w, 0%);
            height:100%;
            border-radius:inherit;
            background:linear-gradient(90deg, var(--ccai-arcade-accent), var(--ccai-arcade-accent-2));
            transition:width .55s ease;
            position:relative;
        }

        .ccai-arcade-bar-fill::after{
            content:"";
            position:absolute;
            inset:0;
            background:linear-gradient(90deg, transparent, rgba(255,255,255,.24), transparent);
            transform:translateX(-100%);
            animation:ccaiArcadeShine 3.4s ease-in-out infinite;
        }

        .ccai-arcade-actions{
            display:flex;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-arcade-btn{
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

        .ccai-arcade-btn:hover{
            transform:translateY(-1px);
            border-color:rgba(79,140,255,.28);
        }

        .ccai-arcade-btn.primary{
            background:linear-gradient(135deg, var(--ccai-arcade-accent), var(--ccai-arcade-accent-2));
            color:#fff;
            border-color:transparent;
        }

        .ccai-arcade-footer{
            color:var(--muted);
            font-size:12px;
            line-height:1.5;
        }

        .ccai-arcade-footer strong{
            color:var(--text);
        }

        .ccai-hero-orb{
            margin-top:14px;
            padding:14px;
            border-radius:18px;
            background:
                radial-gradient(circle at top left, rgba(79,140,255,.12), transparent 38%),
                var(--panel2);
            border:1px solid var(--border);
            display:flex;
            align-items:center;
            gap:12px;
            animation:ccaiArcadeFloat 4.6s ease-in-out infinite;
        }

        .ccai-hero-orb-badge{
            width:54px;
            height:54px;
            border-radius:18px;
            display:grid;
            place-items:center;
            background:linear-gradient(135deg, var(--ccai-arcade-accent), var(--ccai-arcade-accent-2));
            color:#fff;
            font-size:24px;
            font-weight:900;
            box-shadow:0 12px 26px rgba(79,140,255,.20);
            flex:0 0 auto;
        }

        .ccai-hero-orb-copy{
            min-width:0;
        }

        .ccai-hero-orb-copy strong{
            display:block;
            color:var(--text);
            font-size:14px;
            margin-bottom:4px;
        }

        .ccai-hero-orb-copy span{
            color:var(--muted);
            font-size:13px;
            line-height:1.45;
        }

        .ccai-result-badges{
            display:flex;
            flex-wrap:wrap;
            gap:8px;
            margin-top:12px;
        }

        .ccai-result-badge{
            display:inline-flex;
            align-items:center;
            gap:7px;
            padding:7px 11px;
            border-radius:999px;
            background:rgba(255,255,255,.03);
            border:1px solid var(--border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
        }

        .ccai-result-badge .mini{
            color:var(--ccai-arcade-accent-2);
        }

        .ccai-confetti{
            position:fixed;
            inset:0;
            pointer-events:none;
            overflow:hidden;
            z-index:9999;
        }

        .ccai-confetti span{
            position:absolute;
            top:-12px;
            width:10px;
            height:14px;
            border-radius:3px;
            opacity:.95;
            animation:ccaiConfettiFall 1.7s ease-in forwards;
        }

        @keyframes ccaiArcadePulse{
            0%,100%{ box-shadow:0 0 0 0 rgba(79,140,255,.34); }
            50%{ box-shadow:0 0 0 8px rgba(79,140,255,0); }
        }

        @keyframes ccaiArcadeBeat{
            0%,100%{ transform:translateX(-50%) scale(1); }
            50%{ transform:translateX(-50%) scale(1.08); }
        }

        @keyframes ccaiArcadeRing{
            0%,100%{ opacity:.2; transform:scale(.96); }
            50%{ opacity:.45; transform:scale(1.04); }
        }

        @keyframes ccaiArcadeShine{
            0%{ transform:translateX(-100%); }
            55%{ transform:translateX(100%); }
            100%{ transform:translateX(100%); }
        }

        @keyframes ccaiArcadeFade{
            from{ opacity:0; transform:translateY(8px); }
            to{ opacity:1; transform:translateY(0); }
        }

        @keyframes ccaiArcadeFloat{
            0%,100%{ transform:translateY(0); }
            50%{ transform:translateY(-3px); }
        }

        @keyframes ccaiConfettiFall{
            0%{
                transform:translate3d(0,0,0) rotate(0deg);
                opacity:1;
            }
            100%{
                transform:translate3d(var(--dx), 120vh, 0) rotate(720deg);
                opacity:0;
            }
        }

        @media (max-width: 980px){
            .ccai-arcade-grid{
                grid-template-columns:1fr;
            }
        }

        @media (prefers-reduced-motion: reduce){
            .ccai-arcade-chip .dot,
            .ccai-arcade-stop.active,
            .ccai-arcade-token::after,
            .ccai-arcade-bar-fill::after,
            .ccai-hero-orb{
                animation:none !important;
            }

            .ccai-arcade-token,
            .ccai-arcade-bar-fill{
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
            steps: ["Pick the path", "Strengthen basics", "Prepare for exams", "Get exposure", "Specialize"]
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
        if (document.getElementById("ccai-arcade-style")) return;
        const style = document.createElement("style");
        style.id = "ccai-arcade-style";
        style.textContent = css;
        document.head.appendChild(style);
    }

    function careerText() {
        return String(document.getElementById("career")?.value || "").trim();
    }

    function currentResult() {
        try {
            return typeof window.getCurrentResult === "function" ? window.getCurrentResult() : null;
        } catch {
            return null;
        }
    }

    function detectTrack(text) {
        const t = text.toLowerCase();
        if (/(doctor|medical|surgeon|dentist|nurse|pharmacist|physiotherapist|radiologist|pediatrician|cardiologist|neurologist|psychiatrist)/i.test(t)) return "medical";
        if (/(ece|eee|mechanical|civil|chemical|aerospace|automobile|engineer|engineering|industrial|production|instrumentation|mechatronics)/i.test(t)) return "engineering";
        if (/(business|entrepreneur|startup|founder|sales|marketing|manager|operations)/i.test(t)) return "business";
        if (/(law|lawyer|judge|advocate|legal|public prosecutor)/i.test(t)) return "law";
        return "general";
    }

    function trackForCareer() {
        const text = `${careerText()} ${(currentResult()?.title || "")}`.trim();
        return tracks.find((x) => x.key === detectTrack(text)) || tracks[4];
    }

    function insertPanel() {
        const hero = document.querySelector(".hero");
        const form = document.querySelector(".form-panel");
        if (!hero || !form || document.querySelector(".ccai-arcade-panel")) return;

        const track = trackForCareer();

        const panel = document.createElement("section");
        panel.className = "ccai-arcade-panel";
        panel.innerHTML = `
            <div class="ccai-arcade-head">
                <div class="ccai-arcade-title">
                    <strong>Career Sprint</strong>
                    <span>A small motion strip so the app feels active, not boring.</span>
                </div>
                <div class="ccai-arcade-chip"><span class="dot"></span><span data-arcade-track>${track.label} route</span></div>
            </div>

            <div class="ccai-arcade-grid">
                <div class="ccai-arcade-main">
                    <div class="ccai-arcade-routes" data-arcade-routes></div>

                    <div class="ccai-arcade-track-wrap">
                        <div class="ccai-arcade-track-top">
                            <strong data-arcade-step-title>Step 1</strong>
                            <span data-arcade-step-note>${track.hint}</span>
                        </div>

                        <div class="ccai-arcade-track">
                            <div class="ccai-arcade-line"></div>
                            <div class="ccai-arcade-token" data-arcade-token>▶</div>
                            <div class="ccai-arcade-stops" data-arcade-stops></div>
                        </div>

                        <div class="ccai-arcade-labels">
                            <span>Start</span>
                            <span>Middle</span>
                            <span>Finish</span>
                        </div>
                    </div>

                    <div class="ccai-arcade-actions">
                        <button class="ccai-arcade-btn primary" data-arcade-start>Run sprint</button>
                        <button class="ccai-arcade-btn" data-arcade-reset>Reset</button>
                    </div>

                    <div class="ccai-arcade-footer">
                        <strong>Goal:</strong> reduce text walls and add a small interactive layer.
                        <br />
                        This stays subtle and professional.
                    </div>
                </div>

                <div class="ccai-arcade-side">
                    <div class="ccai-arcade-card">
                        <strong data-arcade-title>${track.label} path</strong>
                        <p data-arcade-hint>${track.hint}</p>
                    </div>

                    <div class="ccai-arcade-card ccai-arcade-meter">
                        <div class="ccai-arcade-meter-top">
                            <strong>Journey progress</strong>
                            <span data-arcade-progress>0%</span>
                        </div>
                        <div class="ccai-arcade-bar">
                            <div class="ccai-arcade-bar-fill" data-arcade-fill style="--w:0%"></div>
                        </div>
                    </div>

                    <div class="ccai-arcade-card">
                        <strong>Next move</strong>
                        <p data-arcade-next>Start the sprint to animate the career path.</p>
                    </div>
                </div>
            </div>
        `;

        form.insertAdjacentElement("beforebegin", panel);
        buildRoutes(panel);
        buildStops(panel, track);
    }

    function buildRoutes(panel) {
        const wrap = panel.querySelector("[data-arcade-routes]");
        if (!wrap) return;

        wrap.innerHTML = tracks.map((track) => `
            <div class="ccai-arcade-route" data-track-key="${track.key}">
                <span class="icon">${track.icon}</span>
                <span>${track.label}</span>
            </div>
        `).join("");
    }

    function buildStops(panel, track) {
        const stopsWrap = panel.querySelector("[data-arcade-stops]");
        if (!stopsWrap) return;

        const count = track.steps.length;
        const leftPad = 6;
        const rightPad = 6;
        const usable = 100 - leftPad - rightPad;

        stopsWrap.innerHTML = track.steps.map((_, idx) => {
            const left = leftPad + (usable * (idx / Math.max(1, count - 1)));
            return `<div class="ccai-arcade-stop" data-stop-index="${idx}" style="left:${left}%"></div>`;
        }).join("");
    }

    let sprintTimer = null;
    let activeIndex = 0;
    let lastResultJson = null;

    function syncUI(panel, key, index = 0, running = false) {
        const track = tracks.find((x) => x.key === key) || tracks[4];
        const title = panel.querySelector("[data-arcade-title]");
        const hint = panel.querySelector("[data-arcade-hint]");
        const next = panel.querySelector("[data-arcade-next]");
        const trackLabel = panel.querySelector("[data-arcade-track]");
        const stepTitle = panel.querySelector("[data-arcade-step-title]");
        const stepNote = panel.querySelector("[data-arcade-step-note]");
        const progress = panel.querySelector("[data-arcade-progress]");
        const fill = panel.querySelector("[data-arcade-fill]");
        const token = panel.querySelector("[data-arcade-token]");
        const stops = Array.from(panel.querySelectorAll(".ccai-arcade-stop"));
        const routes = Array.from(panel.querySelectorAll(".ccai-arcade-route"));

        if (title) title.textContent = `${track.label} path`;
        if (hint) hint.textContent = track.hint;
        if (trackLabel) trackLabel.textContent = `${track.label} route`;
        if (stepTitle) stepTitle.textContent = track.steps[index] ? `Step ${index + 1}` : "Ready";
        if (stepNote) stepNote.textContent = track.hint;

        routes.forEach((el) => {
            el.classList.toggle("active", el.dataset.trackKey === key);
        });

        stops.forEach((el, idx) => {
            el.classList.toggle("active", idx === index);
        });

        const pct = Math.round((index / Math.max(1, track.steps.length - 1)) * 100);
        if (progress) progress.textContent = `${pct}%`;
        if (fill) fill.style.setProperty("--w", `${pct}%`);

        if (token) {
            const leftPad = 6;
            const rightPad = 6;
            const usable = 100 - leftPad - rightPad;
            const left = leftPad + (usable * (index / Math.max(1, track.steps.length - 1)));
            token.style.transform = `translateX(${left}%)`;
        }

        if (next) {
            next.textContent = running
                ? `Now moving through ${track.steps[index] || "the route"}.`
                : `Ready to run the ${track.label.toLowerCase()} sprint.`;
        }
    }

    function confettiBurst() {
        const old = document.querySelector(".ccai-confetti");
        if (old) old.remove();

        const wrap = document.createElement("div");
        wrap.className = "ccai-confetti";
        const colors = ["#4f8cff", "#7aa7ff", "#22c55e", "#f59e0b", "#f8fafc"];

        for (let i = 0; i < 24; i++) {
            const piece = document.createElement("span");
            const left = Math.random() * 100;
            const delay = Math.random() * 0.25;
            const dx = `${(Math.random() * 2 - 1) * 180}px`;
            piece.style.left = `${left}%`;
            piece.style.background = colors[i % colors.length];
            piece.style.setProperty("--dx", dx);
            piece.style.animationDelay = `${delay}s`;
            piece.style.transform = `translate3d(0,0,0) rotate(${Math.random() * 180}deg)`;
            wrap.appendChild(piece);
        }

        document.body.appendChild(wrap);
        setTimeout(() => wrap.remove(), 1900);
    }

    function startSprint(panel) {
        const key = detectTrack(careerText());
        const track = tracks.find((x) => x.key === key) || tracks[4];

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
                const next = panel.querySelector("[data-arcade-next]");
                if (next) next.textContent = "Sprint complete. Use the roadmap below to continue the path.";
                return;
            }

            syncUI(panel, track.key, activeIndex, true);
        }, 850);
    }

    function resetSprint(panel) {
        if (sprintTimer) clearInterval(sprintTimer);
        sprintTimer = null;
        activeIndex = 0;
        const key = detectTrack(careerText());
        syncUI(panel, key, 0, false);
    }

    function wireEvents(panel) {
        panel.querySelector("[data-arcade-start]")?.addEventListener("click", () => startSprint(panel));
        panel.querySelector("[data-arcade-reset]")?.addEventListener("click", () => resetSprint(panel));

        panel.querySelectorAll("[data-track-key]").forEach((el) => {
            el.addEventListener("click", () => {
                const key = el.dataset.trackKey;
                const track = tracks.find((x) => x.key === key) || tracks[4];
                activeIndex = 0;
                if (sprintTimer) clearInterval(sprintTimer);
                sprintTimer = null;
                syncUI(panel, key, 0, false);
                buildStops(panel, track);
                const token = panel.querySelector("[data-arcade-token]");
                if (token) token.style.transform = "translateX(0%)";
            });
        });
    }

    function addHeroOrb() {
        const heroLeft = document.querySelector(".hero > div:first-child");
        if (!heroLeft || heroLeft.querySelector(".ccai-hero-orb")) return;

        const orb = document.createElement("div");
        orb.className = "ccai-hero-orb";
        orb.innerHTML = `
            <div class="ccai-hero-orb-badge" data-hero-icon>◆</div>
            <div class="ccai-hero-orb-copy">
                <strong data-hero-title>Career quest</strong>
                <span data-hero-copy>Pick a career and follow the route with a calm, guided visual path.</span>
            </div>
        `;
        heroLeft.appendChild(orb);
    }

    function addResultBadges() {
        const resultTop = document.querySelector(".result-top > div:first-child");
        if (!resultTop || resultTop.querySelector(".ccai-result-badges")) return;

        const row = document.createElement("div");
        row.className = "ccai-result-badges";
        row.innerHTML = `
            <span class="ccai-result-badge"><span class="mini">◆</span><span data-badge-domain>Domain</span></span>
            <span class="ccai-result-badge"><span class="mini">●</span><span data-badge-score>Score</span></span>
            <span class="ccai-result-badge"><span class="mini">▤</span><span>Skills</span></span>
            <span class="ccai-result-badge"><span class="mini">▣</span><span>Projects</span></span>
            <span class="ccai-result-badge"><span class="mini">⬤</span><span>Interview</span></span>
        `;
        resultTop.appendChild(row);
    }

    function updateResultBadges() {
        const result = currentResult();
        const titleText = String(result?.title || careerText() || "General");
        const key = detectTrack(titleText);
        const track = tracks.find((x) => x.key === key) || tracks[4];

        const heroIcon = document.querySelector("[data-hero-icon]");
        const heroTitle = document.querySelector("[data-hero-title]");
        const heroCopy = document.querySelector("[data-hero-copy]");
        const badgeDomain = document.querySelector("[data-badge-domain]");
        const badgeScore = document.querySelector("[data-badge-score]");
        const panel = document.querySelector(".ccai-arcade-panel");

        if (heroIcon) heroIcon.textContent = track.icon;
        if (heroTitle) heroTitle.textContent = `${track.label} quest`;
        if (heroCopy) heroCopy.textContent = result?.summary || track.hint;
        if (badgeDomain) badgeDomain.textContent = track.label;
        if (badgeScore) badgeScore.textContent = `${Number(result?.score || 0) || 0}%`;

        if (panel) {
            syncUI(panel, track.key, activeIndex, Boolean(sprintTimer));
        }

        if (result && result.title && result.title !== lastResultJson) {
            lastResultJson = result.title;
            confettiBurst();
            const next = panel?.querySelector("[data-arcade-next]");
            if (next) next.textContent = `Roadmap ready for ${titleText}.`;
        }
    }

    function refresh() {
        const panel = document.querySelector(".ccai-arcade-panel");
        if (!panel) return;

        const text = `${careerText()} ${(currentResult()?.title || "")}`.trim();
        const key = detectTrack(text);
        const track = tracks.find((x) => x.key === key) || tracks[4];

        const stopWrap = panel.querySelector("[data-arcade-stops]");
        if (stopWrap && stopWrap.children.length !== track.steps.length) {
            buildStops(panel, track);
        }

        syncUI(panel, key, activeIndex, Boolean(sprintTimer));
        addResultBadges();
        updateResultBadges();
    }

    function boot() {
        injectStyles();
        addHeroOrb();
        insertPanel();
        addResultBadges();
        updateResultBadges();

        const panel = document.querySelector(".ccai-arcade-panel");
        if (panel) wireEvents(panel);

        let lastCareer = "";
        setInterval(() => {
            const currentCareer = careerText();
            if (currentCareer !== lastCareer) {
                lastCareer = currentCareer;
                refresh();
            } else {
                refresh();
            }
        }, 1200);

        window.addEventListener("focus", refresh);

        document.addEventListener("input", (e) => {
            if (e.target && e.target.id === "career") {
                refresh();
            }
        });

        const generateBtn = document.getElementById("generateBtn");
        if (generateBtn) {
            generateBtn.addEventListener("click", () => {
                setTimeout(() => {
                    const result = currentResult();
                    if (result && result.title) confettiBurst();
                }, 900);
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();