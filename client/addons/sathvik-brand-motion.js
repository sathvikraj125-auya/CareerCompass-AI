(() => {
    if (window.__ccai_sathvik_brand_motion_loaded) return;
    window.__ccai_sathvik_brand_motion_loaded = true;

    const paletteMap = {
        roadmap: ["#4f8cff", "#7aa7ff"],
        interview: ["#8b5cf6", "#c084fc"],
        projects: ["#14b8a6", "#22c55e"],
        salary: ["#22c55e", "#84cc16"],
        "fast-track": ["#f97316", "#f59e0b"],
        beginner: ["#0ea5e9", "#38bdf8"]
    };

    const trackMap = [
        {
            key: "medical",
            label: "Medical",
            icon: "✚",
            accent: ["#ef4444", "#fb7185"],
            hint: "Science, discipline, and patient care."
        },
        {
            key: "engineering",
            label: "Engineering",
            icon: "⌁",
            accent: ["#4f8cff", "#7aa7ff"],
            hint: "Core concepts, projects, and problem solving."
        },
        {
            key: "business",
            label: "Business",
            icon: "◫",
            accent: ["#14b8a6", "#22c55e"],
            hint: "Strategy, execution, and market understanding."
        },
        {
            key: "law",
            label: "Law",
            icon: "⚖",
            accent: ["#8b5cf6", "#c084fc"],
            hint: "Reading, reasoning, and structured communication."
        },
        {
            key: "general",
            label: "General",
            icon: "◆",
            accent: ["#4f8cff", "#22c55e"],
            hint: "A clean fallback for any career input."
        }
    ];

    const css = `
        :root{
            --ccai-brand-accent:#4f8cff;
            --ccai-brand-accent-2:#7aa7ff;
            --ccai-brand-soft:rgba(79,140,255,.10);
            --ccai-brand-border:rgba(79,140,255,.22);
        }

        body{
            background:
                radial-gradient(circle at 10% 10%, rgba(79,140,255,.16), transparent 22%),
                radial-gradient(circle at 90% 20%, rgba(34,197,94,.10), transparent 20%),
                linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%);
        }

        body::before{
            content:"";
            position:fixed;
            inset:0;
            pointer-events:none;
            background:
                linear-gradient(120deg, rgba(255,255,255,.02), transparent 35%, rgba(255,255,255,.015) 70%, transparent);
            opacity:.55;
            z-index:0;
        }

        .panel, .sidebar, .hero, .form-panel, .result-top, .card, .side-card{
            position:relative;
            z-index:1;
        }

        .ccai-brand-strip{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:12px;
            flex-wrap:wrap;
            padding:14px 16px;
            margin-bottom:16px;
            border-radius:20px;
            background:var(--panel);
            border:1px solid var(--border);
            box-shadow:var(--shadow);
            animation:ccaiFadeUp .35s ease both;
        }

        .ccai-brand-strip-left,
        .ccai-brand-strip-right{
            display:flex;
            align-items:center;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-pill{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:var(--ccai-brand-soft);
            border:1px solid var(--ccai-brand-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            line-height:1;
        }

        .ccai-pill strong{
            color:var(--ccai-brand-accent-2);
        }

        .ccai-pill.dim{
            background:rgba(255,255,255,.03);
            border:1px solid var(--border);
            color:var(--muted);
        }

        .ccai-hero-orb{
            margin-top:14px;
            padding:14px;
            border-radius:18px;
            display:flex;
            align-items:center;
            gap:12px;
            background:
                radial-gradient(circle at top left, rgba(79,140,255,.12), transparent 42%),
                var(--panel2);
            border:1px solid var(--border);
            animation:ccaiFloat 4.8s ease-in-out infinite;
        }

        .ccai-hero-orb-badge{
            width:54px;
            height:54px;
            border-radius:18px;
            display:grid;
            place-items:center;
            background:linear-gradient(135deg, var(--ccai-brand-accent), var(--ccai-brand-accent-2));
            color:#fff;
            font-size:24px;
            font-weight:900;
            box-shadow:0 12px 26px rgba(79,140,255,.20);
            flex:0 0 auto;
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

        .ccai-sprint-panel{
            margin-top:16px;
            padding:18px;
            border-radius:22px;
            border:1px solid var(--ccai-brand-border);
            background:
                radial-gradient(circle at top left, rgba(79,140,255,.10), transparent 28%),
                linear-gradient(180deg, rgba(79,140,255,.04), transparent 42%),
                var(--panel);
            position:relative;
            overflow:hidden;
            animation:ccaiFadeUp .35s ease both;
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
            background:var(--ccai-brand-soft);
            border:1px solid var(--ccai-brand-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            white-space:nowrap;
        }

        .ccai-sprint-chip .dot{
            width:8px;
            height:8px;
            border-radius:50%;
            background:var(--ccai-brand-accent);
            box-shadow:0 0 0 0 rgba(79,140,255,.34);
            animation:ccaiPulse 2.2s ease-in-out infinite;
        }

        .ccai-sprint-grid{
            display:grid;
            grid-template-columns:1fr 280px;
            gap:16px;
            align-items:stretch;
        }

        .ccai-sprint-main{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
            display:grid;
            gap:14px;
        }

        .ccai-sprint-routes{
            display:flex;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-sprint-route{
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

        .ccai-sprint-route:hover{
            transform:translateY(-1px);
            border-color:rgba(79,140,255,.28);
        }

        .ccai-sprint-route.active{
            background:var(--ccai-brand-soft);
            border-color:var(--ccai-brand-border);
        }

        .ccai-sprint-route .icon{
            color:var(--ccai-brand-accent-2);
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
            background:var(--ccai-brand-accent);
            box-shadow:0 0 0 0 rgba(79,140,255,.34);
            animation:ccaiBeat 1.8s ease-in-out infinite;
        }

        .ccai-sprint-token{
            position:absolute;
            top:50%;
            width:28px;
            height:28px;
            margin-top:-14px;
            margin-left:-14px;
            border-radius:50%;
            background:linear-gradient(135deg, var(--ccai-brand-accent), var(--ccai-brand-accent-2));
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

        .ccai-sprint-token::after{
            content:"";
            position:absolute;
            inset:-8px;
            border-radius:50%;
            border:1px solid rgba(79,140,255,.16);
            animation:ccaiRing 2.8s ease-in-out infinite;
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
            background:linear-gradient(90deg, var(--ccai-brand-accent), var(--ccai-brand-accent-2));
            transition:width .55s ease;
            position:relative;
        }

        .ccai-sprint-bar-fill::after{
            content:"";
            position:absolute;
            inset:0;
            background:linear-gradient(90deg, transparent, rgba(255,255,255,.24), transparent);
            transform:translateX(-100%);
            animation:ccaiShine 3.4s ease-in-out infinite;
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
            background:linear-gradient(135deg, var(--ccai-brand-accent), var(--ccai-brand-accent-2));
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
            color:var(--ccai-brand-accent-2);
        }

        .ccai-brand-footer{
            margin-top:16px;
            padding:14px 16px;
            border-radius:18px;
            background:var(--panel);
            border:1px solid var(--border);
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:12px;
            flex-wrap:wrap;
            color:var(--muted);
            font-size:13px;
            line-height:1.5;
        }

        .ccai-brand-footer strong{
            color:var(--text);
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

        .ccai-accent-heading{
            color:var(--ccai-brand-accent-2) !important;
            letter-spacing:-0.02em;
        }

        body.light .hero-text,
        body.light .side-text,
        body.light .stack-meta,
        body.light .stack-text,
        body.light .bullet-list li,
        body.light .result-summary,
        body.light .brand-sub{
            color:#475569 !important;
        }

        body.light .hero h1,
        body.light .brand,
        body.light .score-ring span,
        body.light .stack-title,
        body.light .card-head h3,
        body.light .side-title{
            color:#0f172a !important;
        }

        @keyframes ccaiPulse{
            0%,100%{ box-shadow:0 0 0 0 rgba(79,140,255,.34); }
            50%{ box-shadow:0 0 0 8px rgba(79,140,255,0); }
        }

        @keyframes ccaiBeat{
            0%,100%{ transform:translateX(-50%) scale(1); }
            50%{ transform:translateX(-50%) scale(1.08); }
        }

        @keyframes ccaiRing{
            0%,100%{ opacity:.2; transform:scale(.96); }
            50%{ opacity:.45; transform:scale(1.04); }
        }

        @keyframes ccaiShine{
            0%{ transform:translateX(-100%); }
            55%{ transform:translateX(100%); }
            100%{ transform:translateX(100%); }
        }

        @keyframes ccaiFadeUp{
            from{ opacity:0; transform:translateY(8px); }
            to{ opacity:1; transform:translateY(0); }
        }

        @keyframes ccaiFloat{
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
            .ccai-sprint-grid{
                grid-template-columns:1fr;
            }
        }

        @media (prefers-reduced-motion: reduce){
            .ccai-hero-orb,
            .ccai-sprint-chip .dot,
            .ccai-sprint-stop.active,
            .ccai-sprint-token::after,
            .ccai-sprint-bar-fill::after{
                animation:none !important;
            }

            .ccai-sprint-token,
            .ccai-sprint-bar-fill{
                transition:none !important;
            }
        }
    `;

    const careerToTrack = (text) => {
        const t = String(text || "").toLowerCase();
        if (/(doctor|medical|surgeon|dentist|nurse|pharmacist|physiotherapist|radiologist|pediatrician|cardiologist|neurologist|psychiatrist)/i.test(t)) return "medical";
        if (/(ece|eee|mechanical|civil|chemical|aerospace|automobile|engineer|engineering|industrial|production|instrumentation|mechatronics)/i.test(t)) return "engineering";
        if (/(business|entrepreneur|startup|founder|sales|marketing|manager|operations)/i.test(t)) return "business";
        if (/(law|lawyer|judge|advocate|legal|public prosecutor)/i.test(t)) return "law";
        return "general";
    };

    function currentMode() {
        return localStorage.getItem("cc_mode") || document.querySelector(".mode-btn.active")?.dataset.mode || "roadmap";
    }

    function currentCareerText() {
        return String(document.getElementById("career")?.value || "").trim();
    }

    function currentResult() {
        try {
            return JSON.parse(localStorage.getItem("cc_last_result") || "null");
        } catch {
            return null;
        }
    }

    function setAccent(mode) {
        const [a, b] = paletteMap[mode] || paletteMap.roadmap;
        const root = document.documentElement.style;
        root.setProperty("--accent", a);
        root.setProperty("--accent2", b);
        root.setProperty("--ccai-brand-accent", a);
        root.setProperty("--ccai-brand-accent-2", b);
    }

    function injectStyles() {
        if (document.getElementById("ccai-brand-motion-style")) return;
        const style = document.createElement("style");
        style.id = "ccai-brand-motion-style";
        style.textContent = css;
        document.head.appendChild(style);
    }

    function insertBrandStrip() {
        const main = document.querySelector(".main");
        const hero = document.querySelector(".hero");
        if (!main || !hero || document.querySelector(".ccai-brand-strip")) return;

        const strip = document.createElement("div");
        strip.className = "ccai-brand-strip";
        strip.innerHTML = `
            <div class="ccai-brand-strip-left">
                <span class="ccai-pill"><strong>MADE IN INDIA</strong> BY SATHVIK RAJ</span>
                <span class="ccai-pill dim">THIS AI IS MADE BY SATHVIK RAJ</span>
            </div>
            <div class="ccai-brand-strip-right">
                <span class="ccai-pill dim">Clean</span>
                <span class="ccai-pill dim">Professional</span>
                <span class="ccai-pill dim">Dignified</span>
            </div>
        `;
        main.insertBefore(strip, hero);
    }

    function insertHeroOrb() {
        const heroLeft = document.querySelector(".hero > div:first-child");
        if (!heroLeft || heroLeft.querySelector(".ccai-hero-orb")) return;

        const orb = document.createElement("div");
        orb.className = "ccai-hero-orb";
        orb.innerHTML = `
            <div class="ccai-hero-orb-badge" data-hero-icon>◆</div>
            <div class="ccai-hero-orb-copy">
                <strong data-hero-title>Career quest</strong>
                <span data-hero-copy>Pick a career and follow a calm guided path with clear visuals.</span>
            </div>
        `;
        heroLeft.appendChild(orb);
    }

    function insertSprintPanel() {
        const hero = document.querySelector(".hero");
        const form = document.querySelector(".form-panel");
        if (!hero || !form || document.querySelector(".ccai-sprint-panel")) return;

        const track = trackMap.find((t) => t.key === careerToTrack(currentCareerText())) || trackMap[4];

        const panel = document.createElement("section");
        panel.className = "ccai-sprint-panel";
        panel.innerHTML = `
            <div class="ccai-sprint-head">
                <div class="ccai-sprint-title">
                    <strong>Career Sprint</strong>
                    <span>A small motion strip so the app feels alive without becoming noisy.</span>
                </div>
                <div class="ccai-sprint-chip"><span class="dot"></span><span data-sprint-track>${track.label} route</span></div>
            </div>

            <div class="ccai-sprint-grid">
                <div class="ccai-sprint-main">
                    <div class="ccai-sprint-routes" data-sprint-routes></div>

                    <div class="ccai-sprint-track-wrap">
                        <div class="ccai-sprint-track-top">
                            <strong data-sprint-step-title>Step 1</strong>
                            <span data-sprint-step-note>${track.hint}</span>
                        </div>

                        <div class="ccai-sprint-track">
                            <div class="ccai-sprint-line"></div>
                            <div class="ccai-sprint-token" data-sprint-token>▶</div>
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
                        <strong>Goal:</strong> reduce text walls and add one visual game-like layer.
                        <br />
                        It stays subtle and professional.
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
        buildSprintRoutes(panel);
        buildSprintStops(panel, track);
        wireSprint(panel);
    }

    function buildSprintRoutes(panel) {
        const wrap = panel.querySelector("[data-sprint-routes]");
        if (!wrap) return;

        wrap.innerHTML = trackMap.map((track) => `
            <div class="ccai-sprint-route" data-track-key="${track.key}">
                <span class="icon">${track.icon}</span>
                <span>${track.label}</span>
            </div>
        `).join("");
    }

    function buildSprintStops(panel, track) {
        const stopsWrap = panel.querySelector("[data-sprint-stops]");
        if (!stopsWrap) return;

        const count = trackMap.find((t) => t.key === track.key)?.steps?.length || 5;
        const leftPad = 6;
        const rightPad = 6;
        const usable = 100 - leftPad - rightPad;

        stopsWrap.innerHTML = new Array(count).fill(0).map((_, idx) => {
            const left = leftPad + (usable * (idx / Math.max(1, count - 1)));
            return `<div class="ccai-sprint-stop" data-stop-index="${idx}" style="left:${left}%"></div>`;
        }).join("");
    }

    let sprintTimer = null;
    let sprintIndex = 0;

    function syncSprint(panel, key, index = 0, running = false) {
        const track = trackMap.find((x) => x.key === key) || trackMap[4];
        const title = panel.querySelector("[data-sprint-title]");
        const hint = panel.querySelector("[data-sprint-hint]");
        const next = panel.querySelector("[data-sprint-next]");
        const trackLabel = panel.querySelector("[data-sprint-track]");
        const stepTitle = panel.querySelector("[data-sprint-step-title]");
        const stepNote = panel.querySelector("[data-sprint-step-note]");
        const progress = panel.querySelector("[data-sprint-progress]");
        const fill = panel.querySelector("[data-sprint-fill]");
        const token = panel.querySelector("[data-sprint-token]");
        const stops = Array.from(panel.querySelectorAll(".ccai-sprint-stop"));
        const routes = Array.from(panel.querySelectorAll(".ccai-sprint-route"));

        if (title) title.textContent = `${track.label} path`;
        if (hint) hint.textContent = track.hint;
        if (trackLabel) trackLabel.textContent = `${track.label} route`;
        if (stepTitle) stepTitle.textContent = track.steps?.[index] ? `Step ${index + 1}` : "Ready";
        if (stepNote) stepNote.textContent = track.hint;

        routes.forEach((el) => el.classList.toggle("active", el.dataset.trackKey === key));
        stops.forEach((el, idx) => el.classList.toggle("active", idx === index));

        const stepsLen = track.steps?.length || 5;
        const pct = Math.round((index / Math.max(1, stepsLen - 1)) * 100);
        if (progress) progress.textContent = `${pct}%`;
        if (fill) fill.style.setProperty("--w", `${pct}%`);

        if (token) {
            const leftPad = 6;
            const rightPad = 6;
            const usable = 100 - leftPad - rightPad;
            const left = leftPad + (usable * (index / Math.max(1, stepsLen - 1)));
            token.style.transform = `translateX(${left}%)`;
        }

        if (next) {
            next.textContent = running
                ? `Now moving through ${track.steps?.[index] || "the route"}.`
                : `Ready to run the ${track.label.toLowerCase()} sprint.`;
        }
    }

    function wireSprint(panel) {
        panel.querySelector("[data-sprint-start]")?.addEventListener("click", () => {
            const key = careerToTrack(currentCareerText() || currentResult()?.title || "");
            const track = trackMap.find((x) => x.key === key) || trackMap[4];

            if (sprintTimer) clearInterval(sprintTimer);

            sprintIndex = 0;
            syncSprint(panel, key, sprintIndex, true);

            sprintTimer = setInterval(() => {
                sprintIndex += 1;
                if (sprintIndex >= (track.steps?.length || 5)) {
                    clearInterval(sprintTimer);
                    sprintTimer = null;
                    sprintIndex = (track.steps?.length || 5) - 1;
                    syncSprint(panel, key, sprintIndex, false);
                    const next = panel.querySelector("[data-sprint-next]");
                    if (next) next.textContent = "Sprint complete. Use the roadmap below to continue.";
                    return;
                }
                syncSprint(panel, key, sprintIndex, true);
            }, 850);
        });

        panel.querySelector("[data-sprint-reset]")?.addEventListener("click", () => {
            if (sprintTimer) clearInterval(sprintTimer);
            sprintTimer = null;
            sprintIndex = 0;
            const key = careerToTrack(currentCareerText() || currentResult()?.title || "");
            syncSprint(panel, key, 0, false);
        });

        panel.querySelectorAll("[data-track-key]").forEach((el) => {
            el.addEventListener("click", () => {
                const key = el.dataset.trackKey;
                const track = trackMap.find((x) => x.key === key) || trackMap[4];
                if (sprintTimer) clearInterval(sprintTimer);
                sprintTimer = null;
                sprintIndex = 0;
                syncSprint(panel, key, 0, false);
                buildSprintStops(panel, track);
                const token = panel.querySelector("[data-sprint-token]");
                if (token) token.style.transform = "translateX(0%)";
            });
        });
    }

    function insertResultBadges() {
        const firstCol = document.querySelector(".result-top > div:first-child");
        if (!firstCol || firstCol.querySelector(".ccai-result-badges")) return;

        const row = document.createElement("div");
        row.className = "ccai-result-badges";
        row.innerHTML = `
            <span class="ccai-result-badge"><span class="mini">◆</span><span data-badge-domain>Domain</span></span>
            <span class="ccai-result-badge"><span class="mini">●</span><span data-badge-score>Score</span></span>
            <span class="ccai-result-badge"><span class="mini">▤</span><span>Skills</span></span>
            <span class="ccai-result-badge"><span class="mini">▣</span><span>Projects</span></span>
            <span class="ccai-result-badge"><span class="mini">⬤</span><span>Interview</span></span>
        `;
        firstCol.appendChild(row);
    }

    function insertSidebarCredit() {
        const sidebar = document.querySelector(".sidebar");
        if (!sidebar || sidebar.querySelector(".ccai-sidebar-credit")) return;

        const card = document.createElement("div");
        card.className = "side-card ccai-sidebar-credit";
        card.innerHTML = `
            <div class="side-title">Brand credit</div>
            <div class="side-text"><strong>MADE IN INDIA BY SATHVIK RAJ</strong></div>
            <div class="side-text" style="margin-top:8px;">THIS AI IS MADE BY SATHVIK RAJ</div>
        `;
        sidebar.appendChild(card);
    }

    function insertResultFooter() {
        const resultWrap = document.querySelector("#resultWrap");
        if (!resultWrap || resultWrap.querySelector(".ccai-brand-footer")) return;

        const footer = document.createElement("div");
        footer.className = "ccai-brand-footer";
        footer.innerHTML = `
            <div><strong>MADE IN INDIA BY SATHVIK RAJ</strong></div>
            <div>THIS AI IS MADE BY SATHVIK RAJ</div>
        `;
        resultWrap.appendChild(footer);
    }

    function updateResultBadges() {
        const result = currentResult();
        const titleText = String(result?.title || currentCareerText() || "General");
        const key = careerToTrack(titleText);
        const track = trackMap.find((x) => x.key === key) || trackMap[4];

        const heroIcon = document.querySelector("[data-hero-icon]");
        const heroTitle = document.querySelector("[data-hero-title]");
        const heroCopy = document.querySelector("[data-hero-copy]");
        const badgeDomain = document.querySelector("[data-badge-domain]");
        const badgeScore = document.querySelector("[data-badge-score]");
        const panel = document.querySelector(".ccai-sprint-panel");

        if (heroIcon) heroIcon.textContent = track.icon;
        if (heroTitle) heroTitle.textContent = `${track.label} quest`;
        if (heroCopy) heroCopy.textContent = result?.summary || track.hint;
        if (badgeDomain) badgeDomain.textContent = track.label;
        if (badgeScore) badgeScore.textContent = `${Number(result?.score || 0) || 0}%`;

        if (panel) {
            syncSprint(panel, key, sprintIndex, Boolean(sprintTimer));
        }
    }

    function confettiBurst() {
        const old = document.querySelector(".ccai-confetti");
        if (old) old.remove();

        const wrap = document.createElement("div");
        wrap.className = "ccai-confetti";
        const colors = ["#4f8cff", "#7aa7ff", "#22c55e", "#f59e0b", "#f8fafc", "#8b5cf6"];

        for (let i = 0; i < 24; i++) {
            const piece = document.createElement("span");
            const left = Math.random() * 100;
            const delay = Math.random() * 0.25;
            const dx = `${(Math.random() * 2 - 1) * 180}px`;
            piece.style.left = `${left}%`;
            piece.style.background = colors[i % colors.length];
            piece.style.setProperty("--dx", dx);
            piece.style.animationDelay = `${delay}s`;
            wrap.appendChild(piece);
        }

        document.body.appendChild(wrap);
        setTimeout(() => wrap.remove(), 1900);
    }

    function applyPaletteFromMode(mode) {
        setAccent(mode);
        document.body.dataset.ccaiMode = mode;
    }

    function accentHeadings() {
        document.querySelectorAll(".eyebrow, .side-title, .card-head h3, .hero h1").forEach((el) => {
            el.classList.add("ccai-accent-heading");
        });
    }

    function updateAll() {
        const mode = currentMode();
        applyPaletteFromMode(mode);
        insertBrandStrip();
        insertHeroOrb();
        insertSprintPanel();
        insertResultBadges();
        insertSidebarCredit();
        insertResultFooter();
        accentHeadings();
        updateResultBadges();

        const resultWrap = document.querySelector("#resultWrap");
        if (resultWrap) resultWrap.classList.toggle("ccai-final-ready", true);
    }

    function wrapGlobalFunctions() {
        if (typeof window.setMode === "function" && !window.__ccai_setModeWrapped) {
            const oldSetMode = window.setMode;
            window.setMode = function(mode) {
                const out = oldSetMode(mode);
                applyPaletteFromMode(mode);
                setTimeout(updateResultBadges, 0);
                return out;
            };
            window.__ccai_setModeWrapped = true;
        }

        if (typeof window.renderResult === "function" && !window.__ccai_renderResultWrapped) {
            const oldRender = window.renderResult;
            window.renderResult = function(data) {
                const out = oldRender(data);
                updateAll();
                confettiBurst();
                return out;
            };
            window.__ccai_renderResultWrapped = true;
        }
    }

    function attachGenerateListener() {
        const btn = document.getElementById("generateBtn");
        if (!btn || btn.dataset.ccaiMotionBound) return;

        btn.dataset.ccaiMotionBound = "1";
        btn.addEventListener("click", () => {
            setTimeout(() => {
                updateAll();
                if (currentResult()?.title) confettiBurst();
            }, 1100);
        });
    }

    function watchModeButtons() {
        document.querySelectorAll(".mode-btn").forEach((btn) => {
            if (btn.dataset.ccaiMotionBound) return;
            btn.dataset.ccaiMotionBound = "1";
            btn.addEventListener("click", () => {
                const mode = btn.dataset.mode || "roadmap";
                applyPaletteFromMode(mode);
                setTimeout(() => updateResultBadges(), 0);
            });
        });
    }

    function boot() {
        injectStyles();
        wrapGlobalFunctions();
        updateAll();
        attachGenerateListener();
        watchModeButtons();

        setInterval(() => {
            updateResultBadges();
            watchModeButtons();
        }, 1200);

        window.addEventListener("focus", updateAll);
        document.addEventListener("input", (e) => {
            if (e.target && e.target.id === "career") {
                updateAll();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();