(() => {
  "use strict";

  /* ---------- CONFIG: put your real profile URLs here ---------- */
  const LINKS = {
    github: "https://github.com/pragyavs",
    linkedin: "https://www.linkedin.com/in/pragya-singh-285bb5178/",
    twitter: "https://twitter.com/singh__pragya",
    blog: "https://pragyavs.blogspot.com/",
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Links + year ---------- */
  ["githubLink", "githubLink2"].forEach((id) => ($("#" + id).href = LINKS.github));
  ["linkedinLink", "linkedinLink2"].forEach((id) => ($("#" + id).href = LINKS.linkedin));
  ["twitterLink", "twitterLink2"].forEach((id) => ($("#" + id).href = LINKS.twitter));
  $("#blogLink").href = LINKS.blog;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Blog ---------- */
  const blog = window.BLOG || { posts: [] };
  const postsEl = $("#posts");
  const filtersEl = $("#blogFilters");
  let activeTag = "All";

  const fmtDate = (d) => {
    if (!d) return "";
    const dt = new Date(d + "T00:00:00");
    return isNaN(dt) ? "" : dt.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  function postCard(p, featured) {
    const live = !!p.url;
    const meta = [fmtDate(p.date), p.readTime].filter(Boolean).join(" · ");
    const tags = (p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("");
    const inner = `
      <div class="post-top">
        ${featured ? '<span class="pill pill-live">Featured</span>' : ""}
        ${live ? "" : '<span class="pill pill-soon">Coming soon</span>'}
        ${meta ? `<span class="post-meta mono muted">${esc(meta)}</span>` : ""}
      </div>
      <h3>${esc(p.title)}</h3>
      <p class="muted">${esc(p.summary)}</p>
      <div class="post-foot">
        <div class="chips">${tags}</div>
        ${live ? '<span class="read mono">Read ↗</span>' : ""}
      </div>`;
    const cls = `post${featured ? " featured" : ""}${live ? "" : " soon"}`;
    return live
      ? `<a class="${cls} reveal" href="${esc(p.url)}" target="_blank" rel="noopener">${inner}</a>`
      : `<article class="${cls} reveal">${inner}</article>`;
  }

  function renderPosts() {
    const list = blog.posts.filter((p) => activeTag === "All" || (p.tags || []).includes(activeTag));
    if (!list.length) {
      postsEl.innerHTML = '<p class="muted">No posts yet.</p>';
      return;
    }
    const featuredIdx = activeTag === "All" ? list.findIndex((p) => p.url) : -1;
    postsEl.innerHTML = list.map((p, i) => postCard(p, i === featuredIdx)).join("");
    // featured first
    if (featuredIdx > 0) postsEl.prepend($(".post.featured", postsEl));
    requestAnimationFrame(() => $$(".post", postsEl).forEach((el) => el.classList.add("in")));
  }

  function renderFilters() {
    const tags = ["All", ...new Set(blog.posts.flatMap((p) => p.tags || []))];
    if (tags.length <= 2) { filtersEl.hidden = true; return; }
    filtersEl.innerHTML = tags
      .map((t) => `<button type="button" class="filter${t === activeTag ? " active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`)
      .join("");
    $$(".filter", filtersEl).forEach((b) =>
      b.addEventListener("click", () => {
        activeTag = b.dataset.tag;
        $$(".filter", filtersEl).forEach((x) => x.classList.toggle("active", x === b));
        renderPosts();
      })
    );
  }

  renderFilters();
  renderPosts();
  $("#blogMore").href = blog.allPostsUrl || LINKS.blog;

  /* ---------- Skills ---------- */
  const SKILLS = {
    languages: ["JavaScript", "TypeScript", "Java", "SQL"],
    backend: ["Node.js", "REST APIs", "Microservices", "Event-Driven Architecture", "Distributed Systems", "System Design"],
    aws: ["Lambda", "API Gateway", "EC2", "S3", "DynamoDB", "SQS", "SNS", "CloudWatch", "VPC"],
    databases: ["MySQL", "DynamoDB", "Cassandra"],
    integrations: ["Zoho Billing", "Adobe Pass (MVPD)", "Webhooks"],
    "testing-and-tools": ["Jest", "Git", "CI/CD", "Jira", "Slack"],
  };
  const RELATED = {
    "Node.js": ["JavaScript", "TypeScript", "REST APIs", "Jest", "Lambda"],
    "REST APIs": ["Node.js", "API Gateway", "Microservices"],
    Microservices: ["Event-Driven Architecture", "Lambda", "SQS", "SNS", "REST APIs"],
    "Event-Driven Architecture": ["SNS", "SQS", "Lambda", "Microservices", "Webhooks"],
    "Distributed Systems": ["Event-Driven Architecture", "SQS", "SNS", "DynamoDB", "Cassandra"],
    DynamoDB: ["Cassandra", "Lambda", "Distributed Systems"],
    Cassandra: ["DynamoDB", "Distributed Systems"],
    MySQL: ["SQL", "Zoho Billing"],
    SQL: ["MySQL"],
    Lambda: ["Node.js", "SQS", "SNS", "API Gateway", "CloudWatch", "DynamoDB"],
    SQS: ["SNS", "Lambda", "Event-Driven Architecture"],
    SNS: ["SQS", "Lambda", "Event-Driven Architecture"],
    "Zoho Billing": ["Webhooks", "MySQL"],
    Webhooks: ["Zoho Billing", "REST APIs"],
    "Adobe Pass (MVPD)": ["REST APIs"],
    Jest: ["Node.js", "CI/CD"],
    "CI/CD": ["Jest", "Git", "CloudWatch"],
    CloudWatch: ["Lambda", "CI/CD", "EC2"],
    EC2: ["CloudWatch", "VPC"],
    VPC: ["EC2"],
    S3: ["Lambda", "API Gateway"],
    "API Gateway": ["Lambda", "REST APIs"],
  };
  const reg = $("#registry");
  reg.innerHTML = Object.entries(SKILLS)
    .map(
      ([k, list]) => `
      <div class="reg">
        <div class="reg-title"><span>${k}</span><span class="count">${list.length}</span></div>
        <div class="tags">${list.map((t) => `<span class="tag-chip" data-t="${esc(t)}">${esc(t)}</span>`).join("")}</div>
      </div>`
    )
    .join("");
  const chips = $$(".tag-chip", reg);
  chips.forEach((c) => {
    c.addEventListener("mouseenter", () => {
      const rel = new Set([c.dataset.t, ...(RELATED[c.dataset.t] || [])]);
      chips.forEach((x) => x.classList.toggle("hl", rel.has(x.dataset.t)));
      reg.classList.add("focus");
    });
    c.addEventListener("mouseleave", () => {
      chips.forEach((x) => x.classList.remove("hl"));
      reg.classList.remove("focus");
    });
  });

  /* ---------- Resume download ---------- */
  // Uses Pragya_Singh_Resume.pdf if it exists next to index.html,
  // otherwise falls back to the print-ready resume page (Save as PDF).
  const dl = $("#resumeDownload");
  fetch(dl.getAttribute("href"), { method: "HEAD" })
    .then((res) => { if (!res.ok) throw new Error("missing"); })
    .catch(() => {
      dl.href = "resume.html?print";
      dl.target = "_blank";
      dl.rel = "noopener";
      dl.removeAttribute("download");
      const note = $("#resumeNote");
      note.textContent = "Opens the print dialog. Choose “Save as PDF”.";
      note.hidden = false;
    });

  /* ---------- Reveal on scroll ---------- */
  const targets = $$(".section-head, .card, .job, .reg, .about-text, .facts-card, .project, .blog-cta, .resume-card");
  targets.forEach((el) => el.classList.add("reveal"));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  targets.forEach((el) => obs.observe(el));
})();
