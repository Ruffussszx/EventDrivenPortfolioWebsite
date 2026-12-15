
/* ==========================================
   VYNN GILIG - STUDENT PORTFOLIO
   Main JavaScript
========================================== */

// FIX: Declare revealObserver before rendering activity cards.
let revealObserver;


/* ==========================================
   ACTIVITY DATA
========================================== */

const activities = [
  {
    number: "01",
    title: "Activity 1",
    description: "Add the actual description of your first activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "01",
    href: "./activity1.html"
  },
  {
    number: "02",
    title: "Activity 2",
    description: "Add the actual description of your second activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "02",
    href: "./activity2.html"
  },
  {
    number: "03",
    title: "Activity 3",
    description: "Add the actual description of your third activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "03",
    href: "./activity3.html"
  },
  {
    number: "04",
    title: "Activity 4",
    description: "Add the actual description of your fourth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "04",
    href: "./activity4/index.html"
  },
  {
    number: "05",
    title: "Activity 5",
    description: "Add the actual description of your fifth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "05",
    href: "./activity5.html"
  },
  {
    number: "06",
    title: "Activity 6",
    description: "Add the actual description of your sixth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "06",
    href: "./activity6.html"
  },
  {
    number: "07",
    title: "Activity 7",
    description: "Add the actual description of your seventh activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "07",
    href:"./Activity7/activity7.html"
  },
  {
    number: "08",
    title: "Activity 8",
    description: "Add the actual description of your eighth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "08",
    href: "./activity8/activity8.html"
  },
  {
    number: "09",
    title: "Activity 9",
    description: "Add the actual description of your ninth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "09",
    href: "./activity9/activity9.html"
  },
  {
    number: "10",
    title: "Activity 10",
    description: "Add the actual description of your tenth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "10",
    href: "./activity10/activity10.html"
  },
  {
    number: "11",
    title: "Activity 11",
    description: "Add the actual description of your eleventh activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "11",
    href: "./activity11/activity11.html"
  },
  {
    number: "12",
    title: "Activity 12",
    description: "Add the actual description of your twelfth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "12",
    href: "./activity12/index.html"
  },
  {
    number: "13",
    title: "Activity 13",
    description: "Add the actual description of your thirteenth activity here.",
    technologies: ["ADD TECHNOLOGY"],
    icon: "13",
    href: "./activity13/index.html"
  }
];


/* ==========================================
   HELPER FUNCTION: ESCAPE HTML
========================================== */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}


/* ==========================================
   SCROLL REVEAL ANIMATIONS
========================================== */

function observeRevealElements() {
  const elements = document.querySelectorAll(".reveal:not(.show)");

  // Show elements immediately if IntersectionObserver
  // is not supported by the browser.
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("show");
    });
    return;
  }

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach(element => {
    revealObserver.observe(element);
  });
}


/* ==========================================
   GENERATE ACTIVITY CARDS
========================================== */

const projectsGrid = document.getElementById("projectsGrid");

function renderActivities() {
  if (!projectsGrid) {
    console.error("Activity container #projectsGrid was not found.");
    return;
  }

  projectsGrid.innerHTML = activities.map(activity => `
    <a
      class="project-card reveal"
      href="${escapeHTML(activity.href)}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open ${escapeHTML(activity.title)} in a new tab"
    >

      <div class="project-number">
        <span>ACTIVITY / ${escapeHTML(activity.number)}</span>
        <span>↗</span>
      </div>

      <div class="project-icon">
        ${escapeHTML(activity.icon)}
      </div>

      <h3>${escapeHTML(activity.title)}</h3>

      <p>${escapeHTML(activity.description)}</p>

      <div class="project-tags">
        ${activity.technologies.map(tech =>
          `<span>${escapeHTML(tech)}</span>`
        ).join("")}
      </div>

      <div class="project-action">
        <span>VIEW PROJECT</span>
        <span>↗</span>
      </div>

    </a>
  `).join("");

  // Apply reveal animation after cards are created.
  observeRevealElements();

  console.log("Successfully displayed " + activities.length + " activities.");
}

// Generate the cards.
renderActivities();


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (navMenu) {
      navMenu.classList.remove("open");
    }

    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});


/* ==========================================
   ACTIVE NAVIGATION ON SCROLL
========================================== */

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
  let currentSection = "home";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
}

window.addEventListener("scroll", updateActiveNavigation);


/* ==========================================
   INITIALIZE REVEAL ANIMATIONS
========================================== */

