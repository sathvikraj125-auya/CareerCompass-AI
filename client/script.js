const els = {
    themeBtn: document.getElementById("themeBtn"),
    career: document.getElementById("career"),
    level: document.getElementById("level"),
    hours: document.getElementById("hours"),
    interests: document.getElementById("interests"),
    location: document.getElementById("location"),
    goals: document.getElementById("goals"),
    sampleBtn: document.getElementById("sampleBtn"),
    clearBtn: document.getElementById("clearBtn"),
    generateBtn: document.getElementById("generateBtn"),
    loading: document.getElementById("loading"),
    resultWrap: document.getElementById("resultWrap"),
    resultTitle: document.getElementById("resultTitle"),
    resultSummary: document.getElementById("resultSummary"),
    scoreValue: document.getElementById("scoreValue"),
    difficultyBadge: document.getElementById("difficultyBadge"),
    roadmapList: document.getElementById("roadmapList"),
    skillsList: document.getElementById("skillsList"),
    projectsList: document.getElementById("projectsList"),
    salaryList: document.getElementById("salaryList"),
    resourcesList: document.getElementById("resourcesList"),
    mistakesList: document.getElementById("mistakesList"),
    interviewList: document.getElementById("interviewList"),
    routineList: document.getElementById("routineList"),
    nextStepsList: document.getElementById("nextStepsList"),
    copyBtn: document.getElementById("copyBtn"),
    downloadBtn: document.getElementById("downloadBtn"),
    reuseBtn: document.getElementById("reuseBtn"),
    historyList: document.getElementById("historyList"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn"),
    modeButtons: Array.from(document.querySelectorAll(".mode-btn"))
};

const STORAGE_KEYS = {
    theme: "cc_theme",
    history: "cc_history",
    lastResult: "cc_last_result",
    mode: "cc_mode"
};

let currentMode = localStorage.getItem(STORAGE_KEYS.mode) || "roadmap";
let currentResult = null;

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function setTheme(theme) {
    document.body.classList.toggle("light", theme === "light");
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    els.themeBtn.textContent = theme === "light" ? "☼" : "☾";
}

function toggleTheme() {
    const next = document.body.classList.contains("light") ? "dark" : "light";
    setTheme(next);
}

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || "[]");
    } catch {
        return [];
    }
}

function saveHistoryItem(item) {
    const history = getHistory();
    history.unshift(item);
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history.slice(0, 10)));
    renderHistory();
}

function renderHistory() {
    const history = getHistory();
    els.historyList.innerHTML = "";

    if (!history.length) {
        els.historyList.innerHTML = `<div class="side-text">No history yet.</div>`;
        return;
    }

    history.forEach((item) => {
        const btn = document.createElement("button");
        btn.className = "history-item";
        btn.type = "button";
        btn.innerHTML = `
            <strong>${escapeHtml(item.career || item.data?.title || "Roadmap")}</strong>
            <span>${escapeHtml(item.timestamp || "")}</span>
        `;
        btn.addEventListener("click", () => {
            currentResult = item.data;
            localStorage.setItem(STORAGE_KEYS.lastResult, JSON.stringify(item.data));
            window.renderResult(item.data);
            document.getElementById("resultWrap").scrollIntoView({ behavior: "smooth", block: "start" });
        });
        els.historyList.appendChild(btn);
    });
}

function setMode(mode) {
    currentMode = mode;
    localStorage.setItem(STORAGE_KEYS.mode, mode);
    els.modeButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === mode);
    });
}

function fillSample() {
    els.career.value = "AI Engineer";
    els.level.value = "Beginner";
    els.hours.value = "3";
    els.interests.value = "AI, coding, startups, problem solving";
    els.location.value = "India";
    els.goals.value = "Job in 6 to 12 months";
}

function clearForm() {
    els.career.value = "";
    els.level.value = "";
    els.hours.value = "";
    els.interests.value = "";
    els.location.value = "";
    els.goals.value = "";
}

function setLoading(isLoading) {
    els.loading.classList.toggle("hidden", !isLoading);
    els.generateBtn.disabled = isLoading;
}

function renderChips(items) {
    return (items || [])
        .map((item) => {
            const cls = String(item.priority || "").toLowerCase();
            return `
                <span class="chip ${escapeHtml(cls)}">
                    ${escapeHtml(item.name)} · ${escapeHtml(item.priority)}
                </span>
            `;
        })
        .join("");
}

