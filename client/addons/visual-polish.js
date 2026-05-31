(() => {
    if (window.__ccai_visual_polish_loaded) return;
    window.__ccai_visual_polish_loaded = true;

    const css = `
        :root{
            --ccai-v-accent:#4f8cff;
            --ccai-v-accent-2:#7aa7ff;
            --ccai-v-soft:rgba(79,140,255,.10);
            --ccai-v-border:rgba(79,140,255,.22);
        }

        .ccai-visual-panel{
            padding:20px;
            display:grid;
            gap:18px;
            overflow:hidden;
            position:relative;
            border:1px solid var(--ccai-v-border);
            background:
                linear-gradient(180deg, rgba(79,140,255,.06), transparent 38%),
                var(--panel);
        }

        .ccai-visual-panel::before{
            content:"";
            position:absolute;
            inset:-1px;
            border-radius:24px;
            pointer-events:none;
            background:linear-gradient(120deg, transparent 0%, rgba(79,140,255,.10) 45%, transparent 100%);
            opacity:.35;
        }

        .ccai-visual-top{
            display:flex;
            align-items:flex-start;
            justify-content:space-between;
            gap:14px;
            flex-wrap:wrap;
        }

        .ccai-visual-title{
            margin:6px 0 0;
            font-size:20px;
            line-height:1.2;
            color:var(--text);
            letter-spacing:-0.02em;
        }

        .ccai-visual-sub{
            margin-top:6px;
            color:var(--muted);
            font-size:13px;
            line-height:1.6;
            max-width:760px;
        }

        .ccai-visual-chip{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:var(--ccai-v-soft);
            border:1px solid var(--ccai-v-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            white-space:nowrap;
        }

        .ccai-visual-chip strong{
            color:var(--ccai-v-accent-2);
        }

        .ccai-visual-body{
            display:grid;
            grid-template-columns:240px 1fr;
            gap:18px;
            align-items:center;
        }

        .ccai-ring-wrap{
            display:flex;
            align-items:center;
            justify-content:center;
        }

        .ccai-ring{
            --p:72;
            width:180px;
            aspect-ratio:1/1;
            border-radius:50%;
            display:grid;
            place-items:center;
            background:
                radial-gradient(circle at center, var(--panel) 53%, transparent 54%),
                conic-gradient(var(--ccai-v-accent) calc(var(--p) * 1%), rgba(255,255,255,.10) 0);
            box-shadow:0 10px 30px rgba(0,0,0,.14);
            position:relative;
            animation:ccaiSoftFloat 4.8s ease-in-out infinite;
        }

        .ccai-ring::after{
            content:"";
            position:absolute;
            inset:10px;
            border-radius:50%;
            border:1px solid rgba(255,255,255,.05);
        }

        .ccai-ring-core{
            width:118px;
            height:118px;
            border-radius:50%;
            display:flex;
            flex-direction:column;
            align-items:center;
            justify-content:center;
            gap:4px;
            background:var(--panel2);
            border:1px solid var(--border);
            text-align:center;
        }

        .ccai-ring-score{
            font-size:30px;
            font-weight:900;
            letter-spacing:-0.04em;
            color:var(--text);
        }

        .ccai-ring-label{
            font-size:12px;
            color:var(--muted);
            font-weight:700;
            text-transform:uppercase;
            letter-spacing:.08em;
        }

        .ccai-visual-meta{
            display:grid;
            gap:14px;
        }

        .ccai-visual-grid{
            display:grid;
            grid-template-columns:repeat(3, minmax(0, 1fr));
            gap:12px;
        }

        .ccai-mini-card{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
            min-height:92px;
            display:flex;
            flex-direction:column;
            justify-content:space-between;
        }

        .ccai-mini-card span{
            color:var(--muted);
            font-size:12px;
            font-weight:700;
        }

        .ccai-mini-card strong{
            color:var(--text);
            font-size:16px;
            line-height:1.25;
            letter-spacing:-0.02em;
        }

        .ccai-track{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
            display:grid;
            gap:12px;
        }

        .ccai-track-head{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-track-head strong{
            color:var(--text);
            font-size:15px;
        }

        .ccai-track-head span{
            color:var(--muted);
            font-size:12px;
        }

        .ccai-bars{
            display:grid;
            gap:10px;
        }

        .ccai-bar{
            display:grid;
            gap:6px;
        }

        .ccai-bar-row{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            font-size:12px;
            color:var(--muted);
            font-weight:700;
        }

        .ccai-bar-track{
            height:10px;
            border-radius:999px;
            background:rgba(255,255,255,.04);
            border:1px solid var(--border);
            overflow:hidden;
        }

        .ccai-bar-fill{
            height:100%;
            width:var(--w, 50%);
            border-radius:inherit;
            background:linear-gradient(90deg, var(--ccai-v-accent) 0%, var(--ccai-v-accent-2) 100%);
            position:relative;
            animation:ccaiBarGlow 2.8s ease-in-out infinite;
        }

        .ccai-bar-fill::after{
            content:"";
            position:absolute;
            inset:0;
            background:linear-gradient(90deg, transparent, rgba(255,255,255,.24), transparent);
            transform:translateX(-100%);
            animation:ccaiShine 3.6s ease-in-out infinite;
        }

        .ccai-steps{
            display:grid;
            grid-template-columns:repeat(3, minmax(0, 1fr));
            gap:12px;
        }

        .ccai-step{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
            display:flex;
            gap:10px;
            align-items:flex-start;
            min-height:98px;
        }

        .ccai-step-dot{
            width:12px;
            height:12px;
            border-radius:50%;
            margin-top:4px;
            background:rgba(255,255,255,.18);
            box-shadow:0 0 0 0 rgba(79,140,255,.38);
            flex:0 0 auto;
        }

        .ccai-step.active .ccai-step-dot{
            background:var(--ccai-v-accent);
            animation:ccaiPulse 2.2s ease-in-out infinite;
        }

        .ccai-step strong{
            display:block;
            color:var(--text);
            font-size:14px;
            margin-bottom:4px;
        }

        .ccai-step p{
            margin:0;
            color:var(--muted);
            font-size:13px;
            line-height:1.55;
        }

        .ccai-domain-badge{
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
        }

        .ccai-domain-badge .icon{
            color:var(--ccai-v-accent-2);
        }

        @keyframes ccaiSoftFloat{
            0%,100%{ transform:translateY(0); }
            50%{ transform:translateY(-3px); }
        }

        @keyframes ccaiPulse{
            0%,100%{ box-shadow:0 0 0 0 rgba(79,140,255,.34); }
            50%{ box-shadow:0 0 0 8px rgba(79,140,255,0); }
        }

        @keyframes ccaiShine{
            0%{ transform:translateX(-100%); }
            55%{ transform:translateX(100%); }
            100%{ transform:translateX(100%); }
        }

        @keyframes ccaiBarGlow{
            0%,100%{ filter:saturate(1); opacity:.96; }
            50%{ filter:saturate(1.15); opacity:1; }
        }

        @media (max-width: 980px){
            .ccai-visual-body{
                grid-template-columns:1fr;
            }

            .ccai-visual-grid,
            .ccai-steps{
                grid-template-columns:1fr;
            }

            .ccai-ring{
                width:160px;
            }
        }
    `;

    const domainMap = [
        {
            re: /(doctor|medical|surgeon|dentist|nurse|pharmacist|physiotherapist|radiologist|pediatrician|cardiologist|neurologist|psychiatrist|gynecologist|pathologist)/i,
            label: "Medical",
            icon: "✚",
            accent: ["Patient care", "Licensing", "Clinical skill"],
            steps: [
                "Build science basics first.",
                "Add practical exposure and revision.",
                "Prepare for exams and specialization."
            ]
        },
        {
            re: /(ece|eee|mechanical|civil|chemical|aerospace|automobile|engineer|engineering|industrial|production|instrumentation|mechatronics|petroleum|mining|metallurgical)/i,
            label: "Engineering",
            icon: "⌁",
            accent: ["Core concepts", "Tools", "Design"],
            steps: [
                "Strengthen branch fundamentals.",
                "Use tools and real projects.",
                "Prepare for internships and interviews."
            ]
        },
        {
            re: /(ca\b|cma\b|cs\b|accountant|auditor|finance|financial analyst|investment banker|portfolio manager|wealth manager|tax consultant|stock trader)/i,
            label: "Commerce & Finance",
            icon: "₹",
            accent: ["Accounting", "Analysis", "Compliance"],
            steps: [
                "Learn accounting and spreadsheet work.",
                "Practice numbers with case studies.",
                "Prepare role-specific interview answers."
            ]
        },
        {
            re: /(business|entrepreneur|startup|founder|sales|marketing|manager|operations)/i,
            label: "Business",
            icon: "◫",
            accent: ["Strategy", "Execution", "Growth"],
            steps: [
                "Understand customers and market fit.",
                "Work on execution discipline.",
                "Build proof of business thinking."
            ]
        },
        {
            re: /(law|lawyer|judge|advocate|legal|public prosecutor)/i,
            label: "Law",
            icon: "⚖",
            accent: ["Reading", "Reasoning", "Writing"],
            steps: [
                "Read cases and write summaries.",
                "Practice argument structure.",
                "Build speaking confidence."
            ]
        },
        {
            re: /(pilot|aviation|cabin crew|air traffic controller|airport|aircraft)/i,
            label: "Aviation",
            icon: "✈",
            accent: ["Safety", "Discipline", "Communication"],
            steps: [
                "Study rules and eligibility.",
                "Train with strict discipline.",
                "Prepare for certifications."
            ]
        },
        {
            re: /(designer|ui|ux|graphic|content creator|journalist|editor|video editor|cinematographer|actor|singer|music|creative)/i,
            label: "Creative",
            icon: "◌",
            accent: ["Portfolio", "Taste", "Presentation"],
            steps: [
                "Build one strong sample project.",
                "Keep the portfolio clean.",
                "Explain your creative decisions."
            ]
        },
        {
            re: /(teacher|professor|research|psychologist|counsellor|counselor|social worker|education)/i,
            label: "Education & Human Services",
            icon: "▣",
            accent: ["Empathy", "Research", "Communication"],
            steps: [
                "Build subject depth.",
                "Practice clear explanation.",
                "Keep work consistent and human."
            ]
        },
        {
            re: /(farmer|agricultural|environment|sustainability|climate|solar|wind energy)/i,
            label: "Agriculture & Environment",
            icon: "◔",
            accent: ["Field work", "Science", "Sustainability"],
            steps: [
                "Read practical reports.",
                "Track field observations.",
                "Build one real-world project."
            ]
        }
    ];

    function injectStyles() {
        if (document.getElementById("ccai-visual-style")) return;
        const style = document.createElement("style");
        style.id = "ccai-visual-style";
        style.textContent = css;
        document.head.appendChild(style);
    }

    function getResult() {
        try {
            return JSON.parse(localStorage.getItem("cc_last_result_v2") || "null");
        } catch {
            return null;
        }
    }

    function getCareerText() {
        const input = document.getElementById("careerInput");
        return String(input?.value || "").trim();
    }

    function detectDomain(text) {
        const hay = `${text} ${(getResult()?.title || "")}`.trim();
        return domainMap.find((x) => x.re.test(hay)) || {
            label: "General",
            icon: "◆",
            accent: ["Clarity", "Consistency", "Proof"],
            steps: [
                "Pick one clear direction.",
                "Build one useful project.",
                "Track progress every week."
            ]
        };
    }

    function scoreValue(result, text) {
        if (result && Number.isFinite(Number(result.score))) return Math.max(0, Math.min(100, Number(result.score)));
        const base = text.length ? 64 : 58;
        return base;
    }

    function buildPanel() {
        const main = document.querySelector(".main");
        const hero = document.querySelector(".hero");
        if (!main || !hero || document.querySelector(".ccai-visual-panel")) return;

        const panel = document.createElement("section");
        panel.className = "card ccai-visual-panel";
        panel.innerHTML = `
            <div class="ccai-visual-top">
                <div>
                    <div class="eyebrow">Career snapshot</div>
                    <h3 class="ccai-visual-title" data-ccai-title>One glance summary</h3>
                    <div class="ccai-visual-sub" data-ccai-sub>
                        A small visual layer to reduce text walls and keep the screen calm, readable, and mature.
                    </div>
                </div>
                <div class="ccai-domain-badge"><span class="icon" data-ccai-icon>◆</span><span data-ccai-domain>General</span></div>
            </div>

            <div class="ccai-visual-body">
                <div class="ccai-ring-wrap">
                    <div class="ccai-ring" data-ccai-ring style="--p:72">
                        <div class="ccai-ring-core">
                            <div class="ccai-ring-score" data-ccai-score>72</div>
                            <div class="ccai-ring-label">Readiness</div>
                        </div>
                    </div>
                </div>

                <div class="ccai-visual-meta">
                    <div class="ccai-visual-grid">
                        <div class="ccai-mini-card">
                            <span>Domain</span>
                            <strong data-ccai-mini-domain>General</strong>
                        </div>
                        <div class="ccai-mini-card">
                            <span>Focus</span>
                            <strong data-ccai-mini-focus>Clarity first</strong>
                        </div>
                        <div class="ccai-mini-card">
                            <span>Mode</span>
                            <strong data-ccai-mini-mode>Roadmap</strong>
                        </div>
                    </div>

                    <div class="ccai-track">
                        <div class="ccai-track-head">
                            <strong>Career direction</strong>
                            <span data-ccai-track-note>Balanced and practical</span>
                        </div>
                        <div class="ccai-bars">
                            <div class="ccai-bar">
                                <div class="ccai-bar-row"><span>Skill depth</span><span data-ccai-skill>68%</span></div>
                                <div class="ccai-bar-track"><div class="ccai-bar-fill" data-ccai-skill-fill style="--w:68%"></div></div>
                            </div>
                            <div class="ccai-bar">
                                <div class="ccai-bar-row"><span>Consistency</span><span data-ccai-consistency>72%</span></div>
                                <div class="ccai-bar-track"><div class="ccai-bar-fill" data-ccai-consistency-fill style="--w:72%"></div></div>
                            </div>
                            <div class="ccai-bar">
                                <div class="ccai-bar-row"><span>Portfolio proof</span><span data-ccai-proof>64%</span></div>
                                <div class="ccai-bar-track"><div class="ccai-bar-fill" data-ccai-proof-fill style="--w:64%"></div></div>
                            </div>
                        </div>
                    </div>

                    <div class="ccai-steps">
                        <div class="ccai-step active">
                            <div class="ccai-step-dot"></div>
                            <div>
                                <strong data-ccai-step-1-title>Now</strong>
                                <p data-ccai-step-1>Pick a clear direction.</p>
                            </div>
                        </div>
                        <div class="ccai-step">
                            <div class="ccai-step-dot"></div>
                            <div>
                                <strong data-ccai-step-2-title>Next</strong>
                                <p data-ccai-step-2>Build focused skill depth.</p>
                            </div>
                        </div>
                        <div class="ccai-step">
                            <div class="ccai-step-dot"></div>
                            <div>
                                <strong data-ccai-step-3-title>Then</strong>
                                <p data-ccai-step-3>Turn learning into proof.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        hero.insertAdjacentElement("afterend", panel);
    }

    function updatePanel() {
        const panel = document.querySelector(".ccai-visual-panel");
        if (!panel) return;

        const result = getResult();
        const text = `${getCareerText()} ${result?.title || ""}`.trim();
        const domain = detectDomain(text);
        const score = scoreValue(result, text);

        const title = panel.querySelector("[data-ccai-title]");
        const sub = panel.querySelector("[data-ccai-sub]");
        const icon = panel.querySelector("[data-ccai-icon]");
        const domainLabel = panel.querySelector("[data-ccai-domain]");
        const miniDomain = panel.querySelector("[data-ccai-mini-domain]");
        const miniFocus = panel.querySelector("[data-ccai-mini-focus]");
        const miniMode = panel.querySelector("[data-ccai-mini-mode]");
        const trackNote = panel.querySelector("[data-ccai-track-note]");
        const scoreEl = panel.querySelector("[data-ccai-score]");
        const ring = panel.querySelector("[data-ccai-ring]");
        const skillFill = panel.querySelector("[data-ccai-skill-fill]");
        const consistencyFill = panel.querySelector("[data-ccai-consistency-fill]");
        const proofFill = panel.querySelector("[data-ccai-proof-fill]");
        const skillTxt = panel.querySelector("[data-ccai-skill]");
        const consistencyTxt = panel.querySelector("[data-ccai-consistency]");
        const proofTxt = panel.querySelector("[data-ccai-proof]");
        const step1 = panel.querySelector("[data-ccai-step-1]");
        const step2 = panel.querySelector("[data-ccai-step-2]");
        const step3 = panel.querySelector("[data-ccai-step-3]");
        const step1t = panel.querySelector("[data-ccai-step-1-title]");
        const step2t = panel.querySelector("[data-ccai-step-2-title]");
        const step3t = panel.querySelector("[data-ccai-step-3-title]");

        const focusText = result?.summary ? "Career summary loaded" : "Clarity first";
        const modeInput = localStorage.getItem("cc_mode_v2") || "roadmap";

        title.textContent = result?.title || (text ? `${text} snapshot` : "One glance summary");
        sub.textContent = result?.summary || "A calm visual overview of your selected career path.";
        icon.textContent = domain.icon;
        domainLabel.textContent = domain.label;
        miniDomain.textContent = domain.label;
        miniFocus.textContent = focusText;
        miniMode.textContent = String(modeInput).replace(/^./, (m) => m.toUpperCase());
        trackNote.textContent = score >= 80 ? "Strong direction" : score >= 65 ? "Balanced direction" : "Needs more clarity";
        scoreEl.textContent = String(score);
        ring.style.setProperty("--p", `${score}`);
        skillTxt.textContent = `${Math.max(40, Math.min(98, score - 2))}%`;
        consistencyTxt.textContent = `${Math.max(44, Math.min(98, score + 4))}%`;
        proofTxt.textContent = `${Math.max(36, Math.min(96, score - 8))}%`;
        skillFill.style.setProperty("--w", `${Math.max(40, Math.min(98, score - 2))}%`);
        consistencyFill.style.setProperty("--w", `${Math.max(44, Math.min(98, score + 4))}%`);
        proofFill.style.setProperty("--w", `${Math.max(36, Math.min(96, score - 8))}%`);

        step1t.textContent = result?.roadmap?.[0]?.title || "Now";
        step2t.textContent = result?.roadmap?.[1]?.title || "Next";
        step3t.textContent = result?.roadmap?.[2]?.title || "Then";

        step1.textContent = domain.steps[0];
        step2.textContent = domain.steps[1];
        step3.textContent = domain.steps[2];
    }

    function boot() {
        injectStyles();
        buildPanel();
        updatePanel();

        window.addEventListener("focus", updatePanel);
        document.addEventListener("input", (e) => {
            if (e.target && e.target.id === "careerInput") updatePanel();
        });

        setInterval(updatePanel, 1000);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();