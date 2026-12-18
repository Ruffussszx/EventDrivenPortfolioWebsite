/* ==========================================
   VYNN GILIG - STUDENT PORTFOLIO
   Event-Driven Main JavaScript (Multi-Page Ready)
========================================== */

// Wait for the HTML DOM to fully load before running any event listeners
document.addEventListener("DOMContentLoaded", () => {

  /* ==========================================
     1. LANDING PAGE BUTTON (index.html)
  ========================================== */
  const enterPortfolioBtn = document.getElementById("enterPortfolioBtn");

  // Only attach click event if we are on index.html
  if (enterPortfolioBtn) {
    enterPortfolioBtn.addEventListener("click", () => {
      window.location.href = "home.html";
    });
  }


  /* ==========================================
     2. ACTIVITY DATA (portfolio.html)
  ========================================== */
  const activities = [
    {
      number: "01",
      title: "Activity 1",
      description: "Add the actual description of your first activity here.",
      technologies: ["HTML", "CSS"],
      icon: "01",
      href: "./activity1.html",
      image: "./images/chahaein.png"
    },
    {
      number: "02",
      title: "Activity 2",
      description: "Add the actual description of your second activity here.",
      technologies: ["HTML", "CSS"],
      icon: "02",
      href: "./activity2.html",
      image: "./images/norn.jpg"
    },
    {
      number: "03",
      title: "Activity 3",
      description: "Add the actual description of your third activity here.",
      technologies: ["HTML", "CSS"],
      icon: "03",
      href: "./activity3.html"
    },
    {
      number: "04",
      title: "Activity 4",
      description: "Add the actual description of your fourth activity here.",
      technologies: ["HTML", "CSS"],
      icon: "04",
      href: "./activity4/index.html"
    },
    {
      number: "05",
      title: "Activity 5",
      description: "Add the actual description of your fifth activity here.",
      technologies: ["JAVASCRIPT"],
      icon: "05",
      href: "./activity5.html"
    },
    {
      number: "06",
      title: "Activity 6",
      description: "Add the actual description of your sixth activity here.",
      technologies: ["JAVASCRIPT"],
      icon: "06",
      href: "./activity6.html"
    },
    {
      number: "07",
      title: "Activity 7",
      description: "Add the actual description of your seventh activity here.",
      technologies: ["JAVASCRIPT"],
      icon: "07",
      href: "./Activity7/activity7.html"
    },
    {
      number: "08",
      title: "Activity 8",
      description: "Add the actual description of your eighth activity here.",
      technologies: ["JAVASCRIPT"],
      icon: "08",
      href: "./activity8/activity8.html"
    },
    {
      number: "09",
      title: "Activity 9",
      description: "Add the actual description of your ninth activity here.",
      technologies: ["DOM EVENTS"],
      icon: "09",
      href: "./activity9/activity9.html"
    },
    {
      number: "10",
      title: "Activity 10",
      description: "Add the actual description of your tenth activity here.",
      technologies: ["DOM EVENTS"],
      icon: "10",
      href: "./activity10/activity10.html"
    },
    {
      number: "11",
      title: "Activity 11",
      description: "Add the actual description of your eleventh activity here.",
      technologies: ["WEB DEV"],
      icon: "11",
      href: "./activity11/activity11.html"
    },
    {
      number: "12",
      title: "Activity 12",
      description: "Add the actual description of your twelfth activity here.",
      technologies: ["WEB DEV"],
      icon: "12",
      href: "./activity12/index.html"
    },
    {
      number: "13",
      title: "Activity 13",
      description: "Add the actual description of your thirteenth activity here.",
      technologies: ["WEB DEV"],
      icon: "13",
      href: "./activity13/index.html"
    }
  ];


  /* ==========================================
     3. HELPER FUNCTION: ESCAPE HTML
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
     4. SCROLL REVEAL ANIMATIONS
  ========================================== */
  let revealObserver;

  function observeRevealElements() {
    const elements = document.querySelectorAll(".reveal:not(.show)");

    // Fallback if browser does not support IntersectionObserver
    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("show"));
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
    }, { threshold: 0.12 });

    elements.forEach(element => revealObserver.observe(element));
  }


  /* ==========================================
     5. GENERATE ACTIVITY CARDS (portfolio.html)
  ========================================== */

  const projectsGrid = document.getElementById("projectsGrid");

  function renderActivities() {
    // Exit safely if we are not on portfolio.html
    if (!projectsGrid) return;

    projectsGrid.innerHTML = activities.map(activity => `
      <a
        class="project-card reveal"
        href="${escapeHTML(activity.href)}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open ${escapeHTML(activity.title)} in a new tab"
        ${activity.image ? `style="background-image: linear-gradient(180deg, rgba(12, 12, 14, 0.72), rgba(12, 12, 14, 0.9)), url('${escapeHTML(activity.image)}'); background-size: cover; background-position: center;"` : ""}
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
          ${activity.technologies.map(tech => `<span>${escapeHTML(tech)}</span>`).join("")}
        </div>

        <div class="project-action">
          <span>VIEW PROJECT</span>
          <span>↗</span>
        </div>
      </a>
    `).join("");

    observeRevealElements();
  }

  renderActivities();


  /* ==========================================
     6. MOBILE HAMBURGER MENU (All Pages)
  ========================================== */
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navMenu) {
    // Toggle mobile menu open/closed when hamburger button is clicked
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Close mobile menu when any navigation link is clicked
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("open");
      if (menuToggle) {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });


  /* ==========================================
     7. INITIALIZE REVEAL ON STATIC CARDS
  ========================================== */
  document.querySelectorAll(
    ".section-heading, .about-card, .detail-card, .tech-card, .contact-info, .map-container"
  ).forEach(element => {
    element.classList.add("reveal");
  });

  observeRevealElements();


  /* ==========================================
     8. BACK TO TOP BUTTON (Scroll & Click Events)
  ========================================== */
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    // Show button when user scrolls down more than 400px
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 400);
    });

    // Smoothly scroll back to top when clicked
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  /* ==========================================
     9. AUTOMATIC FOOTER YEAR (All Pages)
  ========================================== */
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* ==========================================
     10. LEAFLET INTERACTIVE MAP (contact.html)
  ========================================== */
  const HOME_SEARCH = "";
  const mapElement = document.getElementById("map");

  // Only initialize map if #map exists on the current page (contact.html)
  if (mapElement && typeof L !== "undefined") {

    // Center map on Manolo Fortich, Bukidnon
    const map = L.map("map", {
      scrollWheelZoom: false
    }).setView([8.369, 124.865], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    const locations = [
      { name: "Home", query: HOME_SEARCH, category: "Personal Location" },
      { name: "Northern Bukidnon State College", query: "Northern Bukidnon State College, Manolo Fortich, Bukidnon, Philippines", category: "School" },
      { name: "Jollibee", query: "Jollibee, Manolo Fortich, Bukidnon, Philippines", category: "Restaurant" },
      { name: "Church", query: "Catholic Church, Manolo Fortich, Bukidnon, Philippines", category: "Religious Location" },
      { name: "Police Station", query: "Police Station, Manolo Fortich, Bukidnon, Philippines", category: "Public Service" },
      { name: "Fire Station", query: "Fire Station, Manolo Fortich, Bukidnon, Philippines", category: "Emergency Service" },
      { name: "Municipal Hall", query: "Municipal Hall, Manolo Fortich, Bukidnon, Philippines", category: "Government" },
      { name: "Public Market", query: "Public Market, Manolo Fortich, Bukidnon, Philippines", category: "Community" },
      { name: "Health Center", query: "Health Center, Manolo Fortich, Bukidnon, Philippines", category: "Healthcare" },
      { name: "Community Park", query: "Park, Manolo Fortich, Bukidnon, Philippines", category: "Recreation" }
    ];

    const markerGroup = L.featureGroup().addTo(map);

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

    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

    async function geocodeLocation(query) {
      const url = new URL("https://nominatim.openstreetmap.org/search");
      url.searchParams.set("q", query);
      url.searchParams.set("format", "jsonv2");
      url.searchParams.set("limit", "1");

      const response = await fetch(url.toString(), {
        headers: { "Accept": "application/json" }
      });

      if (!response.ok) throw new Error("Location lookup failed");
      const results = await response.json();
      return results.length ? results[0] : null;
    }

    async function loadMapMarkers() {
      let found = 0;

      for (const location of locations) {
        if (!location.query.trim()) continue;

        try {
          const result = await geocodeLocation(location.query);
          if (result) {
            const marker = L.marker([Number(result.lat), Number(result.lon)], { icon: markerIcon });
            marker.bindPopup(`<strong>${escapeHTML(location.name)}</strong><br><span>${escapeHTML(location.category)}</span>`);
            marker.addTo(markerGroup);
            found++;
          }
        } catch (error) {
          console.warn("Could not load marker:", location.name, error);
        }

        // Respect Nominatim rate limit (1 request per second)
        await delay(1100);
      }

      if (found > 0) {
        map.fitBounds(markerGroup.getBounds(), { padding: [30, 30], maxZoom: 14 });
      }
    }

    loadMapMarkers();

    setTimeout(() => {
      map.invalidateSize();
    }, 500);
  }
/* ==========================================
11. CONTACT PAGE MAP - MY ADDRESS ONLY (contact.html)
  ========================================== */
  const contactMapElement = document.getElementById("contactMap");

  if (contactMapElement && typeof L !== "undefined") {
    // Replace with your exact coordinates from Google Maps
    const myLat = 8.423905563257819;
    const myLng = 124.81157769621531;
    const myAddress = "Manolo Fortich, Bukidnon, Philippines";

    const contactMap = L.map("contactMap", {
      scrollWheelZoom: true
    }).setView([myLat, myLng], 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(contactMap);

    const homeIcon = L.divIcon({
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

    L.marker([myLat, myLng], { icon: homeIcon })
      .addTo(contactMap)
      .bindPopup(`<strong>Home</strong><br><span>${escapeHTML(myAddress)}</span>`)
      .openPopup();

    setTimeout(() => {
      contactMap.invalidateSize();
    }, 500);
  }
});