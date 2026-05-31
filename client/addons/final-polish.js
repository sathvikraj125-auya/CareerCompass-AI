(() => {
    if (window.__ccai_final_polish_loaded) return;
    window.__ccai_final_polish_loaded = true;

    const css = `
        :root{
            --ccai-final-accent:#4f8cff;
            --ccai-final-accent-2:#7aa7ff;
            --ccai-final-soft:rgba(79,140,255,.10);
            --ccai-final-border:rgba(79,140,255,.22);
        }

        body.light{
            --text:#0f172a !important;
            --muted:#475569 !important;
        }

        body.light .hero-text,
        body.light .result-summary,
        body.light .sidebar-note,
        body.light .stack-meta,
        body.light .stack-text,
        body.light .bullet-list li,
        body.light .brand-tag,
        body.light .ccai-mini-help,
        body.light .ccai-brand-mini,
        body.light .ccai-brand-sidebar-flag,
        body.light .ccai-brand-footer,
        body.light .ccai-visual-sub,
        body.light .ccai-mini-card span,
        body.light .ccai-track-head span,
        body.light .ccai-step p,
        body.light .ccai-domain-badge{
            color:#475569 !important;
        }

        body.light .hero h1,
        body.light .brand-name,
        body.light .stack-title,
        body.light .metric strong,
        body.light .hero-stats .stat strong,
        body.light .card-title-row h3,
        body.light .ccai-visual-title,
        body.light .ccai-ring-score{
            color:#0f172a !important;
        }

        body.light .eyebrow,
        body.light .section-title{
            color:#2563eb !important;
        }

        .ccai-final-panel{
            position:relative;
            overflow:hidden;
            animation:ccaiFadeUp .38s ease both;
        }

        .ccai-final-panel::before{
            content:"";
            position:absolute;
            inset:0;
            pointer-events:none;
            background:linear-gradient(120deg, transparent 0%, rgba(79,140,255,.08) 46%, transparent 100%);
            opacity:.30;
        }

        .ccai-final-chip{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:var(--ccai-final-soft);
            border:1px solid var(--ccai-final-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            line-height:1;
        }

        .ccai-final-chip strong{
            color:var(--ccai-final-accent-2);
        }

        .ccai-final-footer{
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
            animation:ccaiFadeUp .42s ease both;
        }

        .ccai-final-footer strong{
            color:var(--text);
        }

        .ccai-final-credits{
            display:grid;
            gap:8px;
            margin-top:auto;
            padding-top:8px;
        }

        .ccai-final-credits .ccai-final-chip{
            width:fit-content;
        }

        .ccai-final-breathe{
            animation:ccaiSoftBreathe 4.8s ease-in-out infinite;
        }

        .ccai-final-rise{
            animation:ccaiFadeUp .35s ease both;
        }

        .ccai-final-glowline{
            height:1px;
            width:100%;
            background:linear-gradient(90deg, transparent, rgba(79,140,255,.34), transparent);
            margin:14px 0;
        }

        .ccai-final-compact{
            letter-spacing:-0.01em;
        }

        .ccai-final-accent-border{
            border-color:rgba(79,140,255,.22) !important;
        }

        .ccai-final-accent-border:hover{
            border-color:rgba(79,140,255,.34) !important;
        }

        .ccai-final-muted-strong{
            color:var(--text) !important;
            font-weight:700;
        }

        .ccai-final-top-credit{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:12px;
            flex-wrap:wrap;
            margin:12px 0 0;
        }

        .ccai-final-top-credit .left,
        .ccai-final-top-credit .right{
            display:flex;
            align-items:center;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-final-badge{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:7px 11px;
            border-radius:999px;
            background:rgba(79,140,255,.10);
            border:1px solid rgba(79,140,255,.22);
            color:var(--text);
            font-size:12px;
            font-weight:800;
        }

        .ccai-final-badge strong{
            color:var(--ccai-final-accent);
        }

        @keyframes ccaiFadeUp{
            from{
                opacity:0;
                transform:translateY(8px);
            }
            to{
                opacity:1;
                transform:translateY(0);
            }
        }

        @keyframes ccaiSoftBreathe{
            0%,100%{ transform:translateY(0); }
            50%{ transform:translateY(-2px); }
        }

        @media (prefers-reduced-motion: reduce){
            .ccai-final-panel,
            .ccai-final-footer,
            .ccai-final-breathe,
            .ccai-final-rise{
                animation:none !important;
            }
        }
    `;

    const addStyles = () => {
        if (document.getElementById("ccai-final-style")) return;
        const style = document.createElement("style");
        style.id = "ccai-final-style";
        style.textContent = css;
        document.head.appendChild(style);
    };

    const addSidebarCredits = () => {
        const sidebar = document.querySelector(".sidebar");
        if (!sidebar || sidebar.querySelector(".ccai-final-credits")) return;

        const credits = document.createElement("div");
        credits.className = "ccai-final-credits";
        credits.innerHTML = `
            <div class="ccai-final-glowline"></div>
            <div class="ccai-final-chip"><strong>Made in India</strong> by Sathvik Raj</div>
            <div class="ccai-final-chip">This AI is made by Sathvik Raj</div>
        `;
        sidebar.appendChild(credits);
    };

    const addMainFooter = () => {
        const resultWrap = document.querySelector("#resultWrap");
        if (!resultWrap || resultWrap.querySelector(".ccai-final-footer")) return;

        const footer = document.createElement("div");
        footer.className = "ccai-final-footer";
        footer.innerHTML = `
            <div><strong>Made in India by Sathvik Raj</strong></div>
            <div>This AI is made by Sathvik Raj</div>
        `;
        resultWrap.appendChild(footer);
    };

    const addTopCredit = () => {
        const heroLeft = document.querySelector(".hero-left");
        if (!heroLeft || heroLeft.querySelector(".ccai-final-top-credit")) return;

        const box = document.createElement("div");
        box.className = "ccai-final-top-credit";
        box.innerHTML = `
            <div class="left">
                <span class="ccai-final-badge"><strong>Made in India</strong> by Sathvik Raj</span>
            </div>
            <div class="right">
                <span class="ccai-final-badge">This AI is made by Sathvik Raj</span>
            </div>
        `;
        heroLeft.appendChild(box);
    };

    const addMotionClasses = () => {
        document.querySelectorAll(
            ".hero, .form-card, .result-head, .ccai-visual-panel, .content-card, .sidebar-section, .brand-card, .metric, .stack-item, .quick-card"
        ).forEach((el) => {
            el.classList.add("ccai-final-panel", "ccai-final-accent-border");
        });

        document.querySelectorAll(".hero h1, .card-title-row h3, .section-title, .eyebrow, .brand-name").forEach((el) => {
            el.classList.add("ccai-final-compact");
        });

        document.querySelectorAll(".hero-stats .stat, .metric, .stack-item, .quick-card").forEach((el) => {
            el.classList.add("ccai-final-rise");
        });

        document.querySelectorAll(".ccai-ring, .ccai-step.active, .primary-btn").forEach((el) => {
            el.classList.add("ccai-final-breathe");
        });
    };

    const fixLightModeContrast = () => {
        document.querySelectorAll(
            ".hero-text, .result-summary, .sidebar-note, .stack-meta, .stack-text, .bullet-list li, .brand-tag, .ccai-mini-help, .ccai-brand-mini, .ccai-brand-sidebar-flag, .ccai-brand-footer, .ccai-visual-sub, .ccai-mini-card span, .ccai-track-head span, .ccai-step p, .ccai-domain-badge"
        ).forEach((el) => {
            if (!el.style.color) return;
        });
    };

    const boot = () => {
        addStyles();
        addTopCredit();
        addSidebarCredits();
        addMainFooter();
        addMotionClasses();
        fixLightModeContrast();

        document.addEventListener("themechange", () => {
            addTopCredit();
            addSidebarCredits();
            addMainFooter();
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();