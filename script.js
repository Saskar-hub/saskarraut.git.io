// Edit your details here; the pages update automatically.
const GITHUB = "Saskar-hub";
const tech = {
  "portfolio": "Python, Django, HTML, CSS",
  "Ice-Creaam-shop": "Python, Django, HTML, CSS"
};
const roles = ["Data Science Student", "Python Programmer", "Data Analysis Learner", "Web Developer"];
const skills = {
  "Programming": ["Python (including OOP)", "Java (Processing)", "SQL", "JavaScript", "PHP"],
  "Data Analysis": ["Pandas", "NumPy", "DataFrames", "Data Cleaning", "Machine Learning Basics"],
  "Visualization": ["Matplotlib", "Seaborn", "Power BI", "Microsoft Excel"],
  "Web": ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "PHP", "Django"],
  "Design": ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Canva"],
  "Tools": ["Git", "GitHub", "Google Colab", "MS Office"]
};
const projects = [
  ["<a href=\"https://github.com/Saskar-hub/Ice-Creaam-shop\" target=\"_blank\" rel=\"noopener\">Ice Cream Shop Website</a>", "Django, SQLite, HTML, CSS", "Built a multi-page website (Home, About, Services, Contact) and published it on GitHub."],
  ["Personal Portfolio Website", "Self-directed project", "Built with Django, HTML and CSS while learning Python."],
  ["Simple Animation Game", "1st-year BSc coursework", "A game developed in Java using Processing, focused on simple animations."]
];
const education = [
  ["Sep 2025 – Expected 2029", "BSc (Hons) Data Science", "British International College, Nepal, with Keele University, UK"],
  ["2025, GPA 3.26", "+2 / NEB Grade XII, Science with Computer Science", "Trinity International Secondary School, Dillibazar, Kathmandu"],
  ["2023, GPA 3.65", "SEE, Grade 10", "United School, Imadol, Lalitpur. Awarded the PABSON Certificate of Honour."]
];
const certs = [
  ["Sep 2026", "Python for Data Science (48 hours)", "British International College: Pandas, NumPy, Matplotlib, Seaborn, ML foundations"],
  ["Grade A", "Python Programming (Fundamentals to OOP)", "Life Computer"],
  ["Grade A", "IT & Web Development Fundamentals", "Life Computer: MS Office, Illustrator, HTML, CSS, JavaScript, jQuery, PHP, Bootstrap, hardware and project work"],
  ["Apr – Jul 2023", "Graphic Designing", "New Sparkle International Educational Institute: Photoshop, Illustrator, Canva, Figma"]
];

const colors = ["var(--pink)", "var(--gold)", "var(--teal)", "var(--violet)"];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const card = ([title, meta, text]) => `<article class="card"><h3>${title}</h3><small>${meta}</small><p>${text}</p></article>`;
const timeline = list => `<ul class="time">${list.map(([d, t, x], i) => `<li style="--c:${colors[i % 4]}"><small>${d}</small><h3>${t}</h3><p>${x}</p></li>`).join("")}</ul>`;
const tags = filter => Object.entries(skills)
  .flatMap(([group, list], i) => filter === "All" || filter === group ? list.map(s => `<span style="--c:${colors[i % 4]}">${s}</span>`) : [])
  .join("");

const pages = {
  home: () => `<section class="hero"><div>
    <h1>Saskar Raut</h1><div class="role" id="typed"></div>
    <p>Second-year BSc (Hons) Data Science student with training in Python, data analysis, visualization and web development with Django. Seeking an internship in a data analytics or IT role.</p>
    <div class="actions"><a class="btn main" href="#contact">Contact me</a><a class="btn" href="Saskar_CV.docx" download>Download CV</a></div>
    </div><div class="photo"><img src="photo.png" alt="Saskar Raut"></div></section>`,
  skills: () => `<h2>Skills</h2><div class="filters">${["All", ...Object.keys(skills)].map(g => `<button aria-pressed="${g === "All"}">${g}</button>`).join("")}</div>
    <div class="tags" id="tags">${tags("All")}</div>
    <h3 class="sub">Strengths</h3><p>Communication, teamwork and adaptability.</p>
    <h3 class="sub">Languages</h3><p>Nepali (native), English (fluent), Hindi (fluent).</p>`,
  projects: () => `<h2>Projects</h2><div class="grid">${projects.map(card).join("")}</div>
    <h3 class="sub">Latest from my GitHub</h3><div class="grid" id="repos"><p>Loading repositories…</p></div>`,
  journey: () => `<h2>Education</h2>${timeline(education)}<h2>Certifications</h2>${timeline(certs)}`,
  contact: () => `<h2>Get in touch</h2><p>Based in Khumaltar, Lalitpur, Nepal.</p>
    <div class="actions"><button class="btn main" id="email">Show email</button>
    <a class="btn" href="https://www.linkedin.com/in/saskar-raut-2856013bb/" target="_blank" rel="noopener">LinkedIn</a>
    <a class="btn" href="https://github.com/${GITHUB}" target="_blank" rel="noopener">GitHub</a></div>`
};

async function loadRepos() {
  const box = $("#repos");
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB}/repos?sort=updated&per_page=20`);
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json()).filter(r => !r.fork && !r.name.endsWith(".git.io")).slice(0, 6);
    box.innerHTML = repos.map(r => card([
      `<a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a>`,
            esc(tech[r.name] || r.language || "Repository"), esc(r.description || "")
    ])).join("") || "<p>No public repositories yet.</p>";
  } catch {
    box.innerHTML = `<p>Couldn’t load repositories. <a href="https://github.com/${GITHUB}">View them on GitHub</a>.</p>`;
  }
}

function reveal(id, text, href) {
  const button = $(id);
  button.onclick = () => {
    button.textContent = text;
    button.onclick = () => location.href = href;
  };
}

function route() {
  const hash = location.hash.slice(1);
  const name = Object.hasOwn(pages, hash) ? hash : "home";
  $("#app").innerHTML = pages[name]();
  document.querySelectorAll("nav a").forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + name));
  // restart the page-enter animation
  const app = $("#app"); app.style.animation = "none"; app.offsetHeight; app.style.animation = "";
  if (name === "skills") document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
    document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $("#tags").innerHTML = tags(b.textContent);
  });
  if (name === "projects") loadRepos();
  if (name === "contact") {
    const email = ["saskar616", "gmail.com"].join("@");
    reveal("#email", email, "mailto:" + email);
  }
  scrollTo(0, 0);
}

// typing effect
let r = 0, n = 0, step = 1, wait = 0;
setInterval(() => {
  const el = $("#typed");
  if (!el) return;
  if (wait) wait--;
  else {
    n += step;
    if (n === roles[r].length) { step = -1; wait = 18; }
    if (n === 0) { step = 1; r = (r + 1) % roles.length; }
  }
  el.textContent = roles[r].slice(0, n);
}, 80);

// theme
let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
try { theme = localStorage.getItem("theme") || theme; } catch {}
document.documentElement.dataset.theme = theme;
$("#theme").onclick = () => {
  theme = theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch {}
};

addEventListener("hashchange", route);
route();
