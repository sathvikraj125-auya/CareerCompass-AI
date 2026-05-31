(() => {
    if (window.__ccai_launch_polish_loaded) return;
    window.__ccai_launch_polish_loaded = true;

    const css = `
        :root{
            --ccai-accent:#3b82f6;
            --ccai-accent-2:#60a5fa;
            --ccai-accent-soft:rgba(59,130,246,.12);
            --ccai-accent-border:rgba(59,130,246,.24);
        }

        .ccai-launch-badge{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:var(--ccai-accent-soft);
            border:1px solid var(--ccai-accent-border);
            color:var(--text);
            font-size:12px;
            font-weight:700;
            letter-spacing:.02em;
        }

        .ccai-launch-badge strong{
            color:var(--ccai-accent-2);
            font-weight:800;
        }

        .ccai-launch-note{
            margin-top:10px;
            padding:12px 14px;
            border-radius:16px;
            background:rgba(255,255,255,.02);
            border:1px solid var(--border);
            color:var(--muted);
            font-size:13px;
            line-height:1.6;
        }

        .hero h1,
        .section-title,
        .card-title-row h3,
        .brand-name{
            color:var(--text);
        }

        .hero .eyebrow,
        .section-title{
            color:var(--ccai-accent-2);
        }

        .card,
        .sidebar,
        .sidebar-section,
        .brand-card,
        .content-card,
        .form-card,
        .result-head,
        .metric,
        .stack-item{
            box-shadow:none !important;
        }

        .card,
        .sidebar,
        .sidebar-section,
        .brand-card,
        .content-card,
        .form-card,
        .result-head,
        .metric,
        .stack-item,
        .quick-card{
            transition:background .18s ease, border-color .18s ease, transform .18s ease;
        }

        .card:hover,
        .sidebar-section:hover,
        .brand-card:hover,
        .metric:hover,
        .stack-item:hover,
        .quick-card:hover{
            border-color:rgba(96,165,250,.28);
        }

        .stack-item:hover{
            transform:translateY(-1px);
        }

        .quick-card{
            text-align:left;
        }

        .ccai-top-strip{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:12px;
            padding:14px 18px;
            margin-bottom:18px;
            border-radius:20px;
            background:var(--panel);
            border:1px solid var(--border);
        }

        .ccai-top-strip .left,
        .ccai-top-strip .right{
            display:flex;
            align-items:center;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-top-strip .title{
            font-weight:800;
            color:var(--text);
        }

        .ccai-top-strip .sub{
            color:var(--muted);
            font-size:13px;
        }

        .ccai-section-divider{
            display:flex;
            align-items:center;
            gap:10px;
            margin:14px 0 10px;
            color:var(--muted);
            font-size:12px;
            text-transform:uppercase;
            letter-spacing:.08em;
            font-weight:800;
        }

        .ccai-section-divider::before,
        .ccai-section-divider::after{
            content:"";
            flex:1;
            height:1px;
            background:var(--border);
        }

        .ccai-soft-header{
            padding:12px 14px;
            border-radius:16px;
            background:rgba(59,130,246,.08);
            border:1px solid rgba(59,130,246,.16);
            color:var(--text);
        }

        .ccai-soft-header .muted{
            color:var(--muted);
            font-size:13px;
            margin-top:4px;
        }

        .ccai-kpi-row{
            display:grid;
            grid-template-columns:repeat(4, minmax(0, 1fr));
            gap:10px;
            margin-top:14px;
        }

        .ccai-kpi{
            padding:14px;
            border-radius:18px;
            background:var(--panel2);
            border:1px solid var(--border);
        }

        .ccai-kpi .label{
            color:var(--muted);
            font-size:12px;
            margin-bottom:8px;
        }

        .ccai-kpi .value{
            font-size:18px;
            font-weight:800;
            color:var(--text);
        }

        .ccai-empty-state{
            padding:18px;
            border-radius:18px;
            border:1px dashed var(--border);
            background:rgba(255,255,255,.02);
            color:var(--muted);
            line-height:1.7;
        }

        .ccai-sticky-result .result-head{
            position:sticky;
            top:14px;
            z-index:5;
            backdrop-filter:blur(14px);
        }

        .ccai-focus-field{
            border-color:rgba(96,165,250,.42) !important;
            box-shadow:0 0 0 3px rgba(59,130,246,.08);
        }

        .ccai-mini-help{
            margin-top:8px;
            font-size:12px;
            color:var(--muted);
        }

        .ccai-footer-bar{
            margin-top:18px;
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
        }

        .ccai-footer-bar strong{
            color:var(--text);
        }

        @media (max-width: 900px){
            .ccai-kpi-row{
                grid-template-columns:repeat(2, minmax(0, 1fr));
            }

            .ccai-top-strip{
                flex-direction:column;
                align-items:flex-start;
            }
        }

        @media (max-width: 600px){
            .ccai-kpi-row{
                grid-template-columns:1fr;
            }
        }
    `;

    function addStyles() {
        const style = document.createElement("style");
        style.textContent = css;
        document.head.appendChild(style);
    }

    function addTopStrip() {
        const main = document.querySelector(".main");
        if (!main || document.querySelector(".ccai-top-strip")) return;

        const strip = document.createElement("div");
        strip.className = "ccai-top-strip";
        strip.innerHTML = `
            <div class="left">
                <span class="ccai-launch-badge"><strong>Launch Ready</strong> Clean professional UI</span>
                <div>
                    <div class="title">CareerCompass AI</div>
                    <div class="sub">Clear, structured, and dignity-first presentation.</div>
                </div>
            </div>
            <div class="right">
                <span class="ccai-launch-badge">500+ careers</span>
                <span class="ccai-launch-badge">Domain based</span>
                <span class="ccai-launch-badge">Minimal design</span>
            </div>
        `;

        main.insertBefore(strip, main.firstChild);
    }

    function addSectionDividers() {
        document.querySelectorAll(".content-card").forEach((card) => {
            if (card.querySelector(".ccai-section-divider")) return;

            const title = card.querySelector(".card-title-row h3");
            if (!title) return;

            const divider = document.createElement("div");
            divider.className = "ccai-section-divider";
            divider.textContent = title.textContent.trim();
            title.parentElement.insertAdjacentElement("afterend", divider);
        });
    }

    function addHeroNote() {
        const hero = document.querySelector(".hero-left");
        if (!hero || document.querySelector(".ccai-launch-note")) return;

        const note = document.createElement("div");
        note.className = "ccai-launch-note";
        note.textContent =
            "Built for clean career planning. No flashy clutter. Only clear guidance, readable sections, and professional presentation.";

        hero.appendChild(note);
    }

    function addKpiRow() {
        const hero = document.querySelector(".hero");
        if (!hero || document.querySelector(".ccai-kpi-row")) return;

        const row = document.createElement("div");
        row.className = "ccai-kpi-row";
        row.innerHTML = `
            <div class="ccai-kpi">
                <div class="label">Focus</div>
                <div class="value">Clear roadmap</div>
            </div>
            <div class="ccai-kpi">
                <div class="label">Design</div>
                <div class="value">Professional</div>
            </div>
            <div class="ccai-kpi">
                <div class="label">Coverage</div>
                <div class="value">Multi-career</div>
            </div>
            <div class="ccai-kpi">
                <div class="label">Tone</div>
                <div class="value">Dignified</div>
            </div>
        `;

        hero.insertAdjacentElement("afterend", row);
    }

    function addEmptyStates() {
        const boxes = [
            ["#roadmapList", "Roadmap will appear here after generation."],
            ["#skillsList", "Skills will be shown here in a clean, easy-to-scan format."],
            ["#projectsList", "Projects appear here to help you build proof of work."],
            ["#salaryList", "Salary progression appears here once a roadmap is generated."],
            ["#resourcesList", "Resources appear here with practical references."],
            ["#mistakesList", "Common mistakes will appear here so you can avoid them."],
            ["#interviewList", "Interview questions will appear here for practice."],
            ["#routineList", "Daily routine suggestions appear here for consistency."],
            ["#nextStepsList", "Next steps appear here so you know what to do immediately."]
        ];

        boxes.forEach(([sel, text]) => {
            const el = document.querySelector(sel);
            if (!el || el.querySelector(".ccai-empty-state")) return;

            const box = document.createElement("div");
            box.className = "ccai-empty-state";
            box.textContent = text;
            el.appendChild(box);
        });
    }

    function addFooterBar() {
        const resultWrap = document.querySelector("#resultWrap");
        if (!resultWrap || document.querySelector(".ccai-footer-bar")) return;

        const footer = document.createElement("div");
        footer.className = "ccai-footer-bar";
        footer.innerHTML = `
            <div><strong>CareerCompass AI</strong> is designed to be clean, readable, and useful.</div>
            <div>Tip: use the left sidebar for search, saved roadmaps, and comparison.</div>
        `;
        resultWrap.appendChild(footer);
    }

    function addFocusFieldStyles() {
        document.querySelectorAll("input, select").forEach((el) => {
            el.addEventListener("focus", () => el.classList.add("ccai-focus-field"));
            el.addEventListener("blur", () => el.classList.remove("ccai-focus-field"));
        });
    }

    function addStickyResultClass() {
        const resultWrap = document.querySelector("#resultWrap");
        if (resultWrap) resultWrap.classList.add("ccai-sticky-result");
    }

    function addLaunchHintNearGenerate() {
        const btn = document.querySelector("#generateBtn");
        if (!btn || document.querySelector(".ccai-mini-help")) return;

        const hint = document.createElement("div");
        hint.className = "ccai-mini-help";
        hint.textContent = "Press Enter to generate faster. Keep your inputs simple and specific.";

        btn.parentElement.appendChild(hint);
    }

    function addProfessionalPolish() {
        addStyles();
        addTopStrip();
        addHeroNote();
        addKpiRow();
        addSectionDividers();
        addEmptyStates();
        addFooterBar();
        addFocusFieldStyles();
        addStickyResultClass();
        addLaunchHintNearGenerate();
    }

    function onReady() {
        addProfessionalPolish();

        const observer = new MutationObserver(() => {
            addSectionDividers();
            addEmptyStates();
            addFooterBar();
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", onReady, { once: true });
    } else {
        onReady();
    }
})();