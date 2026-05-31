const CATEGORY_PROFILES = {
    medical: {
        label: "Medical & Healthcare",
        keywords: [
            "doctor", "surgeon", "physician", "mbbs", "md", "dentist", "orthodontist",
            "nurse", "pharmacist", "physiotherapist", "psychiatrist", "cardiologist",
            "neurologist", "dermatologist", "gynecologist", "pediatrician",
            "anesthesiologist", "pathologist", "optometrist", "radiologist",
            "public health", "nutritionist", "dietitian", "veterinarian"
        ],
        summary: "Medical and healthcare careers need science, ethics, patient communication, and disciplined long-term preparation.",
        difficulty: "Hard",
        scoreBase: 78,
        skills: [
            ["Biology and anatomy", "High", "Core foundation for clinical understanding."],
            ["Physiology", "High", "Needed to understand body function."],
            ["Patient communication", "High", "Critical for trust and care."],
            ["Diagnosis thinking", "High", "Important for clinical decisions."],
            ["Ethics and professionalism", "High", "Non-negotiable in healthcare."],
            ["Revision discipline", "High", "Medical prep is long-term and cumulative."],
            ["Clinical observation", "Medium", "Useful in practical settings."],
            ["Stress control", "Medium", "Important in high-pressure environments."]
        ],
        projects: [
            {
                name: "Health awareness case study",
                impact: "High",
                stack: ["Research", "Slides", "Communication"],
                why: "Shows public-health thinking and clarity."
            },
            {
                name: "Revision notebook system",
                impact: "High",
                stack: ["Notes", "Flashcards", "Tracking"],
                why: "Shows discipline and recall strategy."
            },
            {
                name: "Community health initiative",
                impact: "Medium",
                stack: ["Volunteering", "Documentation"],
                why: "Useful real-world exposure."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Science base",
                duration: "4-6 weeks",
                focus: "Build biology, chemistry, and anatomy fundamentals.",
                actions: [
                    "Revise the core syllabus daily.",
                    "Use active recall instead of passive reading.",
                    "Track weak topics and fix them early."
                ]
            },
            {
                phase: "Exam prep",
                title: "Entrance readiness",
                duration: "4-6 weeks",
                focus: "Convert theory into exam performance.",
                actions: [
                    "Solve previous year papers.",
                    "Practice timed mock tests.",
                    "Review mistakes the same day."
                ]
            },
            {
                phase: "Practical exposure",
                title: "Clinical exposure",
                duration: "4-6 weeks",
                focus: "Learn real patient-care workflows.",
                actions: [
                    "Observe real healthcare settings when possible.",
                    "Build communication and empathy.",
                    "Write short case summaries."
                ]
            },
            {
                phase: "Specialization",
                title: "Long-term path",
                duration: "Ongoing",
                focus: "Choose specialization after a strong base.",
                actions: [
                    "Commit to one specialization route.",
                    "Keep your revision system active.",
                    "Build a long-term study rhythm."
                ]
            }
        ],
        salary: ["₹4-8 LPA", "₹8-18 LPA", "₹18-50+ LPA"]
    },

    ece: {
        label: "ECE / Electronics",
        keywords: [
            "ece", "electronics engineer", "electronics design engineer", "electronics hardware engineer",
            "electronics test engineer", "embedded systems engineer", "embedded software engineer",
            "embedded firmware engineer", "firmware developer", "microcontroller engineer",
            "vlsi engineer", "vlsi design engineer", "vlsi verification engineer",
            "vlsi physical design engineer", "asic engineer", "asic design engineer",
            "asic verification engineer", "soc engineer", "rtl design engineer", "rtl verification engineer",
            "fpga engineer", "digital design engineer", "analog design engineer", "mixed signal engineer",
            "cmos engineer", "semiconductor engineer", "chip design engineer", "chip validation engineer",
            "semiconductor process engineer", "semiconductor manufacturing engineer",
            "wafer fabrication engineer", "lithography engineer", "yield engineer", "process integration engineer",
            "pcb design engineer", "pcb layout engineer", "circuit design engineer", "hardware engineer",
            "hardware validation engineer", "instrumentation engineer", "control systems engineer",
            "industrial automation engineer", "automation engineer", "robotics engineer",
            "iot engineer", "sensor engineer", "rf engineer", "rf design engineer",
            "microwave engineer", "antenna engineer", "satellite communication engineer",
            "telecommunication engineer", "5g engineer", "wireless communication engineer",
            "signal processing engineer", "dsp engineer", "optical communication engineer",
            "fiber optics engineer", "broadcast engineer", "audio electronics engineer",
            "video systems engineer", "consumer electronics engineer", "automotive electronics engineer",
            "ev electronics engineer", "battery management engineer", "power electronics engineer",
            "medical electronics engineer", "biomedical electronics engineer", "defense electronics engineer",
            "aerospace electronics engineer", "avionics engineer", "radar engineer",
            "navigation systems engineer", "drone electronics engineer", "drone systems engineer"
        ],
        summary: "ECE careers need strong fundamentals in electronics, signals, communication, embedded systems, and practical design.",
        difficulty: "Hard",
        scoreBase: 80,
        skills: [
            ["Analog and digital basics", "High", "Core ECE foundation."],
            ["Signals and systems", "High", "Important for communication and DSP."],
            ["Embedded C / firmware", "High", "Crucial for embedded and IoT roles."],
            ["VLSI / semiconductor basics", "High", "Needed for chip-related roles."],
            ["PCB and hardware understanding", "High", "Useful in real product work."],
            ["Communication systems", "High", "Essential for telecom/RF roles."],
            ["Problem solving", "High", "Core engineering capability."],
            ["Practical lab work", "Medium", "ECE is learned by building and testing."]
        ],
        projects: [
            {
                name: "Microcontroller sensor node",
                impact: "High",
                stack: ["Embedded C", "Sensors", "UART/I2C/SPI"],
                why: "Shows embedded and hardware integration."
            },
            {
                name: "PCB-based IoT device",
                impact: "High",
                stack: ["PCB design", "Firmware", "Connectivity"],
                why: "Strong portfolio project for ECE roles."
            },
            {
                name: "FPGA / digital logic project",
                impact: "High",
                stack: ["Verilog", "FPGA", "Simulation"],
                why: "Useful for VLSI and digital design interviews."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Electronics basics",
                duration: "4-6 weeks",
                focus: "Strengthen circuits, devices, and signal fundamentals.",
                actions: [
                    "Revise analog and digital electronics.",
                    "Practice circuit analysis daily.",
                    "Connect theory to lab experiments."
                ]
            },
            {
                phase: "Core build",
                title: "Embedded / VLSI / Communication",
                duration: "4-8 weeks",
                focus: "Choose your target ECE direction.",
                actions: [
                    "Pick embedded, VLSI, RF, or telecom focus.",
                    "Learn tools used in that sub-domain.",
                    "Build one project in the chosen direction."
                ]
            },
            {
                phase: "Portfolio",
                title: "Hands-on proof",
                duration: "4-6 weeks",
                focus: "Turn learning into visible work.",
                actions: [
                    "Document your circuits and simulations.",
                    "Show measurement or validation results.",
                    "Keep GitHub and README clean."
                ]
            },
            {
                phase: "Placement",
                title: "Interview readiness",
                duration: "Ongoing",
                focus: "Prepare for internships and core interviews.",
                actions: [
                    "Revise core subjects repeatedly.",
                    "Practice explaining projects clearly.",
                    "Prepare branch-specific interview answers."
                ]
            }
        ],
        salary: ["₹3.5-7 LPA", "₹7-14 LPA", "₹14-35+ LPA"]
    },

    engineering: {
        label: "Core Engineering",
        keywords: [
            "mechanical engineer", "civil engineer", "chemical engineer", "aerospace engineer",
            "automobile engineer", "industrial engineer", "production engineer", "mechatronics engineer",
            "mining engineer", "petroleum engineer", "marine engineer", "structural engineer",
            "environmental engineer", "renewable energy engineer", "solar engineer", "wind energy engineer"
        ],
        summary: "Core engineering careers need fundamentals, design thinking, analysis tools, and practical problem solving.",
        difficulty: "Hard",
        scoreBase: 76,
        skills: [
            ["Engineering mathematics", "High", "Needed across core branches."],
            ["Subject fundamentals", "High", "The base of all engineering work."],
            ["Design and analysis", "High", "Important in real industry tasks."],
            ["Tools and simulation", "High", "Simulation and CAD matter in practice."],
            ["Documentation", "Medium", "Reports and records are part of the job."],
            ["Communication", "Medium", "Needed for teamwork and interviews."],
            ["Problem solving", "High", "Engineering is applied problem solving."],
            ["Standards and safety", "High", "Critical in real projects."]
        ],
        projects: [
            {
                name: "Domain-specific design project",
                impact: "High",
                stack: ["CAD", "Analysis", "Documentation"],
                why: "Shows practical engineering output."
            },
            {
                name: "Simulation or model study",
                impact: "High",
                stack: ["Tools", "Graphs", "Report"],
                why: "Demonstrates applied reasoning."
            },
            {
                name: "Case study portfolio",
                impact: "Medium",
                stack: ["Notes", "Calculations", "Presentation"],
                why: "Helpful in interviews and internships."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Core concepts",
                duration: "4-6 weeks",
                focus: "Strengthen branch fundamentals and problem solving.",
                actions: [
                    "Revise theory and formulas.",
                    "Solve numerical problems daily.",
                    "Write short revision notes."
                ]
            },
            {
                phase: "Tools",
                title: "Software and analysis",
                duration: "4-8 weeks",
                focus: "Use the tools that matter in your branch.",
                actions: [
                    "Learn the main tool stack.",
                    "Practice with small lab-style tasks.",
                    "Understand limitations of the tools."
                ]
            },
            {
                phase: "Projects",
                title: "Practical output",
                duration: "4-6 weeks",
                focus: "Build something relevant and documented.",
                actions: [
                    "Choose one serious project.",
                    "Document design choices.",
                    "Show results clearly."
                ]
            },
            {
                phase: "Placement",
                title: "Interview prep",
                duration: "Ongoing",
                focus: "Turn projects into confidence.",
                actions: [
                    "Revise branch fundamentals.",
                    "Practice project explanation.",
                    "Prepare for technical questions."
                ]
            }
        ],
        salary: ["₹3-6 LPA", "₹6-12 LPA", "₹12-30+ LPA"]
    },

    finance: {
        label: "Finance & Commerce",
        keywords: [
            "ca", "cma", "cs", "accountant", "auditor", "tax consultant", "financial analyst",
            "investment banker", "portfolio manager", "wealth manager", "risk analyst",
            "equity research analyst", "treasury analyst", "credit analyst", "actuary"
        ],
        summary: "Finance careers reward number sense, accounting discipline, analysis, compliance, and communication.",
        difficulty: "Hard",
        scoreBase: 74,
        skills: [
            ["Accounting basics", "High", "Foundation for commerce roles."],
            ["Financial analysis", "High", "Used in decisions and forecasting."],
            ["Excel and spreadsheets", "High", "Daily finance tool."],
            ["Tax and compliance", "High", "Very important in real work."],
            ["Business understanding", "Medium", "Helps interpret the numbers."],
            ["Attention to detail", "High", "Finance work punishes mistakes."],
            ["Communication", "High", "Needed for clients and interviews."],
            ["Market awareness", "Medium", "Useful for finance roles."]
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
                name: "Company analysis case study",
                impact: "Medium",
                stack: ["Research", "Presentation"],
                why: "Shows commercial understanding."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Accounting and concepts",
                duration: "4-6 weeks",
                focus: "Build finance basics and data discipline.",
                actions: [
                    "Understand accounting and economics basics.",
                    "Practice calculations and case questions.",
                    "Use spreadsheets every day."
                ]
            },
            {
                phase: "Specialization",
                title: "Choose your sub-path",
                duration: "4-8 weeks",
                focus: "CA, CMA, finance, tax, audit, or analytics.",
                actions: [
                    "Pick one sub-path and stay focused.",
                    "Learn role-specific tools and rules.",
                    "Build a focused revision cycle."
                ]
            },
            {
                phase: "Practical work",
                title: "Models and reports",
                duration: "4-6 weeks",
                focus: "Turn theory into useful analysis.",
                actions: [
                    "Build one financial model.",
                    "Read annual reports.",
                    "Document your findings clearly."
                ]
            },
            {
                phase: "Career readiness",
                title: "Interview and exam prep",
                duration: "Ongoing",
                focus: "Prepare for selection and growth.",
                actions: [
                    "Practice technical and situational questions.",
                    "Refine your resume and profile.",
                    "Work on clear communication."
                ]
            }
        ],
        salary: ["₹3-7 LPA", "₹7-15 LPA", "₹15-40+ LPA"]
    },

    law: {
        label: "Law",
        keywords: [
            "lawyer", "advocate", "judge", "legal advisor", "legal consultant", "public prosecutor",
            "corporate lawyer", "criminal lawyer", "civil lawyer", "family lawyer",
            "tax lawyer", "intellectual property lawyer", "cyber law specialist", "arbitrator"
        ],
        summary: "Law careers depend on reading, reasoning, writing, argument structure, and ethical conduct.",
        difficulty: "Hard",
        scoreBase: 73,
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
        roadmap: [
            {
                phase: "Foundation",
                title: "Reading and reasoning",
                duration: "4-6 weeks",
                focus: "Build legal reading habits and structure.",
                actions: [
                    "Read cases and statutes regularly.",
                    "Summarize each case clearly.",
                    "Practice argument structure."
                ]
            },
            {
                phase: "Preparation",
                title: "Admissions or law school",
                duration: "4-8 weeks",
                focus: "Prepare for entrance or academic requirements.",
                actions: [
                    "Follow the required entrance path.",
                    "Strengthen writing and comprehension.",
                    "Use mocks and revision."
                ]
            },
            {
                phase: "Practice",
                title: "Exposure and internships",
                duration: "4-6 weeks",
                focus: "Learn by observing real legal work.",
                actions: [
                    "Intern or observe legal work if possible.",
                    "Write case briefs and notes.",
                    "Practice speaking clearly."
                ]
            },
            {
                phase: "Specialization",
                title: "Choose your branch",
                duration: "Ongoing",
                focus: "Litigation, corporate, civil, criminal, or public law.",
                actions: [
                    "Pick a specialty based on interest.",
                    "Build a focused reading list.",
                    "Prepare for interview questions."
                ]
            }
        ],
        salary: ["₹3-6 LPA", "₹6-12 LPA", "₹12-35+ LPA"]
    },

    government: {
        label: "Government & Public Service",
        keywords: [
            "ias", "ips", "ifs", "irs", "ssc", "bank po", "bank clerk", "rbi",
            "railway officer", "railway technician", "state psc", "police officer",
            "sub inspector", "constable", "defence officer", "army officer", "navy officer",
            "air force officer", "customs officer", "excise officer", "forest officer",
            "food inspector", "drug inspector", "revenue officer", "assistant commissioner"
        ],
        summary: "Government careers need broad knowledge, discipline, current affairs, and exam consistency.",
        difficulty: "Hard",
        scoreBase: 72,
        skills: [
            ["General studies", "High", "Core for most exams."],
            ["Current affairs", "High", "Very important for selection."],
            ["Reasoning and aptitude", "High", "Common in exams."],
            ["Reading comprehension", "High", "Needed in most tests."],
            ["Writing clarity", "Medium", "Important for mains and interviews."],
            ["Interview confidence", "Medium", "Essential in final stages."],
            ["Discipline", "High", "Prep is long term."],
            ["Revision strategy", "High", "Without revision, prep fails."]
        ],
        projects: [
            {
                name: "Current affairs notebook",
                impact: "High",
                stack: ["Daily notes", "Revision"],
                why: "Shows consistency."
            },
            {
                name: "Mock test tracker",
                impact: "High",
                stack: ["Spreadsheet", "Analysis"],
                why: "Helps improve performance."
            },
            {
                name: "Essay and answer practice",
                impact: "Medium",
                stack: ["Writing", "Review"],
                why: "Useful for mains and descriptive tests."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Syllabus understanding",
                duration: "4-6 weeks",
                focus: "Learn the exam structure and syllabus clearly.",
                actions: [
                    "Study the exact syllabus.",
                    "Make short notes.",
                    "Build a timetable and follow it."
                ]
            },
            {
                phase: "Knowledge build",
                title: "Static + current affairs",
                duration: "4-8 weeks",
                focus: "Build static and dynamic knowledge together.",
                actions: [
                    "Read current affairs daily.",
                    "Revise static topics weekly.",
                    "Practice MCQs and reasoning."
                ]
            },
            {
                phase: "Performance",
                title: "Mocks and analysis",
                duration: "4-6 weeks",
                focus: "Turn knowledge into scores.",
                actions: [
                    "Take timed tests.",
                    "Analyze mistakes.",
                    "Fix weak areas immediately."
                ]
            },
            {
                phase: "Selection",
                title: "Interview and writing",
                duration: "Ongoing",
                focus: "Prepare for the final stage.",
                actions: [
                    "Practice speaking clearly.",
                    "Improve essay writing.",
                    "Stay calm and consistent."
                ]
            }
        ],
        salary: ["₹4-8 LPA", "₹8-18 LPA", "₹18-40+ LPA"]
    },

    creative: {
        label: "Creative, Media & Design",
        keywords: [
            "ui designer", "ux designer", "graphic designer", "motion designer", "animator",
            "3d artist", "fashion designer", "interior designer", "architect", "industrial designer",
            "illustrator", "journalist", "news reporter", "news anchor", "editor", "copywriter",
            "technical writer", "public relations", "blogger", "podcaster", "content strategist",
            "content creator", "video editor", "cinematographer", "actor", "director", "producer",
            "singer", "music producer", "composer", "dancer", "choreographer", "filmmaker"
        ],
        summary: "Creative careers depend on taste, storytelling, portfolio quality, and strong visual or communication skills.",
        difficulty: "Moderate",
        scoreBase: 68,
        skills: [
            ["Visual taste", "High", "Core to design and media."],
            ["Storytelling", "High", "Very important in creative work."],
            ["Tool proficiency", "High", "Use the right creative software."],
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
        roadmap: [
            {
                phase: "Foundation",
                title: "Taste and fundamentals",
                duration: "4-6 weeks",
                focus: "Build taste, typography, and composition.",
                actions: [
                    "Study strong examples.",
                    "Learn layout and hierarchy.",
                    "Make small exercises regularly."
                ]
            },
            {
                phase: "Workflow",
                title: "Tools and speed",
                duration: "4-8 weeks",
                focus: "Get fast with the software.",
                actions: [
                    "Learn the main tools for your track.",
                    "Practice file organization.",
                    "Create repeatable design systems."
                ]
            },
            {
                phase: "Portfolio",
                title: "Case studies",
                duration: "4-6 weeks",
                focus: "Show problem-solving, not just visuals.",
                actions: [
                    "Create one strong case study.",
                    "Show reasoning and process.",
                    "Keep the portfolio clean."
                ]
            },
            {
                phase: "Readiness",
                title: "Client / interview prep",
                duration: "Ongoing",
                focus: "Explain your decisions clearly.",
                actions: [
                    "Practice presenting design choices.",
                    "Learn to take feedback well.",
                    "Improve your portfolio continuously."
                ]
            }
        ],
        salary: ["₹3-6 LPA", "₹6-15 LPA", "₹15-35+ LPA"]
    },

    aviation: {
        label: "Aviation",
        keywords: [
            "pilot", "commercial pilot", "air traffic controller", "aircraft maintenance engineer",
            "cabin crew", "airport manager", "flight instructor", "flight dispatcher",
            "aviation safety officer", "drone pilot", "drone engineer", "drone operator"
        ],
        summary: "Aviation careers need strict discipline, safety thinking, technical understanding, and calm under pressure.",
        difficulty: "Hard",
        scoreBase: 77,
        skills: [
            ["Safety mindset", "High", "Aviation is safety-first."],
            ["Technical basics", "High", "Important for systems and operations."],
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
                why: "Helps in interviews and discussions."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Eligibility and basics",
                duration: "4-6 weeks",
                focus: "Understand the route and requirements.",
                actions: [
                    "Learn the rules and training path.",
                    "Build communication skills.",
                    "Keep health and discipline standards high."
                ]
            },
            {
                phase: "Training",
                title: "Licensing and certification",
                duration: "4-8 weeks",
                focus: "Follow formal aviation training carefully.",
                actions: [
                    "Prepare for required exams or licenses.",
                    "Learn safety and procedures.",
                    "Practice checklist discipline."
                ]
            },
            {
                phase: "Exposure",
                title: "Operational readiness",
                duration: "4-6 weeks",
                focus: "Understand real airline or airport work.",
                actions: [
                    "Study operations and environment.",
                    "Observe protocols and teamwork.",
                    "Strengthen communication and timing."
                ]
            },
            {
                phase: "Advancement",
                title: "Experience and specialization",
                duration: "Ongoing",
                focus: "Build confidence and role depth.",
                actions: [
                    "Track training milestones.",
                    "Keep a strict review routine.",
                    "Prepare for role-specific questions."
                ]
            }
        ],
        salary: ["₹6-12 LPA", "₹12-25 LPA", "₹25-60+ LPA"]
    },

    science: {
        label: "Science & Research",
        keywords: [
            "scientist", "physicist", "chemist", "biologist", "astronomer",
            "research scientist", "geneticist", "biotechnologist", "ecologist",
            "epidemiologist", "forensic scientist", "climate scientist", "space scientist",
            "particle physicist", "bioinformatician", "research fellow", "microbiologist"
        ],
        summary: "Science and research careers need curiosity, method, experimentation, analysis, and patience.",
        difficulty: "Hard",
        scoreBase: 75,
        skills: [
            ["Research methods", "High", "Core scientific workflow."],
            ["Data analysis", "High", "Used to interpret results."],
            ["Experimental design", "High", "Needed for valid outcomes."],
            ["Technical writing", "High", "Important for papers and reports."],
            ["Domain knowledge", "High", "Science is depth-heavy."],
            ["Observation", "Medium", "Useful in lab and field work."],
            ["Patience", "High", "Research takes time."],
            ["Critical thinking", "High", "Core to scientific rigor."]
        ],
        projects: [
            {
                name: "Research summary paper",
                impact: "High",
                stack: ["Reading", "Analysis", "Writing"],
                why: "Shows academic thinking."
            },
            {
                name: "Data analysis notebook",
                impact: "High",
                stack: ["Spreadsheet / Python", "Charts", "Notes"],
                why: "Useful for research roles."
            },
            {
                name: "Mini experiment log",
                impact: "Medium",
                stack: ["Observation", "Documentation"],
                why: "Shows method and discipline."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Core theory",
                duration: "4-6 weeks",
                focus: "Build the scientific base.",
                actions: [
                    "Study the main concepts deeply.",
                    "Write short summaries.",
                    "Learn how experiments are evaluated."
                ]
            },
            {
                phase: "Methods",
                title: "Research workflow",
                duration: "4-8 weeks",
                focus: "Learn the scientific process.",
                actions: [
                    "Read papers and references.",
                    "Practice data analysis.",
                    "Learn to document outcomes."
                ]
            },
            {
                phase: "Project",
                title: "Proof of work",
                duration: "4-6 weeks",
                focus: "Show applied science ability.",
                actions: [
                    "Build one research-style project.",
                    "Collect or analyze data.",
                    "Document your findings cleanly."
                ]
            },
            {
                phase: "Career",
                title: "Specialization",
                duration: "Ongoing",
                focus: "Choose the sub-field that fits you.",
                actions: [
                    "Pick a niche and go deeper.",
                    "Continue reading current literature.",
                    "Prepare for interviews and higher study."
                ]
            }
        ],
        salary: ["₹4-8 LPA", "₹8-18 LPA", "₹18-45+ LPA"]
    },

    education: {
        label: "Education & Human Services",
        keywords: [
            "teacher", "professor", "lecturer", "principal", "research scholar",
            "academic coordinator", "education consultant", "psychologist", "clinical psychologist",
            "counsellor", "counselor", "therapist", "social worker", "behavioral scientist",
            "sociologist", "political scientist"
        ],
        summary: "Education and human-service careers depend on empathy, clarity, structure, and steady human communication.",
        difficulty: "Moderate",
        scoreBase: 66,
        skills: [
            ["Empathy", "High", "Important in people-focused work."],
            ["Communication", "High", "Needed in teaching and counselling."],
            ["Research", "High", "Important for academic work."],
            ["Organization", "High", "These roles need structure."],
            ["Writing", "High", "Useful for reports and teaching."],
            ["Presentation", "Medium", "Important for classes and seminars."],
            ["Listening", "High", "Crucial for support work."],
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
                name: "Support case notes",
                impact: "Medium",
                stack: ["Documentation", "Empathy"],
                why: "Helpful for human-service work."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Subject depth",
                duration: "4-6 weeks",
                focus: "Learn the subject and the people skill.",
                actions: [
                    "Build subject depth.",
                    "Practice clear explanation.",
                    "Write notes and examples."
                ]
            },
            {
                phase: "Practice",
                title: "Real exposure",
                duration: "4-8 weeks",
                focus: "Work with people or content directly.",
                actions: [
                    "Tutor, observe, or volunteer where possible.",
                    "Keep notes on what works.",
                    "Build patience and listening habits."
                ]
            },
            {
                phase: "Proof",
                title: "Portfolio or evidence",
                duration: "4-6 weeks",
                focus: "Create strong examples of your work.",
                actions: [
                    "Document lessons or research.",
                    "Build portfolio items.",
                    "Ask for feedback and improve."
                ]
            },
            {
                phase: "Growth",
                title: "Interview / higher study",
                duration: "Ongoing",
                focus: "Prepare for job, exam, or higher studies.",
                actions: [
                    "Refine your communication.",
                    "Keep learning and teaching.",
                    "Stay consistent for long-term growth."
                ]
            }
        ],
        salary: ["₹3-6 LPA", "₹6-12 LPA", "₹12-30+ LPA"]
    },

    agriculture: {
        label: "Agriculture & Environment",
        keywords: [
            "farmer", "agricultural scientist", "agricultural officer", "agribusiness",
            "horticulturist", "food technologist", "dairy technologist", "environmental scientist",
            "climate analyst", "sustainability consultant", "solar engineer", "wind energy engineer",
            "renewable energy", "conservation officer", "soil scientist", "farm manager"
        ],
        summary: "Agriculture and environmental careers need practical thinking, science, field awareness, and sustainability focus.",
        difficulty: "Moderate",
        scoreBase: 67,
        skills: [
            ["Environmental awareness", "High", "Critical for these careers."],
            ["Science basics", "High", "Useful across agriculture and environment."],
            ["Field observation", "High", "Important for real conditions."],
            ["Data tracking", "Medium", "Useful for measurement and planning."],
            ["Problem solving", "High", "Practical work needs this."],
            ["Communication", "Medium", "Needed for advisory work."],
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
        roadmap: [
            {
                phase: "Foundation",
                title: "Basics and context",
                duration: "4-6 weeks",
                focus: "Learn science, land, water, and environment fundamentals.",
                actions: [
                    "Understand core concepts.",
                    "Read about sustainable practices.",
                    "Build a habit of field observation."
                ]
            },
            {
                phase: "Practice",
                title: "Real application",
                duration: "4-8 weeks",
                focus: "Apply knowledge to real-world conditions.",
                actions: [
                    "Track data and outcomes.",
                    "Compare methods and results.",
                    "Work with practical constraints."
                ]
            },
            {
                phase: "Project",
                title: "Field or awareness work",
                duration: "4-6 weeks",
                focus: "Create a useful project.",
                actions: [
                    "Document observations.",
                    "Explain findings simply.",
                    "Show measurable improvements."
                ]
            },
            {
                phase: "Career",
                title: "Growth path",
                duration: "Ongoing",
                focus: "Prepare for roles, exams, or higher study.",
                actions: [
                    "Refine your specialization.",
                    "Build references and credibility.",
                    "Stay long-term focused."
                ]
            }
        ],
        salary: ["₹3-6 LPA", "₹6-12 LPA", "₹12-28+ LPA"]
    },

    hospitality: {
        label: "Hospitality & Logistics",
        keywords: [
            "hotel manager", "restaurant manager", "chef", "executive chef", "event manager",
            "travel consultant", "tour guide", "cruise manager", "hospitality manager",
            "catering manager", "resort manager", "logistics", "supply chain", "warehouse", "transport", "tourism"
        ],
        summary: "Hospitality and logistics careers depend on service, coordination, operations, and reliability.",
        difficulty: "Moderate",
        scoreBase: 65,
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
        roadmap: [
            {
                phase: "Foundation",
                title: "Service basics",
                duration: "4-6 weeks",
                focus: "Learn service standards and operations basics.",
                actions: [
                    "Understand customer experience.",
                    "Learn standard industry processes.",
                    "Pay attention to detail."
                ]
            },
            {
                phase: "Practice",
                title: "Operational skill",
                duration: "4-8 weeks",
                focus: "Handle coordination and logistics.",
                actions: [
                    "Track tasks and timing.",
                    "Understand inventory or service flow.",
                    "Practice calm problem solving."
                ]
            },
            {
                phase: "Project",
                title: "Practical improvement",
                duration: "4-6 weeks",
                focus: "Build a practical operations example.",
                actions: [
                    "Create a service or logistics improvement plan.",
                    "Measure results.",
                    "Document the process clearly."
                ]
            },
            {
                phase: "Career",
                title: "Role readiness",
                duration: "Ongoing",
                focus: "Prepare for interviews and real work.",
                actions: [
                    "Show examples of handling pressure.",
                    "Demonstrate communication and reliability.",
                    "Be ready for scenario-based questions."
                ]
            }
        ],
        salary: ["₹3-5 LPA", "₹5-10 LPA", "₹10-25+ LPA"]
    },

    sports: {
        label: "Sports & Performance",
        keywords: [
            "athlete", "cricketer", "footballer", "badminton player", "tennis player",
            "sports coach", "sports analyst", "sports psychologist", "fitness trainer",
            "strength coach", "sports physiotherapist", "coach"
        ],
        summary: "Sports careers need practice, discipline, recovery, performance, and visible proof of improvement.",
        difficulty: "Moderate",
        scoreBase: 69,
        skills: [
            ["Practice discipline", "High", "Performance depends on repetition."],
            ["Physical conditioning", "High", "Core to these careers."],
            ["Teamwork", "High", "Many roles are collaborative."],
            ["Feedback handling", "High", "Improvement needs feedback."],
            ["Consistency", "High", "Results come from routine."],
            ["Self promotion", "Medium", "Your work must be seen."],
            ["Stress control", "High", "Performance under pressure matters."],
            ["Recovery", "High", "Rest is part of progress."]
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
                why: "Useful for growth."
            },
            {
                name: "Audience/content sample",
                impact: "Medium",
                stack: ["Media", "Publishing"],
                why: "Helps with visibility."
            }
        ],
        roadmap: [
            {
                phase: "Foundation",
                title: "Base fitness / skill",
                duration: "4-6 weeks",
                focus: "Build base skill and discipline.",
                actions: [
                    "Practice daily.",
                    "Review performance or feedback.",
                    "Track improvement objectively."
                ]
            },
            {
                phase: "Technique",
                title: "Improve weak points",
                duration: "4-8 weeks",
                focus: "Build sharper performance.",
                actions: [
                    "Work on weak points intentionally.",
                    "Learn from strong examples.",
                    "Build confidence in routine."
                ]
            },
            {
                phase: "Visibility",
                title: "Portfolio and proof",
                duration: "4-6 weeks",
                focus: "Show what you can do.",
                actions: [
                    "Create highlight reels or sample work.",
                    "Share progress consistently.",
                    "Collect testimonials or proof."
                ]
            },
            {
                phase: "Career",
                title: "Advancement",
                duration: "Ongoing",
                focus: "Prepare for selection or advancement.",
                actions: [
                    "Refine your presence.",
                    "Stay healthy and consistent.",
                    "Keep building proof of improvement."
                ]
            }
        ],
        salary: ["₹2-5 LPA", "₹5-15 LPA", "₹15-50+ LPA"]
    },

    technology: {
        label: "Technology",
        keywords: [
            "software engineer", "frontend developer", "backend developer", "full stack developer",
            "mobile app developer", "android developer", "ios developer", "data scientist",
            "data analyst", "ai engineer", "machine learning engineer", "cloud engineer",
            "devops engineer", "cybersecurity analyst", "system administrator",
            "database administrator", "game developer", "blockchain developer", "product manager"
        ],
        summary: "Technology careers reward fundamentals, projects, deployment, debugging, and strong problem solving.",
        difficulty: "Hard",
        scoreBase: 75,
        skills: [
            ["Programming basics", "High", "Core for nearly every tech role."],
            ["Data structures", "High", "Important for interviews and design."],
            ["APIs and HTTP", "High", "Used in modern products."],
            ["Git and GitHub", "High", "Needed for collaboration and portfolio."],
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
                why: "Shows product thinking and polish."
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
        roadmap: [
            {
                phase: "Foundation",
                title: "Core programming",
                duration: "4-6 weeks",
                focus: "Build coding fundamentals and workflow discipline.",
                actions: [
                    "Learn the main syntax and problem-solving patterns.",
                    "Practice one small exercise daily.",
                    "Set up GitHub and push every project."
                ]
            },
            {
                phase: "Core skills",
                title: "APIs and debugging",
                duration: "4-8 weeks",
                focus: "Learn data flow and issue resolution.",
                actions: [
                    "Understand requests, responses, and state.",
                    "Build a small project that uses an API.",
                    "Document your work in a README."
                ]
            },
            {
                phase: "Portfolio",
                title: "Polished projects",
                duration: "4-6 weeks",
                focus: "Ship 2-3 useful projects.",
                actions: [
                    "Build something useful, not just a clone.",
                    "Focus on clean UI and clear features.",
                    "Deploy at least one project online."
                ]
            },
            {
                phase: "Career",
                title: "Interview readiness",
                duration: "Ongoing",
                focus: "Turn projects into a job story.",
                actions: [
                    "Prepare to explain architecture and tradeoffs.",
                    "Practice common interview questions.",
                    "Refine your resume and GitHub profile."
                ]
            }
        ],
        salary: ["₹4-8 LPA", "₹8-18 LPA", "₹18-40+ LPA"]
    },

    general: {
        label: "General",
        keywords: [],
        summary: "This path is a flexible fallback that turns almost any title into a practical roadmap.",
        difficulty: "Moderate",
        scoreBase: 60,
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
        roadmap: [
            {
                phase: "Foundation",
                title: "Understand the path",
                duration: "4-6 weeks",
                focus: "Identify the real core skills.",
                actions: [
                    "Make a simple study plan.",
                    "Start tracking progress.",
                    "Pick one clear direction."
                ]
            },
            {
                phase: "Skill build",
                title: "Learn by doing",
                duration: "4-8 weeks",
                focus: "Build the top skills for the role.",
                actions: [
                    "Practice the main tools and concepts.",
                    "Learn by building, not only reading.",
                    "Review mistakes weekly."
                ]
            },
            {
                phase: "Proof",
                title: "Project or case study",
                duration: "4-6 weeks",
                focus: "Create evidence of skill.",
                actions: [
                    "Build a career-relevant project.",
                    "Document your work clearly.",
                    "Share what you learned."
                ]
            },
            {
                phase: "Career",
                title: "Interview readiness",
                duration: "Ongoing",
                focus: "Turn learning into opportunities.",
                actions: [
                    "Prepare your story.",
                    "Practice questions.",
                    "Apply consistently."
                ]
            }
        ],
        salary: ["Varies", "Varies", "Varies"]
    }
};