document.querySelectorAll(
  ".section-heading, .about-card, .detail-card, .tech-card, .contact-info, .map-container"
).forEach(element => {
  element.classList.add("reveal");
});

observeRevealElements();


/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


/* ==========================================
   FOOTER YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   LEAFLET INTERACTIVE MAP
========================================== */

/*
  Set HOME_SEARCH to a public landmark or barangay
  if you want a home-area marker.

  Avoid publishing your private house address.

  The map uses OpenStreetMap and Nominatim.
*/

const HOME_SEARCH = "";

const mapElement = document.getElementById("map");

if (mapElement && typeof L !== "undefined") {

  // Initial map view: Manolo Fortich, Bukidnon.
  const map = L.map("map", {
    scrollWheelZoom: false
  }).setView([8.369, 124.865], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);


  /* MAP LOCATIONS */

  const locations = [
    {
      name: "Home",
      query: HOME_SEARCH,
      category: "Personal Location"
    },
    {
      name: "Northern Bukidnon State College",
      query: "Northern Bukidnon State College, Manolo Fortich, Bukidnon, Philippines",
      category: "School"
    },
    {
      name: "Jollibee",
      query: "Jollibee, Manolo Fortich, Bukidnon, Philippines",
      category: "Restaurant"
    },
    {
      name: "Church",
      query: "Catholic Church, Manolo Fortich, Bukidnon, Philippines",
      category: "Religious Location"
    },
    {
      name: "Police Station",
      query: "Police Station, Manolo Fortich, Bukidnon, Philippines",
      category: "Public Service"
    },
    {
      name: "Fire Station",
      query: "Fire Station, Manolo Fortich, Bukidnon, Philippines",
      category: "Emergency Service"
    },
    {
      name: "Municipal Hall",
      query: "Municipal Hall, Manolo Fortich, Bukidnon, Philippines",
      category: "Government"
    },
    {
      name: "Public Market",
      query: "Public Market, Manolo Fortich, Bukidnon, Philippines",
      category: "Community"
    },
    {
      name: "Health Center",
      query: "Health Center, Manolo Fortich, Bukidnon, Philippines",
      category: "Healthcare"
    },
    {
      name: "Community Park",
      query: "Park, Manolo Fortich, Bukidnon, Philippines",
      category: "Recreation"
    }
  ];


  /* MAP MARKER GROUP */

  const markerGroup = L.featureGroup().addTo(map);


  /* CUSTOM MARKER ICON */

  const markerIcon = L.divIcon({
    className: "custom-map-marker",
    html: `
      <div style="
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background: #f04455;
        border: 3px solid white;
        box-shadow: 0 0 15px #f04455;
      "></div>
    `,
    iconSize: [17, 17],
    iconAnchor: [8, 8]
  });


  /* DELAY HELPER */

  const delay = ms =>
    new Promise(resolve => setTimeout(resolve, ms));


  /* LOCATION SEARCH */

  async function geocodeLocation(query) {
    const url = new URL(
      "https://nominatim.openstreetmap.org/search"
    );

    url.searchParams.set("q", query);
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", "1");

    const response = await fetch(url.toString(), {
      headers: {
        "Accept": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Location lookup failed");
    }

    const results = await response.json();

    return results.length ? results[0] : null;
  }


  /* LOAD MAP MARKERS */

  async function loadMapMarkers() {
    let found = 0;

    for (const location of locations) {

      // Skip empty home location.
      if (!location.query.trim()) {
        continue;
      }

      try {
        const result = await geocodeLocation(location.query);

        if (result) {
          const lat = Number(result.lat);
          const lon = Number(result.lon);

          const marker = L.marker([lat, lon], {
            icon: markerIcon
          });

          marker.bindPopup(`
            <strong>${escapeHTML(location.name)}</strong>
            <br>
            <span>${escapeHTML(location.category)}</span>
          `);

          marker.addTo(markerGroup);
          found++;

        } else {
          console.warn("Location not found:", location.name);
        }

      } catch (error) {
        console.warn(
          "Could not load marker:",
          location.name,
          error
        );
      }

      // Respect Nominatim's public usage limit.
      await delay(1100);
    }

    if (found > 0) {
      map.fitBounds(markerGroup.getBounds(), {
        padding: [30, 30],
        maxZoom: 14
      });
    }

    console.log("Map markers loaded:", found);
  }


  // Start loading map markers.
  loadMapMarkers();

  // Fix map sizing.
  setTimeout(() => {
    map.invalidateSize();
  }, 500);
}