function renderStackList(items, type) {
    return (items || [])
        .map((item) => {
            if (type === "roadmap") {
                const actions = (item.actions || [])
                    .map((a) => `<li>${escapeHtml(a)}</li>`)
                    .join("");

                return `
                    <div class="stack-item">
                        <div class="stack-item-top">
                            <div>
                                <div class="stack-title">${escapeHtml(item.phase)} - ${escapeHtml(item.title)}</div>
                                <div class="stack-meta">${escapeHtml(item.duration)} · ${escapeHtml(item.focus)}</div>
                            </div>
                        </div>
                        <ul class="bullet-list">${actions}</ul>
                    </div>
                `;
            }

            if (type === "project") {
                const stack = (item.stack || [])
                    .map((s) => `<span class="chip">${escapeHtml(s)}</span>`)
                    .join("");

                return `
                    <div class="stack-item">
                        <div class="stack-item-top">
                            <div>
                                <div class="stack-title">${escapeHtml(item.name)}</div>
                                <div class="stack-meta">Impact: ${escapeHtml(item.impact)}</div>
                            </div>
                        </div>
                        <div class="stack-text">${escapeHtml(item.why)}</div>
                        <div class="stack-actions">${stack}</div>
                    </div>
                `;
            }

            if (type === "salary") {
                return `
                    <div class="stack-item">
                        <div class="stack-item-top">
                            <div>
                                <div class="stack-title">${escapeHtml(item.stage)} · ${escapeHtml(item.role)}</div>
                                <div class="stack-meta">${escapeHtml(item.range)}</div>
                            </div>
                        </div>
                        <div class="stack-text">${escapeHtml(item.note)}</div>
                    </div>
                `;
            }

            if (type === "resource") {
                const safeUrl = /^https?:\/\//i.test(item.url || "") ? item.url : "";
                return `
                    <div class="stack-item">
                        <div class="stack-item-top">
                            <div>
                                <div class="stack-title">${escapeHtml(item.type)} · ${escapeHtml(item.title)}</div>
                                <div class="stack-meta">${escapeHtml(item.note)}</div>
                            </div>
                        </div>
                        ${
                            safeUrl
                                ? `<a class="resource-link" href="${escapeHtml(safeUrl)}" target="_blank" rel="noreferrer">${escapeHtml(safeUrl)}</a>`
                                : `<div class="stack-meta">No URL provided</div>`
                        }
                    </div>
                `;
            }

            return "";
        })
        .join("");
}

function renderList(items) {
    return (items || [])
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
}

function renderResult(data) {
    if (!data) return;

    currentResult = data;
    localStorage.setItem(STORAGE_KEYS.lastResult, JSON.stringify(data));

    els.resultWrap.classList.remove("hidden");
    els.resultTitle.textContent = data.title || "Career roadmap";
    els.resultSummary.textContent = data.summary || "";
    els.scoreValue.textContent = String(Number(data.score || 0));
    els.difficultyBadge.textContent = data.source === "local-fallback"
        ? `${data.difficulty || "Moderate"} • Offline`
        : (data.difficulty || "Moderate");

    els.roadmapList.innerHTML = renderStackList(data.roadmap, "roadmap") || `<div class="side-text">No roadmap returned.</div>`;
    els.skillsList.innerHTML = renderChips(data.skills) || `<div class="side-text">No skills returned.</div>`;
    els.projectsList.innerHTML = renderStackList(data.projects, "project") || `<div class="side-text">No projects returned.</div>`;
    els.salaryList.innerHTML = renderStackList(data.salaryPath, "salary") || `<div class="side-text">No salary path returned.</div>`;
    els.resourcesList.innerHTML = renderStackList(data.resources, "resource") || `<div class="side-text">No resources returned.</div>`;
    els.mistakesList.innerHTML = renderList(data.mistakes) || `<li>No mistakes returned.</li>`;
    els.interviewList.innerHTML = renderList(data.interviewQuestions) || `<li>No interview questions returned.</li>`;
    els.routineList.innerHTML = renderList(data.dailyRoutine) || `<li>No routine returned.</li>`;
    els.nextStepsList.innerHTML = renderList(data.nextSteps) || `<li>No next steps returned.</li>`;
}

async function generateRoadmap() {
    const payload = {
        career: els.career.value.trim(),
        level: els.level.value.trim(),
        hours: els.hours.value.trim(),
        interests: els.interests.value.trim(),
        location: els.location.value.trim(),
        goals: els.goals.value.trim(),
        mode: currentMode
    };

    if (!payload.career || !payload.level || !payload.hours || !payload.interests) {
        alert("Fill career, level, hours, and interests first.");
        return;
    }

    setLoading(true);

    try {
        const response = await fetch("/generate-roadmap", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Generation failed");
        }

        window.renderResult(result.data);

        saveHistoryItem({
            career: payload.career,
            timestamp: new Date().toLocaleString(),
            mode: currentMode,
            data: result.data
        });
    } catch (error) {
        console.error(error);
        alert("Failed to generate roadmap. Check the API key and server output.");
    } finally {
        setLoading(false);
    }
}

function copyJson() {
    if (!currentResult) return;
    navigator.clipboard.writeText(JSON.stringify(currentResult, null, 2));
}

function downloadJson() {
    if (!currentResult) return;

    const blob = new Blob([JSON.stringify(currentResult, null, 2)], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `careercompass-${(els.career.value || "roadmap").replace(/\s+/g, "-").toLowerCase()}.json`;
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function reuseLastResult() {
    const saved = localStorage.getItem(STORAGE_KEYS.lastResult);
    if (!saved) return;

    try {
        const data = JSON.parse(saved);
        window.renderResult(data);
    } catch {
        localStorage.removeItem(STORAGE_KEYS.lastResult);
    }
}

window.renderResult = renderResult;
window.setMode = setMode;
window.reuseLastResult = reuseLastResult;
window.getCurrentResult = () => currentResult;

document.addEventListener("DOMContentLoaded", () => {
    const theme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
    setTheme(theme === "light" ? "light" : "dark");
    setMode(currentMode);
    renderHistory();
    reuseLastResult();
});

els.themeBtn.addEventListener("click", toggleTheme);
els.sampleBtn.addEventListener("click", fillSample);
els.clearBtn.addEventListener("click", clearForm);
els.generateBtn.addEventListener("click", generateRoadmap);
els.copyBtn.addEventListener("click", copyJson);
els.downloadBtn.addEventListener("click", downloadJson);
els.reuseBtn.addEventListener("click", reuseLastResult);
els.clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.history);
    renderHistory();
});

els.modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
});