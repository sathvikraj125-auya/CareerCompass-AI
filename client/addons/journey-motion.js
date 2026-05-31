(() => {
    if (window.__ccai_journey_motion_loaded) return;
    window.__ccai_journey_motion_loaded = true;

    const css = `
        :root{
            --ccai-m-accent:#4f8cff;
            --ccai-m-accent-2:#7aa7ff;
            --ccai-m-soft:rgba(79,140,255,.10);
            --ccai-m-border:rgba(79,140,255,.20);
        }

        .ccai-quest-panel{
            margin-top:16px;
            padding:18px;
            border-radius:22px;
            border:1px solid var(--ccai-m-border);
            background:
                radial-gradient(circle at top left, rgba(79,140,255,.10), transparent 28%),
                linear-gradient(180deg, rgba(79,140,255,.04), transparent 42%),
                var(--panel);
            position:relative;
            overflow:hidden;
        }

        .ccai-quest-panel::before{
            content:"";
            position:absolute;
            inset:-1px;
            border-radius:22px;
            pointer-events:none;
            background:linear-gradient(120deg, transparent 0%, rgba(79,140,255,.08) 42%, transparent 100%);
            opacity:.35;
        }

        .ccai-quest-head{
            display:flex;
            align-items:flex-start;
            justify-content:space-between;
            gap:14px;
            flex-wrap:wrap;
            margin-bottom:14px;
        }

        .ccai-quest-title{
            display:flex;
            flex-direction:column;
            gap:6px;
        }

        .ccai-quest-title strong{
            color:var(--text);
            font-size:16px;
            letter-spacing:-0.02em;
        }

        .ccai-quest-title span{
            color:var(--muted);
            font-size:13px;
            line-height:1.5;
        }

        .ccai-quest-chip{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:var(--ccai-m-soft);
            border:1px solid var(--ccai-m-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            white-space:nowrap;
        }

        .ccai-quest-chip .dot{
            width:8px;
            height:8px;
            border-radius:50%;
            background:var(--ccai-m-accent);
            box-shadow:0 0 0 0 rgba(79,140,255,.35);
            animation:ccaiQuestPulse 2.2s ease-in-out infinite;
        }

        .ccai-quest-track{
            position:relative;
            display:grid;
            gap:12px;
            padding-top:8px;
        }

        .ccai-quest-line{
            position:absolute;
            left:14px;
            top:30px;
            bottom:30px;
            width:2px;
            background:linear-gradient(180deg, rgba(79,140,255,.25), rgba(255,255,255,.06));
        }

        .ccai-quest-step{
            display:grid;
            grid-template-columns:28px 1fr;
            gap:12px;
            align-items:flex-start;
            padding:12px 12px 12px 0;
            border-radius:16px;
            transition:background .18s ease, transform .18s ease;
        }

        .ccai-quest-step:hover{
            background:rgba(255,255,255,.02);
            transform:translateY(-1px);
        }

        .ccai-quest-step.active{
            background:var(--ccai-m-soft);
            border:1px solid var(--ccai-m-border);
            padding-left:0;
            padding-right:12px;
        }

        .ccai-quest-marker{
            width:22px;
            height:22px;
            margin-left:3px;
            border-radius:50%;
            border:2px solid rgba(255,255,255,.16);
            background:var(--panel2);
            position:relative;
            z-index:1;
            box-shadow:0 0 0 0 rgba(79,140,255,.0);
        }

        .ccai-quest-step.active .ccai-quest-marker{
            border-color:rgba(79,140,255,.55);
            background:var(--ccai-m-accent);
            animation:ccaiQuestBeat 1.8s ease-in-out infinite;
        }

        .ccai-quest-content strong{
            display:block;
            color:var(--text);
            font-size:14px;
            margin-bottom:4px;
            letter-spacing:-0.01em;
        }

        .ccai-quest-content p{
            margin:0;
            color:var(--muted);
            font-size:13px;
            line-height:1.55;
        }

        .ccai-quest-meter{
            margin-top:14px;
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
            display:grid;
            gap:10px;
        }

        .ccai-quest-meter-top{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-quest-meter-top strong{
            color:var(--text);
            font-size:14px;
        }

        .ccai-quest-meter-top span{
            color:var(--muted);
            font-size:12px;
        }

        .ccai-quest-bar{
            height:10px;
            border-radius:999px;
            overflow:hidden;
            background:rgba(255,255,255,.04);
            border:1px solid var(--border);
            position:relative;
        }

        .ccai-quest-bar-fill{
            height:100%;
            width:var(--w, 33%);
            border-radius:inherit;
            background:linear-gradient(90deg, var(--ccai-m-accent), var(--ccai-m-accent-2));
            position:relative;
            animation:ccaiQuestFlow 3.4s ease-in-out infinite;
        }

        .ccai-quest-bar-fill::after{
            content:"";
            position:absolute;
            inset:0;
            background:linear-gradient(90deg, transparent, rgba(255,255,255,.25), transparent);
            transform:translateX(-100%);
            animation:ccaiQuestShine 3.6s ease-in-out infinite;
        }

        .ccai-quest-floating{
            position:absolute;
            inset:auto 18px 18px auto;
            width:84px;
            height:84px;
            pointer-events:none;
            opacity:.9;
            border-radius:50%;
            border:1px solid rgba(79,140,255,.25);
            background:
                radial-gradient(circle at 30% 30%, rgba(79,140,255,.35), transparent 40%),
                radial-gradient(circle at 70% 70%, rgba(122,167,255,.22), transparent 45%);
            filter:blur(.2px);
            animation:ccaiQuestOrbit 6s linear infinite;
        }

        .ccai-quest-floating::before,
        .ccai-quest-floating::after{
            content:"";
            position:absolute;
            inset:18px;
            border-radius:50%;
            border:1px dashed rgba(255,255,255,.10);
        }

        .ccai-quest-floating::after{
            inset:30px;
        }

        .ccai-quest-footer{
            margin-top:14px;
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            flex-wrap:wrap;
            color:var(--muted);
            font-size:12px;
        }

        .ccai-quest-footer strong{
            color:var(--text);
        }

        @keyframes ccaiQuestPulse{
            0%,100%{ box-shadow:0 0 0 0 rgba(79,140,255,.34); }
            50%{ box-shadow:0 0 0 8px rgba(79,140,255,0); }
        }

        @keyframes ccaiQuestBeat{
            0%,100%{ transform:scale(1); }
            50%{ transform:scale(1.06); }
        }

        @keyframes ccaiQuestFlow{
            0%,100%{ filter:saturate(1); opacity:.95; }
            50%{ filter:saturate(1.12); opacity:1; }
        }

        @keyframes ccaiQuestShine{
            0%{ transform:translateX(-100%); }
            55%{ transform:translateX(100%); }
            100%{ transform:translateX(100%); }
        }

        @keyframes ccaiQuestOrbit{
            0%{ transform:translate(0,0) rotate(0deg); }
            100%{ transform:translate(0,0) rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce){
            .ccai-quest-chip .dot,
            .ccai-quest-step.active .ccai-quest-marker,
            .ccai-quest-bar-fill,
            .ccai-quest-floating{
                animation:none !important;
            }
        }
    `;

    const quests = [
        {
            title: "Choose the path",
            text: "Type a career and let the app map the right domain.",
        },
        {
            title: "Build proof",
            text: "Review skills, projects, and roadmap sections.",
        },
        {
            title: "Move forward",
            text: "Turn the roadmap into a real plan and apply it."
        }
    ];

    function injectStyles() {
        if (document.getElementById("ccai-quest-style")) return;
        const style = document.createElement("style");
        style.id = "ccai-quest-style";
        style.textContent = css;
        document.head.appendChild(style);
    }

    function buildPanel() {
        const main = document.querySelector(".main");
        const hero = document.querySelector(".hero");
        if (!main || !hero || document.querySelector(".ccai-quest-panel")) return;

        const panel = document.createElement("section");
        panel.className = "ccai-quest-panel";
        panel.innerHTML = `
            <div class="ccai-quest-head">
                <div class="ccai-quest-title">
                    <strong>Career Journey</strong>
                    <span>A subtle motion layer so the app feels active without looking noisy.</span>
                </div>
                <div class="ccai-quest-chip"><span class="dot"></span><span data-quest-status>Quest 1 active</span></div>
            </div>

            <div class="ccai-quest-track">
                <div class="ccai-quest-line"></div>

                <div class="ccai-quest-step active" data-step="0">
                    <div class="ccai-quest-marker"></div>
                    <div class="ccai-quest-content">
                        <strong data-step-title="0">${quests[0].title}</strong>
                        <p data-step-text="0">${quests[0].text}</p>
                    </div>
                </div>

                <div class="ccai-quest-step" data-step="1">
                    <div class="ccai-quest-marker"></div>
                    <div class="ccai-quest-content">
                        <strong data-step-title="1">${quests[1].title}</strong>
                        <p data-step-text="1">${quests[1].text}</p>
                    </div>
                </div>

                <div class="ccai-quest-step" data-step="2">
                    <div class="ccai-quest-marker"></div>
                    <div class="ccai-quest-content">
                        <strong data-step-title="2">${quests[2].title}</strong>
                        <p data-step-text="2">${quests[2].text}</p>
                    </div>
                </div>
            </div>

            <div class="ccai-quest-meter">
                <div class="ccai-quest-meter-top">
                    <strong>Journey progress</strong>
                    <span data-quest-percent>34%</span>
                </div>
                <div class="ccai-quest-bar">
                    <div class="ccai-quest-bar-fill" data-quest-fill style="--w:34%"></div>
                </div>
            </div>

            <div class="ccai-quest-footer">
                <div><strong>Motion style:</strong> subtle and professional</div>
                <div>Built to reduce boredom on open</div>
            </div>

            <div class="ccai-quest-floating" aria-hidden="true"></div>
        `;

        hero.insertAdjacentElement("afterend", panel);
    }

    function readCareerText() {
        const careerInput = document.getElementById("careerInput");
        return String(careerInput?.value || "").trim();
    }

    function readResultScore() {
        try {
            const result = JSON.parse(localStorage.getItem("cc_last_result_v2") || "null");
            const score = Number(result?.score);
            if (Number.isFinite(score)) return Math.max(0, Math.min(100, score));
        } catch {}
        return null;
    }

    function domainHint(career) {
        const text = `${career} ${localStorage.getItem("cc_last_result_v2") || ""}`.toLowerCase();
        if (/(doctor|medical|surgeon|dentist|nurse|pharmacist|physiotherapist)/i.test(text)) return "Medical";
        if (/(ece|eee|mechanical|civil|chemical|aerospace|automobile|engineer)/i.test(text)) return "Engineering";
        if (/(ca|cma|cs|finance|accountant|auditor|tax)/i.test(text)) return "Commerce";
        if (/(law|lawyer|judge|advocate)/i.test(text)) return "Law";
        if (/(pilot|aviation|aircraft)/i.test(text)) return "Aviation";
        if (/(teacher|professor|research|psychologist|counsellor)/i.test(text)) return "Education";
        if (/(business|entrepreneur|startup|founder|marketing|sales)/i.test(text)) return "Business";
        return "General";
    }

    function updatePanel() {
        const panel = document.querySelector(".ccai-quest-panel");
        if (!panel) return;

        const career = readCareerText();
        const score = readResultScore() ?? (career ? Math.min(88, 58 + Math.min(24, career.length)) : 64);
        const percent = Math.max(12, Math.min(96, score));

        const status = panel.querySelector("[data-quest-status]");
        const fill = panel.querySelector("[data-quest-fill]");
        const percentEl = panel.querySelector("[data-quest-percent]");
        const titles = panel.querySelectorAll("[data-step-title]");
        const texts = panel.querySelectorAll("[data-step-text]");
        const steps = panel.querySelectorAll(".ccai-quest-step");

        const domain = domainHint(career);
        const stepIndex = career.length ? (career.length % 3) : 0;

        status.textContent = `${domain} quest active`;
        percentEl.textContent = `${percent}%`;
        fill.style.setProperty("--w", `${percent}%`);

        steps.forEach((step, idx) => {
            step.classList.toggle("active", idx === stepIndex);
        });

        if (domain === "Medical") {
            titles[0].textContent = "Pick the path";
            texts[0].textContent = "Use the right medical roadmap and exam route.";
            titles[1].textContent = "Strengthen base";
            texts[1].textContent = "Focus on biology, revision, and steady practice.";
            titles[2].textContent = "Prepare fully";
            texts[2].textContent = "Turn knowledge into exam readiness and confidence.";
        } else if (domain === "Engineering") {
            titles[0].textContent = "Pick branch";
            texts[0].textContent = "Choose the right engineering direction.";
            titles[1].textContent = "Build fundamentals";
            texts[1].textContent = "Strengthen concepts, tools, and problem solving.";
            titles[2].textContent = "Show proof";
            texts[2].textContent = "Create projects and prepare for placements.";
        } else if (domain === "Commerce") {
            titles[0].textContent = "Choose route";
            texts[0].textContent = "CA, finance, accounting, or analysis.";
            titles[1].textContent = "Practice numbers";
            texts[1].textContent = "Use cases, spreadsheets, and discipline.";
            titles[2].textContent = "Interview ready";
            texts[2].textContent = "Explain your work with clarity and confidence.";
        } else if (domain === "Law") {
            titles[0].textContent = "Enter the field";
            texts[0].textContent = "Read the law path and entrance route.";
            titles[1].textContent = "Train reasoning";
            texts[1].textContent = "Practice reading, summaries, and arguments.";
            titles[2].textContent = "Build confidence";
            texts[2].textContent = "Speak and write with structure and control.";
        } else if (domain === "Aviation") {
            titles[0].textContent = "Check eligibility";
            texts[0].textContent = "Know the requirements before you start.";
            titles[1].textContent = "Train strictly";
            texts[1].textContent = "Work on safety, rules, and discipline.";
            titles[2].textContent = "Fly forward";
            texts[2].textContent = "Prepare for licenses and role progression.";
        } else if (domain === "Education") {
            titles[0].textContent = "Select role";
            texts[0].textContent = "Teacher, research, counselling, or support.";
            titles[1].textContent = "Practice clarity";
            texts[1].textContent = "Explain ideas simply and directly.";
            titles[2].textContent = "Stay consistent";
            texts[2].textContent = "Build long-term trust through discipline.";
        } else if (domain === "Business") {
            titles[0].textContent = "Find demand";
            texts[0].textContent = "Understand people and the market.";
            titles[1].textContent = "Ship work";
            texts[1].textContent = "Turn ideas into action and results.";
            titles[2].textContent = "Grow smart";
            texts[2].textContent = "Track metrics and improve steadily.";
        } else {
            titles[0].textContent = "Choose clearly";
            texts[0].textContent = "Pick one path and stay focused.";
            titles[1].textContent = "Build proof";
            texts[1].textContent = "Create work that shows your skill.";
            titles[2].textContent = "Apply it";
            texts[2].textContent = "Use the roadmap in real life.";
        }
    }

    function boot() {
        injectStyles();
        buildPanel();
        updatePanel();

        let last = "";
        setInterval(() => {
            const now = readCareerText();
            if (now !== last) {
                last = now;
                updatePanel();
            } else {
                updatePanel();
            }
        }, 1800);

        window.addEventListener("focus", updatePanel);
        document.addEventListener("input", (e) => {
            if (e.target && e.target.id === "careerInput") updatePanel();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();