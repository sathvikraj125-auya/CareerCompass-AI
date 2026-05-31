(() => {
    if (window.__ccai_pro_ui_loaded) return;
    window.__ccai_pro_ui_loaded = true;

    const css = `
        :root{
            --ccai-accent:#4f8cff;
            --ccai-accent-2:#7aa7ff;
            --ccai-accent-soft:rgba(79,140,255,.10);
            --ccai-accent-border:rgba(79,140,255,.24);
        }

        body{
            background:
                radial-gradient(circle at top left, rgba(79,140,255,.16), transparent 26%),
                radial-gradient(circle at top right, rgba(34,197,94,.08), transparent 20%),
                linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%);
        }

        body::before{
            content:"";
            position:fixed;
            inset:0;
            pointer-events:none;
            background:
                linear-gradient(120deg, rgba(255,255,255,.02), transparent 32%, rgba(255,255,255,.015) 68%, transparent);
            opacity:.55;
            z-index:0;
        }

        .app-shell,
        .sidebar,
        .main{
            position:relative;
            z-index:1;
        }

        .hero{
            position:relative;
            overflow:hidden;
            border-left:4px solid var(--ccai-accent);
            background:
                linear-gradient(180deg, rgba(79,140,255,.07), transparent 36%),
                rgba(17,24,39,.84);
        }

        body.light .hero{
            background:
                linear-gradient(180deg, rgba(37,99,235,.06), transparent 36%),
                rgba(255,255,255,.92);
        }

        .hero h1{
            letter-spacing:-0.03em;
            color:var(--text);
        }

        .eyebrow,
        .section-title,
        .card-title-row h3{
            color:var(--ccai-accent-2) !important;
        }

        .card,
        .sidebar,
        .sidebar-section,
        .brand-card,
        .form-card,
        .result-head,
        .content-card,
        .metric,
        .stack-item,
        .quick-card{
            border-color:rgba(79,140,255,.18) !important;
            box-shadow:0 18px 36px rgba(0,0,0,.18) !important;
        }

        .card:hover,
        .sidebar-section:hover,
        .brand-card:hover,
        .metric:hover,
        .stack-item:hover,
        .quick-card:hover{
            border-color:rgba(79,140,255,.34) !important;
        }

        .primary-btn{
            background:linear-gradient(135deg, var(--ccai-accent) 0%, var(--ccai-accent-2) 100%) !important;
            box-shadow:0 10px 24px rgba(79,140,255,.20);
        }

        .primary-btn:hover{
            box-shadow:0 14px 28px rgba(79,140,255,.26);
        }

        .mode-btn.active{
            background:linear-gradient(135deg, rgba(79,140,255,1) 0%, rgba(74,222,128,.75) 100%) !important;
            border-color:transparent !important;
        }

        .ghost-btn{
            background:rgba(255,255,255,.03);
        }

        .stack-item{
            background:
                linear-gradient(180deg, rgba(79,140,255,.05), transparent 34%),
                var(--panel2);
        }

        .metric{
            background:
                linear-gradient(180deg, rgba(79,140,255,.05), transparent 34%),
                var(--panel2);
        }

        .chip{
            border-color:rgba(79,140,255,.18);
        }

        .chip.high{
            background:rgba(79,140,255,.12);
            border-color:rgba(79,140,255,.30);
        }

        .chip.medium{
            background:rgba(245,158,11,.12);
            border-color:rgba(245,158,11,.26);
        }

        .chip.low{
            background:rgba(34,197,94,.10);
            border-color:rgba(34,197,94,.24);
        }

        input, select{
            transition:border-color .16s ease, box-shadow .16s ease, background .16s ease;
        }

        input:focus, select:focus{
            border-color:rgba(79,140,255,.50) !important;
            box-shadow:0 0 0 3px rgba(79,140,255,.10);
        }

        .result-head{
            position:relative;
            overflow:hidden;
        }

        .result-head::after,
        .form-card::after{
            content:"";
            position:absolute;
            inset:auto 0 0 0;
            height:1px;
            background:linear-gradient(90deg, transparent, rgba(79,140,255,.35), transparent);
        }

        .sidebar-note,
        .stack-meta,
        .stack-text,
        .result-summary,
        .bullet-list li,
        .brand-tag,
        .hero-text{
            color:var(--muted);
        }

        .hero-stats .stat strong,
        .metric strong,
        .stack-title,
        .brand-name{
            color:var(--text);
        }

        .quick-card{
            text-align:left;
        }

        .app-shell{
            gap:16px;
        }

        .sidebar{
            background:
                linear-gradient(180deg, rgba(79,140,255,.04), transparent 20%),
                rgba(17,24,39,.84);
        }

        body.light .sidebar{
            background:
                linear-gradient(180deg, rgba(37,99,235,.04), transparent 20%),
                rgba(255,255,255,.92);
        }

        .ccai-pro-divider{
            height:1px;
            background:linear-gradient(90deg, transparent, rgba(79,140,255,.24), transparent);
            margin:14px 0;
        }

        .ccai-pro-tag{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:7px 11px;
            border-radius:999px;
            background:var(--ccai-accent-soft);
            border:1px solid var(--ccai-accent-border);
            color:var(--text);
            font-size:12px;
            font-weight:800;
            letter-spacing:.01em;
        }

        .ccai-pro-tag strong{
            color:var(--ccai-accent-2);
        }

        @media (max-width: 640px){
            .hero h1{
                font-size:30px;
                line-height:1.12;
            }
        }
    `;

    const removeByClass = (className) => {
        document.querySelectorAll(`.${className}`).forEach((el) => el.remove());
    };

    const removeClutter = () => {
        [
            "ccai-top-strip",
            "ccai-launch-note",
            "ccai-kpi-row",
            "ccai-mini-help",
            "ccai-brand-topbar",
            "ccai-brand-note",
            "ccai-brand-hero-badge",
            "ccai-brand-footer",
            "ccai-brand-sidebar-flag"
        ].forEach(removeByClass);
    };

    const addStyles = () => {
        if (document.getElementById("ccai-pro-style")) return;
        const style = document.createElement("style");
        style.id = "ccai-pro-style";
        style.textContent = css;
        document.head.appendChild(style);
    };

    const addSmallProTag = () => {
        const heroLeft = document.querySelector(".hero-left");
        if (!heroLeft || document.querySelector(".ccai-pro-tag")) return;

        const tag = document.createElement("div");
        tag.className = "ccai-pro-tag";
        tag.innerHTML = `<strong>CareerCompass AI</strong> Professional launch build`;
        heroLeft.appendChild(tag);
    };

    const addSectionDivider = () => {
        document.querySelectorAll(".sidebar-section").forEach((section) => {
            if (section.querySelector(".ccai-pro-divider")) return;
            const div = document.createElement("div");
            div.className = "ccai-pro-divider";
            section.appendChild(div);
        });
    };

    const styleCards = () => {
        document.querySelectorAll(".card, .sidebar, .sidebar-section, .brand-card, .form-card, .result-head, .content-card, .metric, .stack-item, .quick-card").forEach((el) => {
            el.style.borderRadius = "22px";
        });
    };

    const run = () => {
        addStyles();
        removeClutter();
        addSmallProTag();
        addSectionDivider();
        styleCards();
    };

    const boot = () => {
        run();
        const observer = new MutationObserver(run);
        observer.observe(document.body, { childList: true, subtree: true });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();