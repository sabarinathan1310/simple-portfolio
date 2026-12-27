(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function hydrateProfile() {
    const { profile } = data;
    document.title = `${profile.name} — Projects & Contact`;

    $("#brand-name").textContent = `${profile.name} Portfolio`;
    $("#profile-role").textContent = profile.role;

    $("#footer-name").textContent = profile.name;
    $("#footer-year").textContent = String(new Date().getFullYear());

    const footerSocials = $("#footer-socials");
    const footerSocialOrder = ["Email", "GitHub", "LinkedIn"];
    profile.socials
      .filter((social) => social.label !== "Live Portfolio")
      .sort(
        (a, b) =>
          footerSocialOrder.indexOf(a.label) - footerSocialOrder.indexOf(b.label)
      )
      .forEach((social) => {
        const link = el("a", "footer-social", social.label);
        link.href = social.url;
        if (social.url.startsWith("http")) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        footerSocials.appendChild(link);
      });

  }

  function createProjectImage(src, alt, isPriority) {
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt;
    image.loading = "eager";
    image.decoding = "async";
    if (isPriority) {
      image.fetchPriority = "high";
    }
    return image;
  }

  let activeCategory = "All";

  function renderProjectFilters() {
    const container = $("#project-filters");
    if (!container) return;

    const categories = [
      "All",
      ...new Set(data.projects.map((project) => project.category).filter(Boolean)),
    ];

    container.innerHTML = "";
    categories.forEach((category) => {
      const count =
        category === "All"
          ? data.projects.length
          : data.projects.filter((project) => project.category === category).length;
      const btn = el("button", "project-filter-btn", `${category} (${count})`);
      btn.type = "button";
      const isActive = category === activeCategory;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));

      btn.addEventListener("click", () => {
        if (activeCategory === category) return;
        activeCategory = category;
        renderProjectFilters();
        renderProjects();
      });

      container.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.innerHTML = "";

    const filteredProjects =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((project) => project.category === activeCategory);

    filteredProjects.forEach((project, projectIndex) => {
      const card = el("article", "project-card");
      const thumb = el("div", "project-thumb");
      if (project.thumbnailFit === "contain") {
        thumb.classList.add("project-thumbnail-contain");
        thumb.style.backgroundColor = project.thumbnailBackground;
      }

      const isPriority = projectIndex < 2;
      const images = project.images || (project.image ? [project.image] : []);
      if (images.length > 1) {
        thumb.classList.add("project-thumb-slideshow");
        images.forEach((src, index) => {
          const image = createProjectImage(
            src,
            `${project.title} app screenshot ${index + 1} of ${images.length}`,
            isPriority && index === 0
          );
          image.style.setProperty("--slide-index", index);
          thumb.appendChild(image);
        });
      } else if (images.length === 1) {
        thumb.appendChild(
          createProjectImage(images[0], `${project.title} screenshot`, isPriority)
        );
      } else {
        thumb.appendChild(el("span", "project-thumb-placeholder", project.title));
      }

      const body = el("div", "project-body");
      const title = el("h3", "project-title", project.title);
      const description = el("p", "project-desc", project.description);
      body.append(title, description);

      if (Array.isArray(project.details) && project.details.length > 0) {
        const detailsList = el("ul", "project-details");
        project.details.forEach((detailText) => {
          detailsList.appendChild(el("li", "project-detail-item", detailText));
        });
        body.appendChild(detailsList);
      }

      if (Array.isArray(project.tech) && project.tech.length > 0) {
        const techList = el("ul", "project-tech");
        project.tech.forEach((techName) => {
          techList.appendChild(el("li", "project-tech-tag", techName));
        });
        body.appendChild(techList);
      }

      const links = el("div", "project-links");
      [
        ["GitHub", project.github, "github"],
        ["Live Demo", project.demo, "demo"],
      ].forEach(([label, url, kind]) => {
        if (!url) return;
        const link = el("a", `project-button project-button-${kind}`, label);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        links.appendChild(link);
      });

      body.append(links);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  }

  function initInteractions() {
    const menuButton = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");

    const closeDrawer = () => {
      drawer.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", () => {
      drawer.hidden = !drawer.hidden;
      menuButton.setAttribute("aria-expanded", String(!drawer.hidden));
    });

    $$(".mobile-nav-link", drawer).forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeDrawer();
    });

    if ("IntersectionObserver" in window) {
      const navLinks = $$(".nav-link");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.dataset.section === entry.target.id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      $$("main section[id], footer[id]").forEach((section) => observer.observe(section));
    }
  }

  hydrateProfile();
  renderProjectFilters();
  renderProjects();
  initInteractions();

  if (!window.location.hash) {
    window.location.hash = "projects";
  }
})();
