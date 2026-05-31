(() => {
    if (window.__ccai_brand_polish_loaded) return;
    window.__ccai_brand_polish_loaded = true;

    const css = `
        :root{
            --ccai-brand:#2563eb;
            --ccai-brand-soft:rgba(37,99,235,.10);
            --ccai-brand-border:rgba(37,99,235,.22);
        }

        .ccai-brand-topbar{
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:12px;
            padding:12px 16px;
            margin-bottom:16px;
            border-radius:18px;
            background:var(--panel);
            border:1px solid var(--border);
        }

        .ccai-brand-topbar-left{
            display:flex;
            align-items:center;
            gap:10px;
            flex-wrap:wrap;
        }

        .ccai-brand-chip{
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
        }

        .ccai-brand-chip strong{
            color:var(--ccai-brand);
        }

        .ccai-brand-footer{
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
            line-height:1.5;
        }

        .ccai-brand-footer strong{
            color:var(--text);
        }

        .ccai-brand-note{
            padding:12px 14px;
            border-radius:16px;
            background:var(--ccai-brand-soft);
            border:1px solid var(--ccai-brand-border);
            color:var(--text);
            font-size:13px;
            line-height:1.6;
        }

        .ccai-brand-hero-badge{
            display:inline-flex;
            align-items:center;
            gap:8px;
            padding:8px 12px;
            border-radius:999px;
            background:rgba(255,255,255,.03);
            border:1px solid var(--border);
            color:var(--muted);
            font-size:12px;
            font-weight:700;
        }

        .ccai-brand-hero-badge strong{
            color:var(--ccai-brand);
            font-weight:800;
        }

        .ccai-brand-sidebar-flag{
            margin-top:10px;
            padding:10px 12px;
            border-radius:14px;
            background:rgba(255,255,255,.03);
            border:1px solid var(--border);
            color:var(--muted);
            font-size:12px;
            line-height:1.5;
        }

        .ccai-brand-sidebar-flag strong{
            color:var(--text);
        }

        .ccai-brand-accent-title{
            color:var(--ccai-brand) !important;
        }

        .ccai-brand-card-tidy,
        .ccai-brand-card-tidy .stack-item,
        .ccai-brand-card-tidy .metric,
        .ccai-brand-card-tidy .quick-card{
            border-radius:18px !important;
        }

        .ccai-brand-card-tidy .stack-item:hover,
        .ccai-brand-card-tidy .quick-card:hover{
            transform:translateY(-1px);
        }

        .ccai-brand-section-label{
            display:inline-flex;
            align-items:center;
            padding:6px 10px;
            border-radius:999px;
            background:var(--ccai-brand-soft);
            border:1px solid var(--ccai-brand-border);
            color:var(--ccai-brand);
            font-size:12px;
            font-weight:800;
            letter-spacing:.02em;
        }

        .ccai-brand-input{
            transition:border-color .16s ease, box-shadow .16s ease, background .16s ease;
        }

        .ccai-brand-input:focus{
            border-color:rgba(37,99,235,.48) !important;
            box-shadow:0 0 0 3px rgba(37,99,235,.10);
        }

        .ccai-brand-divider{
            height:1px;
            width:100%;
            background:var(--border);
            margin:14px 0;
        }

        .ccai-brand-mini{
            font-size:12px;
            color:var(--muted);
        }

        .ccai-brand-mini strong{
            color:var(--text);
        }

        @media (max-width: 900px){
            .ccai-brand-topbar,
            .ccai-brand-footer{
                flex-direction:column;
                align-items:flex-start;
            }
        }
    `;

    function addStyles() {
        const style = document.createElement("style");
        style.textContent = css;
        document.head.appendChild(style);
    }

    function addTopBar() {
        const main = document.querySelector(".main");
        if (!main || document.querySelector(".ccai-brand-topbar")) return;

        const bar = document.createElement("div");
        bar.className = "ccai-brand-topbar";
        bar.innerHTML = `
            <div class="ccai-brand-topbar-left">
                <span class="ccai-brand-chip"><strong>Made in India</strong> by Sathvik Raj</span>
                <span class="ccai-brand-chip">Clean · Professional · Dignified</span>
            </div>
            <div class="ccai-brand-mini">
                This AI is made by <strong>Sathvik Raj</strong>
            </div>
        `;
        main.insertBefore(bar, main.firstChild);
    }

    function addHeroBadge() {
        const heroLeft = document.querySelector(".hero-left");
        if (!heroLeft || document.querySelector(".ccai-brand-hero-badge")) return;

        const badge = document.createElement("div");
        badge.className = "ccai-brand-hero-badge";
        badge.innerHTML = `<strong>Launch-ready</strong> Built for clarity`;
        heroLeft.appendChild(badge);
    }

    function addHeroNote() {
        const heroLeft = document.querySelector(".hero-left");
        if (!heroLeft || document.querySelector(".ccai-brand-note")) return;

        const note = document.createElement("div");
        note.className = "ccai-brand-note";
        note.textContent = "Made in India by Sathvik Raj. This AI is built to stay clean, readable, and professional for serious career planning.";
        heroLeft.appendChild(note);
    }

    function addSidebarFlag() {
        const sidebar = document.querySelector(".sidebar");
        if (!sidebar || document.querySelector(".ccai-brand-sidebar-flag")) return;

        const flag = document.createElement("div");
        flag.className = "ccai-brand-sidebar-flag";
        flag.innerHTML = `<strong>Made in India</strong><br/>Built by Sathvik Raj`;
        sidebar.appendChild(flag);
    }

    function addFooter() {
        const resultWrap = document.querySelector("#resultWrap");
        if (!resultWrap || document.querySelector(".ccai-brand-footer")) return;

        const footer = document.createElement("div");
        footer.className = "ccai-brand-footer";
        footer.innerHTML = `
            <div><strong>Made in India by Sathvik Raj</strong> · CareerCompass AI</div>
            <div>This AI is made by Sathvik Raj</div>
        `;
        resultWrap.appendChild(footer);
    }

    function styleSectionLabels() {
        document.querySelectorAll(".section-title, .card-title-row h3, .hero h1").forEach((el) => {
            if (el.classList.contains("ccai-brand-accent-title")) return;
            el.classList.add("ccai-brand-accent-title");
        });
    }

    function styleInputs() {
        document.querySelectorAll("input, select").forEach((el) => {
            el.classList.add("ccai-brand-input");
        });
    }

    function tidyCards() {
        document.querySelectorAll(".card, .sidebar, .sidebar-section, .brand-card, .content-card, .form-card, .result-head, .metric, .stack-item, .quick-card").forEach((el) => {
            el.classList.add("ccai-brand-card-tidy");
        });
    }

    function addSectionLabelChips() {
        document.querySelectorAll(".section-title").forEach((el) => {
            if (el.querySelector(".ccai-brand-section-label")) return;
            const span = document.createElement("span");
            span.className = "ccai-brand-section-label";
            span.textContent = el.textContent.trim();
            el.textContent = "";
            el.appendChild(span);
        });
    }

    function addDividers() {
        document.querySelectorAll(".sidebar-section").forEach((section) => {
            if (section.querySelector(".ccai-brand-divider")) return;
            const div = document.createElement("div");
            div.className = "ccai-brand-divider";
            section.appendChild(div);
        });
    }

    function applyPolish() {
        addStyles();
        addTopBar();
        addHeroBadge();
        addHeroNote();
        addSidebarFlag();
        addFooter();
        styleSectionLabels();
        styleInputs();
        tidyCards();
        addSectionLabelChips();
        addDividers();
    }

    function onReady() {
        applyPolish();

        const observer = new MutationObserver(() => {
            applyPolish();
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", onReady, { once: true });
    } else {
        onReady();
    }
})();