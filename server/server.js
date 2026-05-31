const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash-lite";
const clientDir = path.join(__dirname, "..", "client");

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static(clientDir));
require("./career-expansion")(app);

app.get("/", (_req, res) => {
    res.sendFile(path.join(clientDir, "index.html"));
});

app.get("/health", (_req, res) => {
    res.json({ ok: true });
});

if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY missing in .env");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

function stripCodeFences(text) {
    return String(text || "")
        .replace(/```json\s*/gi, "```")
        .replace(/```/g, "")
        .trim();
}

function extractJson(text) {
    const cleaned = stripCodeFences(text);
    const first = cleaned.indexOf("{");
    const last = cleaned.lastIndexOf("}");

    if (first === -1 || last === -1 || last <= first) {
        throw new Error("No JSON object found in model response");
    }

    return JSON.parse(cleaned.slice(first, last + 1));
}

function normalizeArray(arr, fallback = []) {
    return Array.isArray(arr) ? arr : fallback;
}

function safeString(value, fallback = "") {
    const text = String(value ?? "").trim();
    return text || fallback;
}

function clampScore(score) {
    const n = Number(score);
    if (Number.isNaN(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
}

function parseHours(hours) {
    const n = Number(String(hours ?? "").replace(/[^\d.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 2;
}

function titleCase(text) {
    return String(text || "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, (m) => m.toUpperCase());
}

function interpolate(value, ctx) {
    if (typeof value === "string") {
        return value
            .replaceAll("{career}", ctx.career)
            .replaceAll("{domain}", ctx.domainLabel)
            .replaceAll("{level}", ctx.level)
            .replaceAll("{hours}", ctx.hours)
            .replaceAll("{location}", ctx.location)
            .replaceAll("{goals}", ctx.goals || "Not specified");
    }

    if (Array.isArray(value)) {
        return value.map((v) => interpolate(v, ctx));
    }

    if (value && typeof value === "object") {
        const out = {};
        for (const [key, val] of Object.entries(value)) {
            out[key] = interpolate(val, ctx);
        }
        return out;
    }

    return value;
}

function makeSkills(items) {
    return items.map(([name, priority, why]) => ({ name, priority, why }));
}

function makeProjects(items) {
    return items.map((item) => ({
        name: item.name,
        impact: item.impact,
        stack: item.stack,
        why: item.why
    }));
}

function makeResources(items) {
    return items.map((item) => ({
        type: item.type,
        title: item.title,
        url: item.url,
        note: item.note
    }));
}

function makePhases(items) {
    return items.map((item, index) => ({
        phase: item.phase || `Phase ${index + 1}`,
        title: item.title,
        duration: item.duration || "3-5 weeks",
        focus: item.focus,
        actions: item.actions
    }));
}

const DOMAIN_RULES = [
    {
        domain: "technology",
        re: /\b(software engineer|full stack developer|frontend developer|backend developer|mobile developer|android developer|ios developer|ai engineer|machine learning engineer|ml engineer|data scientist|data analyst|business analyst|cloud engineer|devops engineer|sre|site reliability engineer|cybersecurity|ethical hacker|network engineer|system administrator|database administrator|qa engineer|automation tester|blockchain developer|game developer|ar developer|vr developer|iot engineer|embedded engineer|computer vision engineer|prompt engineer|llm engineer|product manager|solutions architect|technical architect|developer|programmer|coder|web developer|python developer|java developer|javascript developer|node developer|react developer|angular developer|vue developer)\b/i
    },
    {
        domain: "core-engineering",
        re: /\b(ece|eee|electrical|electronics|mechanical|civil|chemical|aerospace|automobile|industrial|production|metallurgical|mining|petroleum|marine|structural|power systems|instrumentation|mechatronics|manufacturing|energy|textile engineer|packaging engineer)\b/i
    },
    {
        domain: "medical",
        re: /\b(doctor|surgeon|physician|mbbs|md|dentist|orthodontist|nurse|pharmacist|physiotherapist|veterinarian|radiologist|psychiatrist|cardiologist|neurologist|dermatologist|gynecologist|pediatrician|anesthesiologist|pathologist|optometrist|occupational therapist|speech therapist|nutritionist|dietitian|medical lab technician|public health specialist)\b/i
    },
    {
        domain: "commerce-finance",
        re: /\b(ca\b|cma\b|cs\b|accountant|auditor|tax consultant|financial analyst|investment banker|equity research analyst|portfolio manager|risk analyst|wealth manager|insurance advisor|financial planner|stock trader|forex trader|banker|fintech specialist|commerce|accounting|audit|finance)\b/i
    },
    {
        domain: "business",
        re: /\b(entrepreneur|startup founder|founder|ceo|coo|business consultant|management consultant|operations manager|project manager|supply chain manager|logistics manager|sales manager|marketing manager|digital marketing|brand manager|hr manager|recruiter|business owner)\b/i
    },
    {
        domain: "government-law",
        re: /\b(ias|ips|ifs|irs|ssc|bank po|bank clerk|rbi|railway officer|railway technician|state psc|police officer|sub inspector|constable|defence officer|army officer|navy officer|air force officer|customs officer|excise officer|lawyer|advocate|judge|corporate lawyer|criminal lawyer|civil lawyer|legal advisor|legal consultant|public prosecutor|notary)\b/i
    },
    {
        domain: "aviation",
        re: /\b(pilot|commercial pilot|private pilot|airline captain|cabin crew|air traffic controller|airport manager|flight instructor|aircraft maintenance engineer|aviation|air host|air steward|aeronautics)\b/i
    },
    {
        domain: "creative-media",
        re: /\b(ui designer|ux designer|graphic designer|motion designer|animator|3d artist|fashion designer|interior designer|architect|industrial designer|illustrator|journalist|news reporter|news anchor|editor|copywriter|technical writer|public relations|blogger|podcaster|content strategist|youtube|content creator|influencer)\b/i
    },
    {
        domain: "education-human-services",
        re: /\b(teacher|lecturer|professor|research scholar|research scientist|principal|academic coordinator|education consultant|psychologist|clinical psychologist|counsellor|therapist|social worker|behavioral scientist|sociologist|political scientist|counselor|social sciences)\b/i
    },
    {
        domain: "agriculture-environment",
        re: /\b(farmer|agricultural scientist|agricultural officer|agribusiness|horticulturist|food technologist|dairy technologist|environmental scientist|climate analyst|sustainability consultant|solar engineer|wind energy engineer|renewable energy|conservation officer|agriculture)\b/i
    },
    {
        domain: "hospitality-logistics",
        re: /\b(hotel manager|restaurant manager|chef|event manager|travel consultant|tour guide|cruise manager|hospitality manager|catering manager|resort manager|logistics|supply chain|warehouse|transport|tourism)\b/i
    },
    {
        domain: "sports-entertainment",
        re: /\b(athlete|cricketer|footballer|coach|fitness trainer|sports analyst|sports manager|sports physiotherapist|nutrition coach|strength coach|actor|director|producer|cinematographer|video editor|singer|music producer|composer|dancer|choreographer|film maker|filmmaker|music|entertainment)\b/i
    },
    {
        domain: "skilled-trades",
        re: /\b(electrician|plumber|carpenter|mechanic|technician|welder|fabricator|mason|lab technician|barber|tailor|driver|cook|artisan|repair technician|field technician)\b/i
    }
];

function inferDomain(career, interests, goals) {
    const text = `${career} ${interests} ${goals}`.toLowerCase();

    for (const rule of DOMAIN_RULES) {
        if (rule.re.test(text)) return rule.domain;
    }

    return "general";
}

const DOMAIN_LIBRARY = {
    technology: {
        label: "Technology",
        summary: "Technology careers reward fundamentals, projects, deployment, and strong problem solving.",
        skills: [
            ["Programming basics", "High", "Core for almost every tech role."],
            ["Data structures", "High", "Essential for interviews and implementation."],
            ["APIs and HTTP", "High", "Used in modern products."],
            ["Git and GitHub", "High", "Needed for portfolio and collaboration."],
            ["Debugging", "High", "Real work is mostly debugging."],
            ["Deployment", "Medium", "Shipping matters as much as building."],
            ["System design basics", "Medium", "Important as you grow."],
            ["Communication", "High", "Explaining your work is part of the job."]
        ],
        projects: [
            {
                name: "Portfolio dashboard",
                impact: "High",
                stack: ["Frontend", "API", "Deployment"],
                why: "Shows product thinking and visual polish."
            },
            {
                name: "Task management app",
                impact: "High",
                stack: ["Database", "Auth", "UI"],
                why: "Covers real-world app flows."
            },
            {
                name: "Automation tool",
                impact: "Medium",
                stack: ["Script", "API", "CLI"],
                why: "Shows useful shipping ability."
            }
        ],
        resources: [
            {
                type: "Docs",
                title: "MDN Web Docs",
                url: "https://developer.mozilla.org/",
                note: "Best reference for web fundamentals."
            },
            {
                type: "Practice",
                title: "freeCodeCamp",
                url: "https://www.freecodecamp.org/",
                note: "Good for practical skill-building."
            },
            {
                type: "Reference",
                title: "Roadmap.sh",
                url: "https://roadmap.sh/",
                note: "Useful for structuring tech learning."
            },
            {
                type: "Docs",
                title: "GitHub Docs",
                url: "https://docs.github.com/",
                note: "Useful for workflow and collaboration."
            }
        ],
        phases: [
            {
                title: "Foundation",
                focus: "Build core programming and workflow discipline.",
                actions: [
                    "Learn the main syntax and basic problem-solving patterns.",
                    "Practice one small exercise daily.",
                    "Set up GitHub and push every project."
                ]
            },
            {
                title: "Core skills",
                focus: "Learn APIs, debugging, and data handling.",
                actions: [
                    "Understand how requests, responses, and data flow work.",
                    "Build a small project that uses an API.",
                    "Document your work in a README."
                ]
            },
            {
                title: "Portfolio projects",
                focus: "Ship 2-3 polished projects.",
                actions: [
                    "Build something useful, not just a clone.",
                    "Focus on clean UI and clear features.",
                    "Deploy at least one project online."
                ]
            },
            {
                title: "Interview readiness",
                focus: "Turn projects into a job story.",
                actions: [
                    "Prepare to explain architecture and tradeoffs.",
                    "Practice common interview questions.",
                    "Refine your resume and GitHub profile."
                ]
            }
        ],
        interviewQuestions: [
            "Explain one project from end to end.",
            "How do you debug a failing API call?",
            "How do you structure your code so it scales?",
            "What did you learn from one project you built?"
        ],
        mistakes: [
            "Copying code without understanding it.",
            "Skipping GitHub and project documentation.",
            "Learning too many frameworks before fundamentals.",
            "Ignoring deployment until the end."
        ],
        dailyRoutine: [
            "Spend 60% of time building and 40% learning.",
            "Write one note about what you learned each day.",
            "Keep projects small and finish them.",
            "Review errors and fix them instead of moving on."
        ],
        nextSteps: [
            "Choose one focus stack and stick to it.",
            "Build a first project in 7 days.",
            "Push code every day.",
            "Deploy one project publicly."
        ]
    },

    "core-engineering": {
        label: "Core Engineering",
        summary: "Core engineering careers need strong fundamentals, problem solving, and domain-specific technical depth.",
        skills: [
            ["Engineering mathematics", "High", "Useful across all core branches."],
            ["Subject fundamentals", "High", "Critical for branch-specific work."],
            ["CAD/Tools/Simulation", "High", "Important for practical output."],
            ["Problem solving", "High", "Needed in design and analysis."],
            ["Technical communication", "Medium", "Important for reports and interviews."],
            ["Project documentation", "Medium", "Real projects need evidence."],
            ["Safety and standards", "High", "Industry work depends on this."],
            ["Excel/analysis tools", "Medium", "Useful for data and reporting."]
        ],
        projects: [
            {
                name: "Branch-specific design project",
                impact: "High",
                stack: ["CAD", "Analysis", "Documentation"],
                why: "Shows practical engineering capability."
            },
            {
                name: "Simulation or model study",
                impact: "High",
                stack: ["Tools", "Graphs", "Report"],
                why: "Demonstrates applied reasoning."
            },
            {
                name: "Problem-solving case study",
                impact: "Medium",
                stack: ["Notes", "Calculations", "Presentation"],
                why: "Good for interviews and internships."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "NPTEL",
                url: "https://nptel.ac.in/",
                note: "Strong engineering learning platform."
            },
            {
                type: "Reference",
                title: "MIT OpenCourseWare",
                url: "https://ocw.mit.edu/",
                note: "Excellent technical foundation material."
            },
            {
                type: "Reference",
                title: "Engineering stack documentation",
                url: "https://www.sciencedirect.com/",
                note: "Use domain literature and standards."
            },
            {
                type: "Practice",
                title: "YouTube lectures and labs",
                url: "https://www.youtube.com/",
                note: "Useful for visual understanding."
            }
        ],
        phases: [
            {
                title: "Fundamentals",
                focus: "Strengthen branch concepts and formulas.",
                actions: [
                    "Revise core theory regularly.",
                    "Practice numerical problems.",
                    "Make short revision notes."
                ]
            },
            {
                title: "Tools and analysis",
                focus: "Use software and practical tools.",
                actions: [
                    "Learn the main tools used in your branch.",
                    "Practice with small lab-style tasks.",
                    "Understand outputs and limitations."
                ]
            },
            {
                title: "Project work",
                focus: "Build one serious engineering project.",
                actions: [
                    "Make it domain-relevant and documented.",
                    "Explain the design choices clearly.",
                    "Include real-world constraints."
                ]
            },
            {
                title: "Placement/interview prep",
                focus: "Prepare for technical interviews and internships.",
                actions: [
                    "Revise fundamentals and formulas.",
                    "Practice project explanation.",
                    "Work on communication and confidence."
                ]
            }
        ],
        interviewQuestions: [
            "Explain one core concept from your branch.",
            "Walk through a project or design decision.",
            "How do you validate your calculations or results?",
            "What standards or constraints matter in your field?"
        ],
        mistakes: [
            "Memorizing without understanding.",
            "Ignoring practical labs and tools.",
            "Skipping revision until exam time.",
            "Not connecting theory to real work."
        ],
        dailyRoutine: [
            "Study one concept and one problem set every day.",
            "Make a quick formula or concept sheet.",
            "Link theory to a practical use case.",
            "Revise previous topics weekly."
        ],
        nextSteps: [
            "Pick your branch-specific toolset.",
            "Build one project or case study.",
            "Start a revision notebook.",
            "Practice interviews with branch questions."
        ]
    },

    medical: {
        label: "Medical & Healthcare",
        summary: "Medical careers need science, patient care, licensing discipline, and consistent long-term study.",
        skills: [
            ["Biology and anatomy", "High", "Core science foundation."],
            ["Physiology", "High", "Understands how the body works."],
            ["Pathology basics", "High", "Important for diagnosis thinking."],
            ["Patient communication", "High", "Essential in healthcare."],
            ["Ethics and professionalism", "High", "Critical in medical practice."],
            ["Exam preparation", "High", "Most medical paths require hard exams."],
            ["Clinical observation", "Medium", "Important in practical settings."],
            ["Stress management", "Medium", "Medical paths are intense."]
        ],
        projects: [
            {
                name: "Health awareness campaign",
                impact: "High",
                stack: ["Research", "Presentation", "Communication"],
                why: "Shows public health and communication skill."
            },
            {
                name: "Case study notebook",
                impact: "High",
                stack: ["Notes", "Analysis", "Revision"],
                why: "Demonstrates careful observation and learning."
            },
            {
                name: "Community health initiative",
                impact: "Medium",
                stack: ["Volunteering", "Documentation"],
                why: "Useful for exposure and credibility."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "WHO OpenWHO",
                url: "https://openwho.org/",
                note: "Public health and medical learning."
            },
            {
                type: "Reference",
                title: "MedlinePlus",
                url: "https://medlineplus.gov/",
                note: "Good health information reference."
            },
            {
                type: "Reference",
                title: "NHS health info",
                url: "https://www.nhs.uk/",
                note: "Readable health guidance."
            },
            {
                type: "Reference",
                title: "NCBI Bookshelf",
                url: "https://www.ncbi.nlm.nih.gov/books/",
                note: "Useful medical reading material."
            }
        ],
        phases: [
            {
                title: "Science base",
                focus: "Build biology and chemistry fundamentals.",
                actions: [
                    "Focus on anatomy, physiology, and concepts.",
                    "Create a revision plan and stick to it.",
                    "Practice recalling key terms and processes."
                ]
            },
            {
                title: "Exam and admission prep",
                focus: "Prepare for entrance exams and eligibility requirements.",
                actions: [
                    "Study consistently with fixed hours.",
                    "Solve previous year questions.",
                    "Track weak topics and revise them often."
                ]
            },
            {
                title: "Practical exposure",
                focus: "Get exposure to patient care and medical workflows.",
                actions: [
                    "Observe real-world healthcare settings if possible.",
                    "Learn communication and empathy.",
                    "Document what you learn clearly."
                ]
            },
            {
                title: "Career specialization",
                focus: "Move into your chosen healthcare path.",
                actions: [
                    "Choose a specialization only after a strong base.",
                    "Keep a high revision standard.",
                    "Build a long-term learning routine."
                ]
            }
        ],
        interviewQuestions: [
            "Why did you choose this medical path?",
            "How do you handle stress and long study cycles?",
            "What would good patient communication look like?",
            "How do you stay disciplined over long preparation periods?"
        ],
        mistakes: [
            "Cramming instead of building understanding.",
            "Ignoring revision and recall.",
            "Treating patient communication as optional.",
            "Not respecting the long-term nature of the path."
        ],
        dailyRoutine: [
            "Study science concepts in focused blocks.",
            "Revise old material daily.",
            "Use active recall instead of passive reading.",
            "Keep sleep and routine stable."
        ],
        nextSteps: [
            "Lock your exam or admission timeline.",
            "Build a revision calendar.",
            "Identify weak subjects early.",
            "Track progress weekly."
        ]
    },

    "commerce-finance": {
        label: "Commerce & Finance",
        summary: "Commerce and finance careers depend on numbers, concepts, regulation, and strong analytical thinking.",
        skills: [
            ["Accounting basics", "High", "Foundation for commerce careers."],
            ["Financial analysis", "High", "Used in decision-making."],
            ["Tax and compliance", "High", "Important in real work."],
            ["Excel and spreadsheets", "High", "Everyday finance tool."],
            ["Business understanding", "Medium", "Helps explain the numbers."],
            ["Communication", "High", "Needed for clients and interviews."],
            ["Attention to detail", "High", "Finance work punishes mistakes."],
            ["Market awareness", "Medium", "Helpful for finance roles."]
        ],
        projects: [
            {
                name: "Financial dashboard",
                impact: "High",
                stack: ["Excel", "Charts", "Analysis"],
                why: "Shows practical business reporting."
            },
            {
                name: "Budget planning model",
                impact: "High",
                stack: ["Spreadsheet", "Scenario planning"],
                why: "Useful for finance interviews."
            },
            {
                name: "Business case analysis",
                impact: "Medium",
                stack: ["Research", "Presentation"],
                why: "Shows commercial understanding."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "Investopedia",
                url: "https://www.investopedia.com/",
                note: "Good finance and business explanations."
            },
            {
                type: "Reference",
                title: "Khan Academy finance",
                url: "https://www.khanacademy.org/",
                note: "Useful finance and accounting basics."
            },
            {
                type: "Reference",
                title: "ICAI",
                url: "https://www.icai.org/",
                note: "Important for CA-related paths."
            },
            {
                type: "Reference",
                title: "Corporate Finance Institute",
                url: "https://corporatefinanceinstitute.com/",
                note: "Useful finance learning material."
            }
        ],
        phases: [
            {
                title: "Core accounting and concepts",
                focus: "Build finance fundamentals.",
                actions: [
                    "Understand accounting, taxation, and economics basics.",
                    "Practice calculations and case questions.",
                    "Use spreadsheets daily."
                ]
            },
            {
                title: "Specialization",
                focus: "Move toward CA, CMA, CS, finance, or analytics.",
                actions: [
                    "Pick a clear path and commit.",
                    "Learn role-specific tools and rules.",
                    "Start a focused revision cycle."
                ]
            },
            {
                title: "Practical exposure",
                focus: "Work on real analysis or accounting tasks.",
                actions: [
                    "Build a financial model or dashboard.",
                    "Read annual reports and market commentary.",
                    "Document business insight clearly."
                ]
            },
            {
                title: "Career transition",
                focus: "Prepare for exams, interviews, and internships.",
                actions: [
                    "Practice technical and situational questions.",
                    "Make your resume outcome-focused.",
                    "Strengthen communication and confidence."
                ]
            }
        ],
        interviewQuestions: [
            "Explain a financial model or accounting workflow.",
            "How do you check for errors in your calculations?",
            "How do you explain numbers to a non-finance person?",
            "What is your understanding of risk and compliance?"
        ],
        mistakes: [
            "Ignoring spreadsheet discipline.",
            "Not linking theory to practical business cases.",
            "Rushing through calculations.",
            "Skipping regulatory awareness."
        ],
        dailyRoutine: [
            "Practice one calculation set daily.",
            "Read one finance or business article.",
            "Update your notes with examples.",
            "Review past mistakes carefully."
        ],
        nextSteps: [
            "Decide your commerce sub-path.",
            "Build one spreadsheet project.",
            "Read 1 annual report per week.",
            "Practice interview explanations."
        ]
    },

    business: {
        label: "Business & Management",
        summary: "Business careers need communication, strategy, execution, and customer understanding.",
        skills: [
            ["Communication", "High", "Critical for business and leadership."],
            ["Problem solving", "High", "Business is mostly structured problem solving."],
            ["Operations thinking", "High", "Useful across all business roles."],
            ["Sales and persuasion", "High", "Very important in business."],
            ["Marketing fundamentals", "High", "Required for growth."],
            ["Project management", "Medium", "Keeps execution on track."],
            ["Data awareness", "Medium", "You need to read metrics."],
            ["Leadership mindset", "Medium", "Business roles require ownership."]
        ],
        projects: [
            {
                name: "Mini startup plan",
                impact: "High",
                stack: ["Research", "Slides", "Execution plan"],
                why: "Shows business thinking."
            },
            {
                name: "Market research report",
                impact: "High",
                stack: ["Analysis", "Customer interviews"],
                why: "Proves you understand customers."
            },
            {
                name: "Simple operations dashboard",
                impact: "Medium",
                stack: ["Metrics", "Tracking"],
                why: "Shows execution thinking."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "Harvard Business Review",
                url: "https://hbr.org/",
                note: "Excellent business thinking and strategy content."
            },
            {
                type: "Reference",
                title: "Y Combinator Startup Library",
                url: "https://www.ycombinator.com/library",
                note: "Useful for founders and startups."
            },
            {
                type: "Reference",
                title: "Entrepreneur",
                url: "https://www.entrepreneur.com/",
                note: "Good business and startup reading."
            },
            {
                type: "Reference",
                title: "Google Skillshop",
                url: "https://skillshop.withgoogle.com/",
                note: "Useful for digital marketing and business tools."
            }
        ],
        phases: [
            {
                title: "Business basics",
                focus: "Learn how markets, customers, and operations work.",
                actions: [
                    "Study marketing, operations, and economics basics.",
                    "Talk to customers and observe real problems.",
                    "Keep a simple note of business ideas."
                ]
            },
            {
                title: "Execution skills",
                focus: "Learn to plan and execute.",
                actions: [
                    "Practice project ownership and time management.",
                    "Work on sales and presentation skills.",
                    "Build a clean execution framework."
                ]
            },
            {
                title: "Real-world projects",
                focus: "Prove business ability with action.",
                actions: [
                    "Research a market or startup idea deeply.",
                    "Build a small business case or growth plan.",
                    "Measure results and iterate."
                ]
            },
            {
                title: "Interview and growth",
                focus: "Prepare for roles or your own venture.",
                actions: [
                    "Prepare business case answers.",
                    "Show evidence of execution and results.",
                    "Build confidence in communication."
                ]
            }
        ],
        interviewQuestions: [
            "How would you validate a business idea?",
            "How do you prioritize tasks when multiple things are urgent?",
            "What metrics would you watch for growth?",
            "Explain a time you solved a practical problem."
        ],
        mistakes: [
            "Thinking business is only ideas and not execution.",
            "Ignoring customer research.",
            "Avoiding data and metrics.",
            "Talking big without proof of work."
        ],
        dailyRoutine: [
            "Read one business case or article.",
            "Write one action item that improves a project.",
            "Practice communication and persuasion.",
            "Track metrics or outcomes weekly."
        ],
        nextSteps: [
            "Choose a business area to focus on.",
            "Interview at least 3 people about a problem.",
            "Write one simple business plan.",
            "Start tracking execution weekly."
        ]
    },

    government: {
        label: "Government & Public Service",
        summary: "Government careers need broad knowledge, consistency, exam discipline, and public service mindset.",
        skills: [
            ["General studies", "High", "Core for most competitive exams."],
            ["Current affairs", "High", "Very important for government jobs."],
            ["Reasoning and aptitude", "High", "Common in exams."],
            ["Reading comprehension", "High", "Needed in most tests."],
            ["Writing clarity", "Medium", "Important for mains and interviews."],
            ["Interview confidence", "Medium", "Essential in final stages."],
            ["Discipline", "High", "Government prep is long term."],
            ["Revision strategy", "High", "Without revision, prep fails."]
        ],
        projects: [
            {
                name: "Current affairs notes",
                impact: "High",
                stack: ["Daily notes", "Revision"],
                why: "Shows discipline and consistency."
            },
            {
                name: "Mock test tracker",
                impact: "High",
                stack: ["Spreadsheet", "Analysis"],
                why: "Helps improve performance."
            },
            {
                name: "Essay and answer writing practice",
                impact: "Medium",
                stack: ["Writing", "Review"],
                why: "Useful for mains and descriptive tests."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "PIB",
                url: "https://pib.gov.in/",
                note: "Useful for official current affairs."
            },
            {
                type: "Reference",
                title: "UPSC",
                url: "https://upsc.gov.in/",
                note: "Official exam and syllabus reference."
            },
            {
                type: "Reference",
                title: "India.gov.in",
                url: "https://www.india.gov.in/",
                note: "Government information source."
            },
            {
                type: "Practice",
                title: "Mock test platforms",
                url: "https://www.google.com/",
                note: "Use reliable practice platforms."
            }
        ],
        phases: [
            {
                title: "Syllabus understanding",
                focus: "Learn the exam structure and syllabus clearly.",
                actions: [
                    "Study the exact syllabus and exam pattern.",
                    "Make short notes for every topic.",
                    "Pick a study plan and stick to it."
                ]
            },
            {
                title: "Concepts and current affairs",
                focus: "Build static and dynamic knowledge together.",
                actions: [
                    "Read daily current affairs.",
                    "Revise static topics weekly.",
                    "Practice MCQs and reasoning daily."
                ]
            },
            {
                title: "Mocks and analysis",
                focus: "Turn knowledge into performance.",
                actions: [
                    "Take regular timed tests.",
                    "Analyze mistakes carefully.",
                    "Fix weak areas immediately."
                ]
            },
            {
                title: "Interview and writing",
                focus: "Prepare for final selection and personality tests.",
                actions: [
                    "Practice speaking clearly.",
                    "Improve essay writing and answer writing.",
                    "Build confidence and calmness."
                ]
            }
        ],
        interviewQuestions: [
            "Why do you want this public service role?",
            "How do you stay disciplined for long prep cycles?",
            "What current issues matter in your state/country?",
            "How do you handle pressure during exams?"
        ],
        mistakes: [
            "Reading without revision.",
            "Ignoring current affairs.",
            "Not analyzing mocks.",
            "Changing strategy too often."
        ],
        dailyRoutine: [
            "Study a static subject block.",
            "Read current affairs daily.",
            "Solve mock questions every day.",
            "Revise old notes every night."
        ],
        nextSteps: [
            "Lock your exam target.",
            "Build a daily timetable.",
            "Start mock tracking today.",
            "Revise weekly without fail."
        ]
    },

    law: {
        label: "Law",
        summary: "Law careers need reading, reasoning, writing, argument structure, and strong ethics.",
        skills: [
            ["Reading comprehension", "High", "Law is reading-heavy."],
            ["Legal reasoning", "High", "Core skill for lawyers."],
            ["Writing clarity", "High", "Needed for briefs and exams."],
            ["Communication", "High", "Argumentation is central."],
            ["Case analysis", "High", "Important for legal thinking."],
            ["Ethics", "High", "Law depends on trust and conduct."],
            ["Research", "Medium", "Necessary for case preparation."],
            ["Public speaking", "Medium", "Useful in court and interviews."]
        ],
        projects: [
            {
                name: "Case brief library",
                impact: "High",
                stack: ["Notes", "Research"],
                why: "Shows case-reading discipline."
            },
            {
                name: "Legal awareness campaign",
                impact: "High",
                stack: ["Communication", "Content"],
                why: "Useful for social impact."
            },
            {
                name: "Mock argument portfolio",
                impact: "Medium",
                stack: ["Writing", "Presentation"],
                why: "Helps in interviews and internships."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "India Code",
                url: "https://www.indiacode.nic.in/",
                note: "Useful legal reference."
            },
            {
                type: "Reference",
                title: "Supreme Court of India",
                url: "https://www.sci.gov.in/",
                note: "Official judicial reference."
            },
            {
                type: "Reference",
                title: "Bar and Bench",
                url: "https://www.barandbench.com/",
                note: "Good for legal news."
            },
            {
                type: "Reference",
                title: "Lawctopus",
                url: "https://lawctopus.com/",
                note: "Useful legal career resource."
            }
        ],
        phases: [
            {
                title: "Foundation",
                focus: "Build reading and legal reasoning habits.",
                actions: [
                    "Read cases and statutes regularly.",
                    "Summarize what each case means.",
                    "Practice argument structure."
                ]
            },
            {
                title: "Law school / exam prep",
                focus: "Focus on admission or law exam needs.",
                actions: [
                    "Prepare for the required entrance path.",
                    "Build writing and comprehension skills.",
                    "Use mock tests and revision."
                ]
            },
            {
                title: "Practical exposure",
                focus: "Learn by observing and doing.",
                actions: [
                    "Intern or observe legal work if possible.",
                    "Write case briefs and notes.",
                    "Practice speaking clearly and confidently."
                ]
            },
            {
                title: "Career specialization",
                focus: "Choose litigation, corporate, civil, criminal, or public law.",
                actions: [
                    "Pick a specialty based on interest.",
                    "Build a focused reading list.",
                    "Prepare for internship and interview questions."
                ]
            }
        ],
        interviewQuestions: [
            "Why did you choose law?",
            "How do you analyze a case quickly?",
            "How do you argue a point without losing clarity?",
            "What area of law interests you most and why?"
        ],
        mistakes: [
            "Reading law without summarizing it.",
            "Ignoring writing and speaking practice.",
            "Treating ethics lightly.",
            "Not specializing over time."
        ],
        dailyRoutine: [
            "Read one case or legal article.",
            "Write one short case summary.",
            "Practice one speaking or writing drill.",
            "Revise key legal concepts weekly."
        ],
        nextSteps: [
            "Pick your law track early.",
            "Start reading case summaries.",
            "Practice writing daily.",
            "Follow legal news weekly."
        ]
    },

    aviation: {
        label: "Aviation",
        summary: "Aviation careers need strict discipline, safety thinking, technical understanding, and steady training.",
        skills: [
            ["Safety mindset", "High", "Aviation is safety-first."],
            ["Technical basics", "High", "Important for operations and systems."],
            ["Communication", "High", "Critical in crew and control environments."],
            ["Situational awareness", "High", "Very important in aviation."],
            ["Discipline", "High", "Training and standards are strict."],
            ["Stress control", "High", "Important under pressure."],
            ["Checklist discipline", "High", "Aviation is process-heavy."],
            ["Problem solving", "Medium", "Needed in complex environments."]
        ],
        projects: [
            {
                name: "Aviation safety notes",
                impact: "High",
                stack: ["Research", "Documentation"],
                why: "Shows seriousness about safety."
            },
            {
                name: "Operations checklist",
                impact: "High",
                stack: ["Process design", "Documentation"],
                why: "Useful for training and readiness."
            },
            {
                name: "Aviation knowledge portfolio",
                impact: "Medium",
                stack: ["Notes", "Presentation"],
                why: "Helps in interviews and interviews."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "FAA",
                url: "https://www.faa.gov/",
                note: "Aviation regulatory reference."
            },
            {
                type: "Reference",
                title: "ICAO",
                url: "https://www.icao.int/",
                note: "Global aviation standards reference."
            },
            {
                type: "Reference",
                title: "IATA",
                url: "https://www.iata.org/",
                note: "Useful for airline industry knowledge."
            },
            {
                type: "Reference",
                title: "Airport / airline training resources",
                url: "https://www.google.com/",
                note: "Use official training material."
            }
        ],
        phases: [
            {
                title: "Eligibility and basics",
                focus: "Understand the route and requirements.",
                actions: [
                    "Learn the rules and training path.",
                    "Build technical and communication skills.",
                    "Keep health and discipline standards high."
                ]
            },
            {
                title: "Training and certification",
                focus: "Follow formal aviation training carefully.",
                actions: [
                    "Prepare for required exams or licenses.",
                    "Learn safety and procedures.",
                    "Practice under supervision and checklist discipline."
                ]
            },
            {
                title: "Operational exposure",
                focus: "Understand real airline or airport work.",
                actions: [
                    "Study operations and environment.",
                    "Observe protocols and teamwork.",
                    "Strengthen communication and timing."
                ]
            },
            {
                title: "Career advancement",
                focus: "Build experience and role confidence.",
                actions: [
                    "Track your training milestones.",
                    "Keep a strict review routine.",
                    "Prepare for role-specific questions."
                ]
            }
        ],
        interviewQuestions: [
            "Why aviation?",
            "How do you handle safety-critical responsibilities?",
            "What does discipline mean to you in aviation?",
            "How do you remain calm under pressure?"
        ],
        mistakes: [
            "Ignoring safety procedures.",
            "Treating training casually.",
            "Weak communication.",
            "Not preparing physically and mentally."
        ],
        dailyRoutine: [
            "Review one aviation topic daily.",
            "Practice checklist discipline.",
            "Keep health and sleep consistent.",
            "Work on communication and focus."
        ],
        nextSteps: [
            "Choose your aviation role.",
            "Check eligibility requirements.",
            "Build a strict prep plan.",
            "Stay consistent with health and study."
        ]
    },

    "creative-media": {
        label: "Creative, Media & Design",
        summary: "Creative careers depend on taste, storytelling, portfolio quality, and strong visual or communication skills.",
        skills: [
            ["Visual taste", "High", "Core to design and media."],
            ["Storytelling", "High", "Very important in creative work."],
            ["Tool proficiency", "High", "Figma, editing tools, or creative software."],
            ["Typography and layout", "High", "Essential for clean design."],
            ["Brand thinking", "Medium", "Useful in media and design."],
            ["Communication", "High", "Important for client and team work."],
            ["Iteration", "High", "Creative work improves through revisions."],
            ["Portfolio curation", "High", "Your portfolio is your proof."]
        ],
        projects: [
            {
                name: "Case study redesign",
                impact: "High",
                stack: ["Research", "Visual design", "Presentation"],
                why: "Shows process and taste."
            },
            {
                name: "Brand identity pack",
                impact: "High",
                stack: ["Logo", "Typography", "Color"],
                why: "Shows complete creative thinking."
            },
            {
                name: "Content sample set",
                impact: "Medium",
                stack: ["Writing", "Editing", "Publishing"],
                why: "Useful for media roles."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "Figma",
                url: "https://www.figma.com/",
                note: "Key UI/UX tool."
            },
            {
                type: "Reference",
                title: "Canva Design School",
                url: "https://www.canva.com/designschool/",
                note: "Useful for creative basics."
            },
            {
                type: "Reference",
                title: "Nielsen Norman Group",
                url: "https://www.nngroup.com/",
                note: "Strong UX principles."
            },
            {
                type: "Reference",
                title: "Adobe Learn",
                url: "https://www.adobe.com/learn.html",
                note: "Helpful for creative workflows."
            }
        ],
        phases: [
            {
                title: "Taste and fundamentals",
                focus: "Build taste, typography, and composition.",
                actions: [
                    "Study strong examples and copy them for practice.",
                    "Learn layout, hierarchy, and spacing.",
                    "Make small exercises regularly."
                ]
            },
            {
                title: "Tools and workflow",
                focus: "Get fast with the software.",
                actions: [
                    "Learn the main tools for your track.",
                    "Practice file organization and workflow.",
                    "Create repeatable design systems."
                ]
            },
            {
                title: "Portfolio work",
                focus: "Show problem-solving, not just visuals.",
                actions: [
                    "Create one strong case study.",
                    "Show before/after and your reasoning.",
                    "Keep the portfolio clean and focused."
                ]
            },
            {
                title: "Client/interview readiness",
                focus: "Explain your decisions clearly.",
                actions: [
                    "Practice presenting design choices.",
                    "Learn to take feedback well.",
                    "Improve your portfolio continuously."
                ]
            }
        ],
        interviewQuestions: [
            "Walk through your design process.",
            "Why did you make this layout choice?",
            "How did you handle feedback?",
            "How does this design solve a user problem?"
        ],
        mistakes: [
            "Making things pretty without solving the problem.",
            "Ignoring typography and spacing.",
            "Showing too many random works in one portfolio.",
            "Not explaining design decisions."
        ],
        dailyRoutine: [
            "Study one great design daily.",
            "Create or improve one visual asset.",
            "Write short notes on why it works.",
            "Review your portfolio quality weekly."
        ],
        nextSteps: [
            "Choose a creative sub-track.",
            "Build one case study.",
            "Improve your portfolio presentation.",
            "Practice explaining your work."
        ]
    },

    "education-human-services": {
        label: "Education, Research & Human Services",
        summary: "These careers depend on empathy, structured thinking, communication, research, and steady discipline.",
        skills: [
            ["Empathy", "High", "Important in people-focused work."],
            ["Communication", "High", "Needed in teaching and counselling."],
            ["Research", "High", "Important for academic and human-service work."],
            ["Organization", "High", "These roles need structure."],
            ["Writing", "High", "Useful for reports and teaching."],
            ["Presentation", "Medium", "Important for classes and seminars."],
            ["Listening", "High", "Crucial for counselling and support."],
            ["Consistency", "High", "These careers grow over time."]
        ],
        projects: [
            {
                name: "Lesson plan or curriculum sample",
                impact: "High",
                stack: ["Research", "Writing", "Presentation"],
                why: "Shows teaching ability."
            },
            {
                name: "Research summary",
                impact: "High",
                stack: ["Reading", "Analysis"],
                why: "Useful for academic roles."
            },
            {
                name: "Support or counselling case notes",
                impact: "Medium",
                stack: ["Documentation", "Empathy"],
                why: "Helpful for human service work."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "Google Scholar",
                url: "https://scholar.google.com/",
                note: "Useful for academic research."
            },
            {
                type: "Reference",
                title: "ERIC",
                url: "https://eric.ed.gov/",
                note: "Education research database."
            },
            {
                type: "Reference",
                title: "Khan Academy",
                url: "https://www.khanacademy.org/",
                note: "Useful for teaching practice and learning."
            },
            {
                type: "Reference",
                title: "APA resources",
                url: "https://www.apa.org/",
                note: "Helpful for psychology-related paths."
            }
        ],
        phases: [
            {
                title: "Knowledge base",
                focus: "Learn subject and people skills.",
                actions: [
                    "Build subject depth and communication skill.",
                    "Read and summarize key material.",
                    "Practice explaining clearly."
                ]
            },
            {
                title: "Practice and exposure",
                focus: "Work with people or research directly.",
                actions: [
                    "Assist, tutor, observe, or volunteer where possible.",
                    "Keep notes on what works and what doesn't.",
                    "Build patience and listening habits."
                ]
            },
            {
                title: "Evidence of skill",
                focus: "Create strong examples of your work.",
                actions: [
                    "Document lessons, research, or case work.",
                    "Build one or two portfolio items.",
                    "Ask for feedback and improve."
                ]
            },
            {
                title: "Career growth",
                focus: "Prepare for job, exam, or higher studies.",
                actions: [
                    "Refine your communication and interview answers.",
                    "Keep learning and teaching simultaneously.",
                    "Stay consistent for long-term growth."
                ]
            }
        ],
        interviewQuestions: [
            "Why do you want to work with people or teach?",
            "How do you handle difficult situations calmly?",
            "How do you explain complex ideas simply?",
            "What research or support experience do you have?"
        ],
        mistakes: [
            "Ignoring empathy and listening.",
            "Talking too much without understanding people.",
            "Not documenting your work.",
            "Expecting fast results in long-term careers."
        ],
        dailyRoutine: [
            "Read, reflect, and write daily.",
            "Practice communication every day.",
            "Take notes on human behavior and process.",
            "Review your learning weekly."
        ],
        nextSteps: [
            "Pick your people-focused path.",
            "Build one small portfolio item.",
            "Start a research or teaching notebook.",
            "Practice clear communication daily."
        ]
    },

    "agriculture-environment": {
        label: "Agriculture, Environment & Sustainability",
        summary: "These careers need practical thinking, science, field awareness, and long-term sustainability focus.",
        skills: [
            ["Environmental awareness", "High", "Critical for these careers."],
            ["Science basics", "High", "Useful across agriculture and environment."],
            ["Field observation", "High", "Important for real conditions."],
            ["Data tracking", "Medium", "Useful for measurement and planning."],
            ["Problem solving", "High", "Agricultural and environment work is practical."],
            ["Communication", "Medium", "Needed for advisory and community work."],
            ["Sustainability thinking", "High", "Long-term impact matters."],
            ["Adaptability", "High", "Field conditions change."]
        ],
        projects: [
            {
                name: "Sustainability report",
                impact: "High",
                stack: ["Research", "Charts", "Writing"],
                why: "Shows structured thinking."
            },
            {
                name: "Field observation log",
                impact: "High",
                stack: ["Notes", "Photos", "Analysis"],
                why: "Shows practical awareness."
            },
            {
                name: "Community awareness initiative",
                impact: "Medium",
                stack: ["Communication", "Planning"],
                why: "Shows real-world impact."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "FAO",
                url: "https://www.fao.org/",
                note: "Global agriculture and food resource."
            },
            {
                type: "Reference",
                title: "UN Environment Programme",
                url: "https://www.unep.org/",
                note: "Environmental reference."
            },
            {
                type: "Reference",
                title: "IPCC",
                url: "https://www.ipcc.ch/",
                note: "Climate science reference."
            },
            {
                type: "Reference",
                title: "National agricultural research sites",
                url: "https://www.google.com/",
                note: "Use official local sources too."
            }
        ],
        phases: [
            {
                title: "Basics and context",
                focus: "Learn science, land, water, and environment fundamentals.",
                actions: [
                    "Understand core concepts and local conditions.",
                    "Read about sustainable practices.",
                    "Build a habit of field observation."
                ]
            },
            {
                title: "Practical application",
                focus: "Apply knowledge to real-world conditions.",
                actions: [
                    "Track data and outcomes.",
                    "Compare methods and results.",
                    "Work with practical constraints."
                ]
            },
            {
                title: "Project and outreach",
                focus: "Create a useful field or awareness project.",
                actions: [
                    "Document your observations.",
                    "Explain findings simply.",
                    "Show measurable improvements."
                ]
            },
            {
                title: "Career development",
                focus: "Prepare for roles, exams, or higher studies.",
                actions: [
                    "Refine your specialization.",
                    "Build references and credibility.",
                    "Keep a long-term sustainability mindset."
                ]
            }
        ],
        interviewQuestions: [
            "How do you balance productivity and sustainability?",
            "What practical problem have you observed in the field?",
            "How would you explain a climate or agriculture issue simply?",
            "Why does this career matter to you?"
        ],
        mistakes: [
            "Ignoring local conditions.",
            "Focusing on theory only.",
            "Not measuring outcomes.",
            "Underestimating long-term impact."
        ],
        dailyRoutine: [
            "Read one practical article or report.",
            "Take one field note or observation.",
            "Track an environmental or agricultural concept.",
            "Review weekly sustainability ideas."
        ],
        nextSteps: [
            "Choose your specialization.",
            "Start a field observation notebook.",
            "Read official reports weekly.",
            "Build one awareness or field project."
        ]
    },

    "hospitality-logistics": {
        label: "Hospitality & Logistics",
        summary: "Hospitality and logistics careers depend on service, coordination, operations, and reliability.",
        skills: [
            ["Customer service", "High", "Important in hospitality."],
            ["Operations coordination", "High", "Critical in logistics."],
            ["Communication", "High", "Needed across both fields."],
            ["Time management", "High", "These roles are time-sensitive."],
            ["Problem solving", "High", "Daily issues require quick action."],
            ["Process thinking", "Medium", "Useful for scale and quality."],
            ["Attention to detail", "High", "Mistakes are costly."],
            ["Stress handling", "High", "The work can be busy."]
        ],
        projects: [
            {
                name: "Service improvement plan",
                impact: "High",
                stack: ["Process", "Feedback", "Reporting"],
                why: "Shows practical operations thinking."
            },
            {
                name: "Route or inventory tracker",
                impact: "High",
                stack: ["Spreadsheet", "Metrics"],
                why: "Useful for logistics roles."
            },
            {
                name: "Customer experience audit",
                impact: "Medium",
                stack: ["Observation", "Analysis"],
                why: "Demonstrates service awareness."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "IATA",
                url: "https://www.iata.org/",
                note: "Useful for travel and airline knowledge."
            },
            {
                type: "Reference",
                title: "Industry operations guides",
                url: "https://www.google.com/",
                note: "Use official operator resources."
            },
            {
                type: "Reference",
                title: "Supply chain basics",
                url: "https://www.investopedia.com/",
                note: "Useful for logistics and operations terms."
            },
            {
                type: "Reference",
                title: "Hospitality industry portals",
                url: "https://www.google.com/",
                note: "Use authentic industry resources."
            }
        ],
        phases: [
            {
                title: "Service and process basics",
                focus: "Learn service standards and operations basics.",
                actions: [
                    "Understand customer experience.",
                    "Learn the standard processes used in the industry.",
                    "Pay attention to detail."
                ]
            },
            {
                title: "Operational skills",
                focus: "Handle coordination and logistics.",
                actions: [
                    "Track tasks and timing.",
                    "Understand inventory or service flow.",
                    "Practice calm problem solving."
                ]
            },
            {
                title: "Project exposure",
                focus: "Build a practical operations example.",
                actions: [
                    "Create a service or logistics improvement plan.",
                    "Measure results.",
                    "Document the process clearly."
                ]
            },
            {
                title: "Role readiness",
                focus: "Prepare for interviews and real work.",
                actions: [
                    "Show examples of handling pressure.",
                    "Demonstrate communication and reliability.",
                    "Be ready for scenario-based questions."
                ]
            }
        ],
        interviewQuestions: [
            "How do you handle a customer or operations issue quickly?",
            "What does excellent service mean to you?",
            "How do you stay organized in busy environments?",
            "How would you improve a process?"
        ],
        mistakes: [
            "Ignoring process discipline.",
            "Not learning from service feedback.",
            "Losing composure under pressure.",
            "Overlooking details."
        ],
        dailyRoutine: [
            "Review one process or service principle daily.",
            "Practice communication and organization.",
            "Track one improvement idea every week.",
            "Stay calm and consistent."
        ],
        nextSteps: [
            "Choose hospitality or logistics focus.",
            "Study operations basics.",
            "Build one small improvement project.",
            "Practice scenario answers."
        ]
    },

    "sports-entertainment": {
        label: "Sports, Entertainment & Performance",
        summary: "Sports and entertainment careers need practice, discipline, creativity, and visible output.",
        skills: [
            ["Practice discipline", "High", "Performance depends on repetition."],
            ["Physical or creative conditioning", "High", "Core to these careers."],
            ["Teamwork", "High", "Many roles are collaborative."],
            ["Stage presence", "High", "Useful in entertainment and sports."],
            ["Feedback handling", "High", "Improvement needs feedback."],
            ["Consistency", "High", "Results come from routine."],
            ["Self promotion", "Medium", "Your work must be seen."],
            ["Stress control", "High", "Performance under pressure matters."]
        ],
        projects: [
            {
                name: "Performance portfolio",
                impact: "High",
                stack: ["Video", "Highlights", "Showreel"],
                why: "Shows your skill and progression."
            },
            {
                name: "Training improvement plan",
                impact: "High",
                stack: ["Tracking", "Metrics"],
                why: "Useful for sports growth."
            },
            {
                name: "Audience/content sample",
                impact: "Medium",
                stack: ["Media", "Publishing"],
                why: "Helps with visibility."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "Olympics",
                url: "https://olympics.com/",
                note: "Sports knowledge and standards."
            },
            {
                type: "Reference",
                title: "IMDb",
                url: "https://www.imdb.com/",
                note: "Entertainment industry reference."
            },
            {
                type: "Reference",
                title: "YouTube",
                url: "https://www.youtube.com/",
                note: "Useful for showreels and learning."
            },
            {
                type: "Reference",
                title: "Music or performance learning platforms",
                url: "https://www.google.com/",
                note: "Use the official platform for your field."
            }
        ],
        phases: [
            {
                title: "Fundamentals",
                focus: "Build base skill and discipline.",
                actions: [
                    "Practice daily.",
                    "Review performance videos or feedback.",
                    "Track improvement objectively."
                ]
            },
            {
                title: "Technique and confidence",
                focus: "Improve technique or creative delivery.",
                actions: [
                    "Work on weak points intentionally.",
                    "Learn from strong examples.",
                    "Build confidence in routine."
                ]
            },
            {
                title: "Portfolio and visibility",
                focus: "Show what you can do.",
                actions: [
                    "Create highlight reels or sample work.",
                    "Share progress consistently.",
                    "Collect testimonials or proof."
                ]
            },
            {
                title: "Career growth",
                focus: "Prepare for auditions, team selection, or advancement.",
                actions: [
                    "Refine your public presence.",
                    "Stay healthy and consistent.",
                    "Keep building proof of improvement."
                ]
            }
        ],
        interviewQuestions: [
            "How do you handle pressure in performance settings?",
            "What does your practice routine look like?",
            "How do you respond to feedback?",
            "How do you measure improvement?"
        ],
        mistakes: [
            "Practicing without structure.",
            "Ignoring recovery or rest.",
            "Not recording or reviewing performance.",
            "Expecting fast results without discipline."
        ],
        dailyRoutine: [
            "Practice daily with focus.",
            "Review one weakness and one strength.",
            "Track progress visually or numerically.",
            "Stay consistent with health and routine."
        ],
        nextSteps: [
            "Build a performance routine.",
            "Record proof of work.",
            "Set measurable improvement goals.",
            "Stay visible and consistent."
        ]
    },

    general: {
        label: "General",
        summary: "This path is a flexible fallback that turns almost any title into a practical roadmap.",
        skills: [
            ["Problem solving", "High", "Useful in almost every career."],
            ["Communication", "High", "Important in all professional work."],
            ["Learning discipline", "High", "Career growth depends on consistency."],
            ["Core tools", "Medium", "Use the tools relevant to the field."],
            ["Project thinking", "High", "Proof of work matters."],
            ["Planning", "High", "Helps turn goals into action."],
            ["Execution", "High", "Ideas only matter if shipped."],
            ["Adaptability", "High", "Jobs change; you need to adapt."]
        ],
        projects: [
            {
                name: "Career-aligned portfolio project",
                impact: "High",
                stack: ["Domain-specific tools", "Presentation"],
                why: "Shows you can turn goals into output."
            },
            {
                name: "Learning tracker",
                impact: "Medium",
                stack: ["Spreadsheet", "Notes"],
                why: "Helps with consistency and review."
            },
            {
                name: "Proof-of-skill case study",
                impact: "Medium",
                stack: ["Documentation", "Examples"],
                why: "Useful for interviews in any field."
            }
        ],
        resources: [
            {
                type: "Reference",
                title: "Roadmap.sh",
                url: "https://roadmap.sh/",
                note: "Good starting point for many fields."
            },
            {
                type: "Practice",
                title: "freeCodeCamp",
                url: "https://www.freecodecamp.org/",
                note: "Helpful for general learning discipline."
            },
            {
                type: "Docs",
                title: "Google Search and official docs",
                url: "https://www.google.com/",
                note: "Use authentic sources for your exact path."
            },
            {
                type: "Reference",
                title: "YouTube learning",
                url: "https://www.youtube.com/",
                note: "Useful for visual explanations."
            }
        ],
        phases: [
            {
                title: "Foundation",
                focus: "Understand the career and the required basics.",
                actions: [
                    "Identify the real core skills.",
                    "Make a simple study plan.",
                    "Start tracking progress."
                ]
            },
            {
                title: "Skill building",
                focus: "Build the top skills for the role.",
                actions: [
                    "Practice the main tools and concepts.",
                    "Learn by doing, not only reading.",
                    "Review mistakes weekly."
                ]
            },
            {
                title: "Project or proof work",
                focus: "Create evidence of skill.",
                actions: [
                    "Build a career-relevant project or case study.",
                    "Document your work clearly.",
                    "Share what you learned."
                ]
            },
            {
                title: "Interview readiness",
                focus: "Turn learning into opportunities.",
                actions: [
                    "Prepare your story.",
                    "Practice questions.",
                    "Apply consistently."
                ]
            }
        ],
        interviewQuestions: [
            "Why this career?",
            "What have you built or achieved?",
            "How do you learn fast?",
            "How do you stay consistent?"
        ],
        mistakes: [
            "Following random advice.",
            "Skipping the basics.",
            "Not building proof of work.",
            "Changing direction too often."
        ],
        dailyRoutine: [
            "Study one useful thing daily.",
            "Ship one small output weekly.",
            "Review your goals every weekend.",
            "Stay consistent for the long run."
        ],
        nextSteps: [
            "Choose one target path.",
            "Build a simple proof project.",
            "Track progress weekly.",
            "Use the roadmap as a guide, not a cage."
        ]
    }
};

function getCurrencyProfile(location) {
    const text = String(location || "").toLowerCase();

    if (text.includes("india")) {
        return { symbol: "₹", unit: "LPA", entry: [3, 6], mid: [6, 12], senior: [12, 24] };
    }

    if (text.includes("uk") || text.includes("united kingdom") || text.includes("london")) {
        return { symbol: "£", unit: "per year", entry: [28000, 40000], mid: [40000, 65000], senior: [65000, 95000] };
    }

    if (text.includes("europe") || text.includes("germany") || text.includes("france") || text.includes("netherlands") || text.includes("spain") || text.includes("italy")) {
        return { symbol: "€", unit: "per year", entry: [35000, 50000], mid: [50000, 75000], senior: [75000, 110000] };
    }

    if (text.includes("canada")) {
        return { symbol: "CA$", unit: "per year", entry: [55000, 80000], mid: [80000, 120000], senior: [120000, 170000] };
    }

    if (text.includes("australia")) {
        return { symbol: "A$", unit: "per year", entry: [60000, 85000], mid: [85000, 130000], senior: [130000, 180000] };
    }

    return { symbol: "$", unit: "per year", entry: [50000, 75000], mid: [75000, 115000], senior: [115000, 160000] };
}

function formatRange(profile, from, to) {
    if (profile.unit === "LPA") {
        return `${profile.symbol}${from}-${to} ${profile.unit}`;
    }

    return `${profile.symbol}${from.toLocaleString()}-${to.toLocaleString()} ${profile.unit}`;
}

function getDomainMultiplier(domain) {
    const map = {
        technology: 1.25,
        "core-engineering": 1.05,
        medical: 1.3,
        "commerce-finance": 1.2,
        business: 1.1,
        government: 1.0,
        law: 1.15,
        aviation: 1.2,
        "creative-media": 0.95,
        "education-human-services": 0.85,
        "agriculture-environment": 0.9,
        "hospitality-logistics": 0.88,
        "sports-entertainment": 0.95,
        "skilled-trades": 0.9,
        general: 1.0
    };

    return map[domain] || 1.0;
}

function scaleRange(range, factor) {
    return [
        Math.max(1, Math.round(range[0] * factor)),
        Math.max(1, Math.round(range[1] * factor))
    ];
}

function buildSalaryPath(domain, location, career) {
    const profile = getCurrencyProfile(location);
    const factor = getDomainMultiplier(domain);

    const entry = scaleRange(profile.entry, factor);
    const mid = scaleRange(profile.mid, factor);
    const senior = scaleRange(profile.senior, factor);

    return [
        {
            stage: "Entry level",
            role: `Junior ${career}`,
            range: formatRange(profile, entry[0], entry[1]),
            note: "Focus on internships, first role offers, and strong proof of skill."
        },
        {
            stage: "Mid level",
            role: `Working ${career}`,
            range: formatRange(profile, mid[0], mid[1]),
            note: "This stage usually comes after real experience and consistent growth."
        },
        {
            stage: "Senior level",
            role: `Senior ${career}`,
            range: formatRange(profile, senior[0], senior[1]),
            note: "Salary depends on depth, impact, specialization, and performance."
        }
    ];
}

function buildDailyRoutine(hours) {
    const h = parseHours(hours);
    const study = Math.max(1, Math.min(6, h));

    return [
        `Spend ${study} focused hours on the main career track.`,
        "Use the first block for fundamentals and the second block for practice.",
        "Build something small every day, even if it is incomplete.",
        "Write down what you learned and what still confuses you.",
        "Review your projects and improve one thing daily."
    ];
}

function buildNextSteps(career) {
    return [
        `Pick one primary project for ${career}.`,
        "Set up GitHub and create a clean repository.",
        "Follow the roadmap phase by phase, not randomly.",
        "Build one proof-of-skill project before moving to the next topic.",
        "Prepare a short explanation of your roadmap and your projects."
    ];
}

function buildDomainFallback({ career, level, hours, interests, goals, location, domain }) {
    const blueprint = DOMAIN_LIBRARY[domain] || DOMAIN_LIBRARY.general;
    const ctx = {
        career: titleCase(career),
        domainLabel: blueprint.label,
        level: titleCase(level),
        hours: String(hours),
        location: titleCase(location || "India"),
        goals: safeString(goals, "Not specified")
    };

    const levelText = String(level || "").toLowerCase();
    let baseScore = 58;

    if (levelText === "beginner") baseScore -= 8;
    if (levelText === "intermediate") baseScore += 2;
    if (levelText === "advanced") baseScore += 8;
    if (parseHours(hours) >= 4) baseScore += 8;
    if (parseHours(hours) >= 6) baseScore += 5;
    if (goals) baseScore += 4;
    if (interests) baseScore += 2;

    const difficultyMap = {
        beginner: "Moderate",
        intermediate: "Hard",
        advanced: "Very Hard"
    };

    const roadmap = makePhases(interpolate(blueprint.phases, ctx));
    const skills = makeSkills(interpolate(blueprint.skills, ctx).map((x) => x));
    const projects = makeProjects(interpolate(blueprint.projects, ctx).map((x) => x));
    const resources = makeResources(interpolate(blueprint.resources, ctx).map((x) => x));
    const interviewQuestions = interpolate(blueprint.interviewQuestions, ctx);
    const mistakes = interpolate(blueprint.mistakes, ctx);
    const dailyRoutine = interpolate(blueprint.dailyRoutine, ctx);
    const nextSteps = interpolate(blueprint.nextSteps, ctx);

    return {
        source: "local-fallback",
        domain,
        title: `${ctx.career} Roadmap`,
        score: clampScore(baseScore),
        difficulty: difficultyMap[levelText] || "Moderate",
        summary: `${blueprint.summary} This roadmap is tailored for ${ctx.career} and your current profile.`,
        roadmap,
        skills,
        projects,
        salaryPath: buildSalaryPath(domain, location, ctx.career),
        resources,
        mistakes,
        interviewQuestions,
        dailyRoutine,
        nextSteps
    };
}

function mergeRoadmap(raw, fallback, domain) {
    const clean = raw && typeof raw === "object" ? raw : {};
    const hasRoadmap = Array.isArray(clean.roadmap) && clean.roadmap.length > 0;
    const hasSkills = Array.isArray(clean.skills) && clean.skills.length > 0;
    const hasProjects = Array.isArray(clean.projects) && clean.projects.length > 0;
    const hasSalary = Array.isArray(clean.salaryPath) && clean.salaryPath.length > 0;
    const hasResources = Array.isArray(clean.resources) && clean.resources.length > 0;
    const hasMistakes = Array.isArray(clean.mistakes) && clean.mistakes.length > 0;
    const hasInterview = Array.isArray(clean.interviewQuestions) && clean.interviewQuestions.length > 0;
    const hasRoutine = Array.isArray(clean.dailyRoutine) && clean.dailyRoutine.length > 0;
    const hasNextSteps = Array.isArray(clean.nextSteps) && clean.nextSteps.length > 0;

    return {
        source: clean.source || "gemini",
        domain: clean.domain || domain || fallback.domain || "general",
        title: safeString(clean.title, fallback.title),
        score: clampScore(clean.score ?? fallback.score),
        difficulty: safeString(clean.difficulty, fallback.difficulty),
        summary: safeString(clean.summary, fallback.summary),
        roadmap: hasRoadmap
            ? normalizeArray(clean.roadmap).map((item, index) => ({
                phase: safeString(item?.phase, `Phase ${index + 1}`),
                title: safeString(item?.title, "Focus Area"),
                duration: safeString(item?.duration, "2-4 weeks"),
                focus: safeString(item?.focus, "Core skills and practice"),
                actions: normalizeArray(item?.actions).map((x) => safeString(x)).filter(Boolean)
            }))
            : fallback.roadmap,
        skills: hasSkills
            ? normalizeArray(clean.skills).map((item) => ({
                name: safeString(item?.name, "Skill"),
                priority: safeString(item?.priority, "Medium"),
                why: safeString(item?.why, "Important for the target role")
            }))
            : fallback.skills,
        projects: hasProjects
            ? normalizeArray(clean.projects).map((item) => ({
                name: safeString(item?.name, "Project"),
                impact: safeString(item?.impact, "Medium"),
                stack: normalizeArray(item?.stack).map((x) => safeString(x)).filter(Boolean),
                why: safeString(item?.why, "Builds portfolio value")
            }))
            : fallback.projects,
        salaryPath: hasSalary
            ? normalizeArray(clean.salaryPath).map((item) => ({
                stage: safeString(item?.stage, "Stage"),
                role: safeString(item?.role, "Role"),
                range: safeString(item?.range, "Varies"),
                note: safeString(item?.note, "Range depends on skills and market")
            }))
            : fallback.salaryPath,
        resources: hasResources
            ? normalizeArray(clean.resources).map((item) => ({
                type: safeString(item?.type, "Resource"),
                title: safeString(item?.title, "Learning resource"),
                url: safeString(item?.url, ""),
                note: safeString(item?.note, "Useful for learning")
            }))
            : fallback.resources,
        mistakes: hasMistakes
            ? normalizeArray(clean.mistakes).map((x) => safeString(x)).filter(Boolean)
            : fallback.mistakes,
        interviewQuestions: hasInterview
            ? normalizeArray(clean.interviewQuestions).map((x) => safeString(x)).filter(Boolean)
            : fallback.interviewQuestions,
        dailyRoutine: hasRoutine
            ? normalizeArray(clean.dailyRoutine).map((x) => safeString(x)).filter(Boolean)
            : fallback.dailyRoutine,
        nextSteps: hasNextSteps
            ? normalizeArray(clean.nextSteps).map((x) => safeString(x)).filter(Boolean)
            : fallback.nextSteps
    };
}

async function generateWithGemini(prompt) {
    const model = genAI.getGenerativeModel({
        model: MODEL,
        generationConfig: {
            temperature: 0.35,
            topP: 0.95,
            maxOutputTokens: 4096
        }
    });

    const result = await model.generateContent(prompt);
    return result.response.text();
}

app.post("/generate-roadmap", async (req, res) => {
    try {
        const career = safeString(req.body.career);
        const level = safeString(req.body.level);
        const hours = safeString(req.body.hours);
        const interests = safeString(req.body.interests);
        const goals = safeString(req.body.goals);
        const location = safeString(req.body.location, "India");
        const mode = safeString(req.body.mode, "roadmap");

        if (!career || !level || !hours || !interests) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields"
            });
        }

        const domain = inferDomain(career, interests, goals);
        const fallback = buildDomainFallback({ career, level, hours, interests, goals, location, domain });

        const prompt = `
You are CareerCompass AI, a career strategist for ANY career.

Career input: ${career}
Detected domain: ${domain}
Current level: ${level}
Study time per day: ${hours}
Interests: ${interests}
Goals: ${goals || "Not specified"}
Location: ${location}
Mode: ${mode}

Rules:
- Do not assume this is a software career.
- If the user is asking about medicine, use medicine skills and roadmap.
- If engineering, use the correct branch.
- If commerce or finance, use commerce, accounting, tax, banking, or finance.
- If government jobs, use exam prep, general studies, and interview prep.
- If law, use legal reasoning and writing.
- If aviation, use licensing and safety.
- If design or media, use portfolio and creative practice.
- If unknown, map to the nearest career domain intelligently.
- Return ONLY valid JSON.
- Do not include markdown or explanations.
- Be practical, realistic, and specific.

JSON schema:
{
  "title": "string",
  "score": 0-100,
  "difficulty": "Easy | Moderate | Hard | Very Hard",
  "summary": "string",
  "roadmap": [
    {
      "phase": "string",
      "title": "string",
      "duration": "string",
      "focus": "string",
      "actions": ["string", "string", "string"]
    }
  ],
  "skills": [
    {
      "name": "string",
      "priority": "Low | Medium | High",
      "why": "string"
    }
  ],
  "projects": [
    {
      "name": "string",
      "impact": "Low | Medium | High",
      "stack": ["string", "string"],
      "why": "string"
    }
  ],
  "salaryPath": [
    {
      "stage": "string",
      "role": "string",
      "range": "string",
      "note": "string"
    }
  ],
  "resources": [
    {
      "type": "string",
      "title": "string",
      "url": "string",
      "note": "string"
    }
  ],
  "mistakes": ["string"],
  "interviewQuestions": ["string"],
  "dailyRoutine": ["string"],
  "nextSteps": ["string"]
}

Make the roadmap useful for the user's exact career.
Make sure the sections are complete and grounded in the right domain.
        `.trim();

        let finalData;

        try {
            const rawText = await generateWithGemini(prompt);
            const parsed = extractJson(rawText);
            finalData = mergeRoadmap(parsed, fallback, domain);
        } catch (geminiError) {
            console.warn("Gemini failed, using local fallback:", geminiError.message);
            finalData = fallback;
        }

        return res.json({
            success: true,
            data: finalData
        });
    } catch (error) {
        console.error("Roadmap generation error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate roadmap",
            error: String(error.message || error)
        });
    }
});

app.listen(PORT, () => {
    console.log(`CareerCompass AI running on port ${PORT}`);
});