function normalizeText(value) {
    return String(value || "").toLowerCase().trim();
}

function safeString(value, fallback = "") {
    const text = String(value ?? "").trim();
    return text || fallback;
}

function parseHours(hours) {
    const n = Number(String(hours ?? "").replace(/[^\d.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 2;
}

function clampScore(score) {
    const n = Number(score);
    if (Number.isNaN(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
}

function detectCategory(career, interests = "", goals = "") {
    const text = `${career} ${interests} ${goals}`.toLowerCase();

    for (const [key, profile] of Object.entries(CATEGORY_PROFILES)) {
        if (key === "general") continue;
        if (profile.keywords.some((kw) => text.includes(kw))) return key;
    }

    return "general";
}

function buildSalary(category, location, career) {
    const profile = CATEGORY_PROFILES[category] || CATEGORY_PROFILES.general;
    const loc = normalizeText(location);
    const multiplier = loc.includes("india") ? 1 : 1.2;

    const values = profile.salary.map((item, index) => {
        if (typeof item === "string" && item.toLowerCase().includes("varies")) return item;

        const parts = item.match(/₹(\d+)-(\d+)/);
        if (!parts) return item;
        const a = Math.round(Number(parts[1]) * multiplier);
        const b = Math.round(Number(parts[2]) * multiplier);
        return `₹${a}-${b} LPA`;
    });

    return [
        {
            stage: "Entry level",
            role: `Junior ${career}`,
            range: values[0],
            note: "Focus on internships, first offers, and proof of skill."
        },
        {
            stage: "Mid level",
            role: `Working ${career}`,
            range: values[1],
            note: "This stage comes after real experience and consistent growth."
        },
        {
            stage: "Senior level",
            role: `Senior ${career}`,
            range: values[2],
            note: "Salary depends on depth, impact, specialization, and performance."
        }
    ];
}

function buildRoadmap(category, career, level, hours) {
    const profile = CATEGORY_PROFILES[category] || CATEGORY_PROFILES.general;
    const studyHours = parseHours(hours);
    const levelText = normalizeText(level);

    let baseScore = profile.scoreBase;
    if (levelText === "beginner") baseScore -= 6;
    if (levelText === "intermediate") baseScore += 2;
    if (levelText === "advanced") baseScore += 8;
    if (studyHours >= 4) baseScore += 5;
    if (studyHours >= 6) baseScore += 4;

    return {
        source: "career-expansion",
        title: `${career} Roadmap`,
        score: clampScore(baseScore),
        difficulty: profile.difficulty,
        summary: `${profile.summary} This roadmap is tailored for ${career} and your current profile.`,
        roadmap: profile.roadmap,
        skills: profile.skills.map(([name, priority, why]) => ({ name, priority, why })),
        projects: profile.projects,
        salaryPath: buildSalary(category, "India", career),
        resources: [
            {
                type: "Reference",
                title: "Official learning resources",
                url: "https://www.google.com/",
                note: "Use official or trusted sources for your exact branch."
            },
            {
                type: "Practice",
                title: "YouTube / course platform",
                url: "https://www.youtube.com/",
                note: "Good for visual explanations and labs."
            }
        ],
        mistakes: [
            "Trying to learn everything at once.",
            "Watching too many tutorials without building projects.",
            "Skipping documentation and revision.",
            "Ignoring the basics."
        ],
        interviewQuestions: [
            `Why did you choose ${career}?`,
            "Explain one project from end to end.",
            "How do you learn a new tool quickly?",
            "How do you handle blockers when a project gets hard?"
        ],
        dailyRoutine: [
            `Spend ${Math.max(1, Math.min(6, studyHours))} focused hours on the main path.`,
            "Use one block for fundamentals and one block for practice.",
            "Build something small every day.",
            "Write down what you learned."
        ],
        nextSteps: [
            `Pick one primary project for ${career}.`,
            "Set up GitHub and create a clean repository.",
            "Follow the roadmap phase by phase.",
            "Build one portfolio project before moving on."
        ]
    };
}

function buildCatalog() {
    return Object.keys(CATEGORY_PROFILES)
        .filter((key) => key !== "general")
        .map((key) => ({
            key,
            label: CATEGORY_PROFILES[key].label,
            sample: CATEGORY_PROFILES[key].keywords.slice(0, 8)
        }));
}

module.exports = function installCareerExpansion(app) {
    app.get("/career-catalog", (_req, res) => {
        res.json({
            success: true,
            careers: buildCatalog()
        });
    });

    app.use("/generate-roadmap", (req, res, next) => {
        if (req.method !== "POST") return next();

        const career = safeString(req.body?.career);
        const level = safeString(req.body?.level, "Beginner");
        const hours = safeString(req.body?.hours, "2");
        const interests = safeString(req.body?.interests, "");
        const goals = safeString(req.body?.goals, "");
        const location = safeString(req.body?.location, "India");

        const category = detectCategory(career, interests, goals);

        if (category === "general") {
            return next();
        }

        const data = buildRoadmap(category, career, level, hours);
        data.resources = [
            {
                type: "Reference",
                title: `${CATEGORY_PROFILES[category].label} official resources`,
                url: "https://www.google.com/",
                note: "Use official syllabi, standards, and trusted learning platforms."
            }
        ];

        return res.json({
            success: true,
            data: {
                ...data,
                location,
                category
            }
        });
    });
};