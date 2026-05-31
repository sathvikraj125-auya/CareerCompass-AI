(() => {
    if (window.__ccai_career_expansion_ui_loaded) return;
    window.__ccai_career_expansion_ui_loaded = true;

    const CAREERS = [
        "Doctor", "Surgeon", "Dentist", "Nurse", "Pharmacist", "Physiotherapist",
        "ECE Engineer", "Embedded Systems Engineer", "VLSI Engineer", "ASIC Engineer",
        "FPGA Engineer", "RF Engineer", "Telecommunication Engineer", "IoT Engineer",
        "Mechanical Engineer", "Civil Engineer", "Chemical Engineer", "Aerospace Engineer",
        "Automobile Engineer", "Finance Analyst", "Chartered Accountant", "Lawyer",
        "Judge", "IAS", "IPS", "Pilot", "Commercial Pilot", "Teacher", "Professor",
        "UI Designer", "UX Designer", "Graphic Designer", "Animator", "Journalist",
        "Content Creator", "Business Analyst", "Product Manager", "Entrepreneur",
        "Agricultural Scientist", "Environmental Scientist", "Hotel Manager",
        "Chef", "Cricketer", "Footballer", "Software Engineer", "Data Scientist",
        "Cybersecurity Analyst", "Cloud Engineer", "DevOps Engineer"
    ];

    function pickInput() {
        return document.querySelector("#careerInput, #career, input[name='career']");
    }

    function ensureDatalist() {
        let dl = document.getElementById("career-expansion-list");
        if (dl) return dl;

        dl = document.createElement("datalist");
        dl.id = "career-expansion-list";
        dl.innerHTML = CAREERS.map((c) => `<option value="${c}"></option>`).join("");
        document.body.appendChild(dl);
        return dl;
    }

    function bind() {
        const input = pickInput();
        if (!input) return;

        ensureDatalist();
        input.setAttribute("list", "career-expansion-list");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bind, { once: true });
    } else {
        bind();
    }
})();