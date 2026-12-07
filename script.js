const projects = [
    {
        number: "01",
        title: "Personal Introduction",
        description: "My first HTML activity introducing myself, my name, age, and personal motto.",
        tech: ["HTML"],
        preview: "activity1.html"
    },
    {
        number: "02",
        title: "Favorite Anime & Colors",
        description: "An HTML activity featuring my favorite anime, characters, and colors using lists.",
        tech: ["HTML", "Lists"],
        preview: "activity2.html"
    },
    {
        number: "03",
        title: "Favorite Character Gallery",
        description: "A gallery displaying my favorite anime characters using HTML tables and images.",
        tech: ["HTML", "Images", "Tables"],
        preview: "activity3.html"
    },
    {
        number: "04",
        title: "HTML Frame Layout",
        description: "A webpage layout demonstrating the organization of different page sections.",
        tech: ["HTML", "Frames"],
        preview: "activity4/index.html"
    },
    {
        number: "05",
        title: "JavaScript Alert",
        description: "An introduction to JavaScript alerts and basic browser interaction.",
        tech: ["HTML", "JavaScript"],
        preview: "activity5.html"
    },
    {
        number: "06",
        title: "JavaScript Prompt",
        description: "A JavaScript activity demonstrating user input through prompt dialogs.",
        tech: ["HTML", "JavaScript"],
        preview: "activity6.html"
    },
    {
        number: "07",
        title: "Arithmetic Operations",
        description: "A practical activity demonstrating basic mathematical operations.",
        tech: ["HTML", "JavaScript"],
        preview: "activity7/activity7.html"
    },
    {
        number: "08",
        title: "JavaScript Loops",
        description: "An activity exploring repeated execution using JavaScript loops.",
        tech: ["HTML", "JavaScript"],
        preview: "activity8/activity8.html"
    },
    {
        number: "09",
        title: "Random Number Generator",
        description: "An interactive activity generating random numbers.",
        tech: ["HTML", "JavaScript"],
        preview: "activity9/activity9.html"
    },
    {
        number: "10",
        title: "DOM Mouse Events",
        description: "An interactive activity demonstrating JavaScript mouse events.",
        tech: ["HTML", "CSS", "DOM"],
        preview: "activity10/activity10.html"
    },
    {
        number: "11",
        title: "Random Name Picker",
        description: "An activity demonstrating random selection and JavaScript arrays.",
        tech: ["HTML", "CSS", "JavaScript"],
        preview: "activity11/activity11.html"
    },
    {
        number: "12",
        title: "API Integration",
        description: "An activity exploring data retrieval and working with external APIs.",
        tech: ["HTML", "JavaScript", "API"],
        preview: "activity12/index.html"
    },
    {
        number: "13",
        title: "Interactive Map",
        description: "An interactive map activity using web mapping technologies.",
        tech: ["HTML", "JavaScript", "Maps"],
        preview: "activity13/index.html"
    }
];


const palette = [
    ["#f4dfe2", "#e32636"],
    ["#f0dadd", "#a80f20"],
    ["#ead8dc", "#d42b43"],
    ["#f2e2e3", "#b51d32"],
    ["#f1dce0", "#e32636"],
    ["#ead5d9", "#861326"],
    ["#f4e0e2", "#d42b43"],
    ["#f0d9dc", "#a80f20"],
    ["#ead5d8", "#e32636"],
    ["#f2dfe2", "#991a2b"],
    ["#f3e1e3", "#c1263a"],
    ["#ead5d9", "#e32636"],
    ["#f2dfe1", "#a80f20"]
];


const grid = document.getElementById("projectGrid");

projects.forEach((project, index) => {

    const card = document.createElement("article");

    card.className = "project-card reveal";

    card.innerHTML = `
        <div class="project-preview"
            style="
            --preview-bg:${palette[index][0]};
            --preview-accent:${palette[index][1]}
            ">

            <span class="preview-number">
                ACT / ${project.number}
            </span>

            <div class="preview-window">
                <div class="preview-window-bar"></div>
                <div class="preview-window-line"></div>
                <div class="preview-window-line short"></div>
                <div class="preview-window-line smaller"></div>
            </div>

        </div>

        <div class="project-body">

            <div class="project-index">
                ACTIVITY ${project.number}
            </div>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="tech-tags">
                ${project.tech.map(item =>
                    `<span>${item}</span>`
                ).join("")}
            </div>

            <button class="project-button"
                type="button"
                data-project="${index}">

                View project <span>↗</span>

            </button>

        </div>
    `;

    grid.appendChild(card);

});


const modal = document.getElementById("projectModal");

const frame = document.getElementById("projectFrame");

const modalTitle = document.getElementById("modalTitle");

const modalMeta = document.getElementById("modalMeta");

const closeButton = document.querySelector(".modal-close");

let lastFocused = null;


function openProject(index) {

    const project = projects[index];

    if (!project) return;

    lastFocused = document.activeElement;

    modalTitle.textContent = project.title;

    modalMeta.textContent =
        `ACTIVITY ${project.number} / ${project.tech.join(" + ")}`;

    frame.src = project.preview;

    modal.hidden = false;

    document.body.classList.add("modal-open");

    closeButton.focus();

}


function closeProject() {

    if (modal.hidden) return;

    modal.hidden = true;

    frame.src = "about:blank";

    document.body.classList.remove("modal-open");

    if (lastFocused) {
        lastFocused.focus();
    }

}


grid.addEventListener("click", (event) => {

    const button = event.target.closest(".project-button");

    if (button) {
        openProject(Number(button.dataset.project));
    }

});


closeButton.addEventListener("click", closeProject);



modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeProject();
    }

});


// Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && !modal.hidden) {
        closeProject();
    }

});

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


navLinks.addEventListener("click", (event) => {

    if (event.target.matches("a")) {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


function observeRevealElements() {

    document.querySelectorAll(".reveal:not(.visible)")
        .forEach((item) => {

            revealObserver.observe(item);

        });

}

observeRevealElements();

grid.querySelectorAll(".reveal").forEach((item) => {

    revealObserver.observe(item);

});

const navObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            document.querySelectorAll(".nav-links a")
                .forEach((link) => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        `#${entry.target.id}`
                    );

                });

        });

    },

    {
        rootMargin: "-40% 0px -55%",
        threshold: 0
    }

);


document.querySelectorAll("main section[id]")
    .forEach((section) => {

        navObserver.observe(section);

    });

const navWrap = document.querySelector(".nav-wrap");

window.addEventListener("scroll", () => {

    navWrap.classList.toggle(
        "scrolled",
        window.scrollY > 20
    );

}, { passive: true });
