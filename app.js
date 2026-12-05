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

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.innerHTML = "";

    data.projects.forEach((project) => {
      const card = el("article", "project-card");
      const thumb = el("div", "project-thumb");
      if (project.thumbnailFit === "contain") {
        thumb.classList.add("project-thumbnail-contain");
        thumb.style.backgroundColor = project.thumbnailBackground;
      }

      const images = project.images || (project.image ? [project.image] : []);
      if (images.length > 1) {
        thumb.classList.add("project-thumb-slideshow");
        images.forEach((src, index) => {
          const image = document.createElement("img");
          image.src = src;
          image.alt = `${project.title} app screenshot ${index + 1} of ${images.length}`;
          image.loading = "lazy";
          image.decoding = "async";
          image.style.setProperty("--slide-index", index);
          thumb.appendChild(image);
        });
      } else if (images.length === 1) {
        const image = document.createElement("img");
        image.src = images[0];
        image.alt = `${project.title} screenshot`;
        image.loading = "lazy";
        image.decoding = "async";
        thumb.appendChild(image);
      } else {
        thumb.appendChild(el("span", "project-thumb-placeholder", project.title));
      }

      const body = el("div", "project-body");
      const title = el("h3", "project-title", project.title);
      const description = el("p", "project-desc", project.description);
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

      body.append(title, description, links);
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
  renderProjects();
  initInteractions();

  if (!window.location.hash) {
    window.location.hash = "projects";
  }
})();
