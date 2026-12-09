const $ = (s) => document.querySelector(s);
const page = document.body.dataset.page;

/* ---------- shared header and footer ---------- */
const NAV = [
  ["index", "Home"], ["library", "Archive"], ["tips", "Tips"],
  ["resources", "Reading room"], ["contribute", "Contribute and join"]
];

$("#site-header").innerHTML = `
  <div class="wrap bar">
    <a class="logo" href="index.html">E-CHAMBER</a>
    <button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav">${NAV.map(([id, label]) =>
      `<a href="${id}.html"${id === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
  </div>`;

$(".menu").addEventListener("click", (e) => {
  const open = $("#nav").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open);
});

$("#site-footer").innerHTML = `
  <div class="wrap">
    <p class="logo">E-CHAMBER</p>
    <p>A student-kept archive for media studies, from Morocco to everywhere.</p>
    <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
    <p class="small">Mock website. Sample entries and tips are placeholders.</p>
  </div>`;

/* ---------- helpers ---------- */
const niceDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB",
  { day: "numeric", month: "long", year: "numeric" });
const sorted = [...ENTRIES].sort((a, b) => b.date.localeCompare(a.date));

const entryHTML = (e) => `
  <li>
    <time datetime="${e.date}">${niceDate(e.date)}</time>
    <div>
      <h3><a href="post.html?id=${e.id}">${e.title}</a></h3>
      <p>${e.summary}</p>
      <p class="meta">${e.section}, by ${e.author}</p>
    </div>
  </li>`;

function makeFilters(box, options, onPick) {
  box.innerHTML = ["All", ...options].map((o, i) =>
    `<button type="button" aria-pressed="${i === 0}">${o}</button>`).join("");
  box.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === e.target));
    onPick(e.target.textContent);
  });
}

/* ---------- home ---------- */
if (page === "index") {
  $("#latest").innerHTML = sorted.slice(0, 3).map(entryHTML).join("");
  drawChamber();
}

function drawChamber() {
  const svg = $("#chamber");
  const NS = "http://www.w3.org/2000/svg";
  const add = (tag, attrs, parent = svg) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return parent.appendChild(el);
  };
  const CELLS = 28;
  const pt = (r, a) => `${r * Math.cos(a)} ${r * Math.sin(a)}`;
  const cells = [];

  [192, 112, 76].forEach((r) => add("circle", { r, class: "ring" }));
  const beam = add("path", { class: "beam", d: `M0 0 L${pt(184, -0.24)} A184 184 0 0 1 ${pt(184, 0.24)} Z` });

  for (let i = 0; i < CELLS; i++) {
    const a = (i / CELLS) * Math.PI * 2 + 0.015;
    const b = ((i + 1) / CELLS) * Math.PI * 2 - 0.015;
    cells.push(add("path", {
      class: "cell",
      d: `M${pt(130, a)} L${pt(184, a)} A184 184 0 0 1 ${pt(184, b)} L${pt(130, b)} A130 130 0 0 0 ${pt(130, a)} Z`
    }));
  }
  add("circle", { r: 34, class: "tower" });
  add("circle", { r: 9, class: "eye" });

  function look(angle) {
    beam.setAttribute("transform", `rotate(${angle})`);
    const index = Math.floor((((angle % 360) + 360) % 360) / (360 / CELLS));
    cells.forEach((c, i) => c.classList.toggle("lit",
      Math.min(Math.abs(i - index), CELLS - Math.abs(i - index)) <= 1));
  }
  look(-55);

  svg.addEventListener("pointermove", (e) => {
    const r = svg.getBoundingClientRect();
    look(Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI);
  });
}

/* ---------- archive ---------- */
if (page === "library") {
  let section = "All";
  const render = () => {
    const q = $("#search").value.trim().toLowerCase();
    const found = sorted.filter((e) =>
      (section === "All" || e.section === section) &&
      [e.title, e.summary, e.author, ...e.body].join(" ").toLowerCase().includes(q));
    $("#library").innerHTML = found.map(entryHTML).join("") ||
      `<li class="empty">Nothing here yet. Try another word, or <a href="contribute.html">send the first piece</a>.</li>`;
  };
  makeFilters($("#filters"), SECTIONS, (s) => { section = s; render(); });
  $("#search").addEventListener("input", render);
  render();
}

/* ---------- single entry ---------- */
if (page === "post") {
  const id = new URLSearchParams(location.search).get("id");
  const e = ENTRIES.find((x) => x.id === id);
  if (e) {
    document.title = `${e.title} | E-CHAMBER`;
    $("#post").innerHTML = `
      <h1>${e.title}</h1>
      <p class="meta">${e.section}, by ${e.author}, ${niceDate(e.date)}</p>
      ${e.body.map((p) => `<p>${p}</p>`).join("")}
      <p><a href="library.html">Back to the archive</a></p>`;
  } else {
    $("#post").innerHTML = `<h1>Entry not found</h1><p><a href="library.html">Browse the archive</a></p>`;
  }
}

/* ---------- tips ---------- */
if (page === "tips") {
  const render = (who) => {
    $("#tips").innerHTML = TIPS.filter((t) => who === "All" || t.from === who).map((t) => `
      <blockquote><p>${t.text}</p><footer>${t.topic}, from ${t.from.toLowerCase()}</footer></blockquote>`).join("");
  };
  makeFilters($("#tip-filters"), ["Previous students", "Researchers"], render);
  render("All");
}

/* ---------- reading room ---------- */
if (page === "resources") {
  $("#resources").innerHTML = RESOURCES.map((s) => `
    <section class="shelf">
      <div><h2>${s.shelf}</h2><p>${s.about}</p></div>
      <ul>${s.links.map((l) => `
        <li>
          <h3><a href="${l.url}" target="_blank" rel="noopener">${l.title}</a></h3>
          <p class="meta">${l.by}, opens in a new tab</p>
          <p>${l.note}</p>
        </li>`).join("")}
      </ul>
    </section>`).join("");
}

/* ---------- email forms ---------- */
document.querySelectorAll("[data-mail]").forEach((a) => {
  a.textContent = EMAIL;
  a.href = `mailto:${EMAIL}`;
});

document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = `[E-CHAMBER] ${form.dataset.form}: ${data.get("Name")}`;
    const body = [...data].map(([k, v]) => `${k}: ${v}`).join("\n\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.querySelector(".status").textContent =
      `Your email app should open. Press send there. If nothing happens, write to ${EMAIL}.`;
  });
});
