const $ = (selector) => document.querySelector(selector);

const lotus = '<img src="images/pixel-lotus.svg" width="48" height="39" alt="">';

function render({ personalInfo: p, projects, education, skills, socialLinks }) {
  document.title = `${p.name} | ${p.role}`;
  $("#brand").innerHTML = lotus + p.name.split(" ")[0];

  const sections = [...document.querySelectorAll("section")];
  $("#links").innerHTML = sections
    .map((section) => `
      <a href="#${section.id}">${section.id}</a>
      ${section.id === "projects" ? '<a href="creative.html">Creative Work</a>' : ""}
    `)
    .join("");

  $("#home").innerHTML = `
    <div class="glass hero-panel">
      <small>Hello, I’m</small>
      <div class="intro">
        <div class="portrait"><img src="${p.image}" alt="${p.alt}"></div>
        <h1 id="home-title">${p.name}</h1>
      </div>
      <em>${p.role}</em>
      <p>${p.tagline}</p>
      <div class="actions">
        <a class="solid" href="#projects">View projects <span>↓</span></a>
        <a href="#contact">Get in touch <span>→</span></a>
      </div>
    </div>
  `;

  $("#projects").innerHTML = `
    <div class="row">
      <h2 id="projects-title">Selected Projects</h2>
      <div id="filters"></div>
    </div>
    <div class="grid"></div>
  `;

  for (const category of new Set(["All", ...projects.map((project) => project.category || "Other")])) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    $("#filters").append(button);

    button.onclick = () => {
      for (const item of $("#filters").children) {
        item.setAttribute("aria-pressed", item === button);
      }

      $(".grid").innerHTML = projects
        .filter((project) => category === "All" || (project.category || "Other") === category)
        .map((project) => `
          <article class="glass">
            <a href="${project.link}">
              <img src="${project.image}" alt="${project.alt || project.title}">
              <h3>${project.title} →</h3>
            </a>
            <p>${project.description}</p>
            <span class="technologies">${project.technologies.join(" · ")}</span>
          </article>
        `)
        .join("");
    };
  }
  $("#filters button").click();

  $("#about").innerHTML = `
    <img src="${p.image}" alt="${p.alt}">
    <div>
      <h2 id="about-title">About Me</h2>
      <p>${p.about}</p>
    </div>
  `;

  $("#skills").innerHTML = `
    <h2 id="skills-title">Skills</h2>
    <div class="grid">
      ${skills
        .map((skill) => `
          <article class="glass">
            <h3>${skill.title}</h3>
            ${skill.items.join(" · ")}
          </article>
        `)
        .join("")}
    </div>
  `;

  $("#education").innerHTML = `
    <h2 id="education-title">Education</h2>
    ${education
      .map((item) => `
        <article class="glass">
          <h3>${item.program}</h3>
          ${item.institution} · ${item.dates}
          <p>${item.description}</p>
        </article>
      `)
      .join("")}
  `;

  $("#contact").innerHTML = `
    <h2 id="contact-title">Get in touch</h2>
    <p>
      <a href="mailto:${p.email}">${p.email}</a>
      <button type="button">Copy email</button>
    </p>
    ${socialLinks
      .map((social) => `<a href="${social.link}">${social.title} →</a>`)
      .join("　")}
  `;

  $("footer").innerHTML = `
    © ${new Date().getFullYear()} ${p.name}
    <a href="#home">Back to top ↑</a>
  `;

  $("#contact button").onclick = async function () {
    try {
      await navigator.clipboard.writeText(p.email);
      this.textContent = "Copied!";
    } catch {
      this.textContent = "Select email to copy manually";
    }
  };

  const toggle = (open) => {
    $("#menu").setAttribute("aria-expanded", open);
    $("#links").classList.toggle("open", open);
  };

  $("#menu").onclick = () => toggle(!$("#links").classList.contains("open"));
  $("#links").onclick = () => toggle(false);

  document.onkeydown = (event) => {
    if (event.key === "Escape") toggle(false);
  };

  function updateActiveSection() {
    let current =
      sections.filter((section) => section.getBoundingClientRect().top < innerHeight * 0.4).pop() ||
      sections[0];

    if (scrollY + innerHeight >= document.body.offsetHeight - 2) {
      current = sections.at(-1);
    }

    for (const link of $("#links").children) {
      if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  window.addEventListener("scroll", updateActiveSection);
  window.addEventListener("resize", updateActiveSection);
  updateActiveSection();
}

async function load() {
  try {
    const response = await fetch("data/portfolio.json");
    if (!response.ok) throw new Error("Portfolio data unavailable");

    render(await response.json());
    $("#status").remove();
  } catch {
    $("#status").textContent = "Could not load the portfolio. Please refresh to try again.";
  }
}

load();
