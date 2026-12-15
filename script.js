/* =====================================================================
   script.js — builds the page from content.js. 
   Change details in content.js instead.
   ===================================================================== */
(function () {
  const C = window.CONTENT || (typeof CONTENT !== "undefined" ? CONTENT : {});
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  // Plain text (escaped) — used for values that should never contain HTML
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const setHTML = (id, html) => { const el = $(id); if (el) el.innerHTML = html ?? ""; };
  const setText = (id, txt) => { const el = $(id); if (el) el.textContent = txt ?? ""; };
  const year = new Date().getFullYear();
  const fullName = [C.firstName, C.lastName].filter(Boolean).join(" ");

  /* ---------- Head / nav ---------- */
  document.title = C.pageTitle || fullName || "Portfolio";
  setText("nav-logo", `${fullName} — ${year}`);
  if (C.available === false) $("nav-avail").style.display = "none";
  else setText("avail-text", C.availableText || "Available for work");

  /* ---------- Hero ---------- */
  setText("hero-monogram", C.monogram || (C.firstName || "").charAt(0));
  setText("hero-eyebrow", C.heroEyebrow);
  setHTML("hero-name", `${esc(C.firstName)}${C.lastName ? `<br><em>${esc(C.lastName)}.</em>` : ""}`);
  setText("hero-desc", C.heroDescription);
  [["hero-btn1", C.heroPrimaryButton], ["hero-btn2", C.heroSecondaryButton]].forEach(([id, b]) => {
    const el = $(id);
    if (!b || !b.text) { el.style.display = "none"; return; }
    el.textContent = b.text;
    el.href = b.link || "#";
  });

  /* ---------- About ---------- */
  const A = C.about || {};
  setText("about-title", A.title);
  const frame = $("photo-frame");
  if (A.photo) {
    const img = document.createElement("img");
    img.src = A.photo;
    img.alt = fullName ? `Photo of ${fullName}` : "Profile photo";
    frame.appendChild(img);
  } else {
    frame.innerHTML = `
      <div class="photo-placeholder-inner">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#18140F" stroke-width="0.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>
        <p class="photo-add-hint">Add your photo<br>assets/photo.jpg</p>
      </div>`;
  }
  setText("photo-caption", A.photoCaption);
  setHTML("about-intro", A.intro);
  setHTML("about-body", (A.paragraphs || []).map((p) => `<p>${p}</p>`).join(""));
  const stats = A.stats || [];
  if (!stats.length) $("about-stats").style.display = "none";
  setHTML("about-stats", stats.map((s) =>
    `<div class="stat-box"><div class="stat-num">${esc(s.number)}<span>${esc(s.suffix)}</span></div><div class="stat-label">${esc(s.label)}</div></div>`
  ).join(""));

  /* ---------- Skills ---------- */
  const S = C.skills || {};
  setText("skills-title", S.title);
  const groups = S.groups || [];
  $("skills-cols").style.setProperty("--cols", Math.max(1, Math.min(groups.length, 4)));
  setHTML("skills-cols", groups.map((g) => `
    <div class="skill-col">
      <div class="skill-col-title">${esc(g.name)}</div>
      ${(g.items || []).map((i) => `<div class="skill-entry"><span class="skill-entry-name">${esc(i.name)}</span><span class="skill-entry-level">${esc(i.level)}</span></div>`).join("")}
    </div>`).join(""));

  /* ---------- Projects ---------- */
  const P = C.projects || {};
  setText("projects-title", P.title);
  setHTML("projects-list", (P.items || []).map((p, i) => {
    const l = p.link || {};
    const ready = !!l.url;
    const external = ready && /^https?:/i.test(l.url);
    const linkHTML = l.text
      ? `<a class="proj-dl${ready ? " ready" : ""}" href="${ready ? esc(l.url) : "#"}"${external ? ' target="_blank" rel="noopener"' : ""}${ready ? "" : ' aria-disabled="true" tabindex="-1"'}>${esc(l.text)}</a>`
      : "";
    const hintHTML = l.hint && !ready ? `<p class="proj-dl-hint">${esc(l.hint)}</p>` : "";
    return `
    <div class="project-entry reveal">
      <div class="proj-left"><div class="proj-index">${pad(i + 1)}</div><div class="proj-year">${esc(p.year)}</div></div>
      <div class="proj-mid">
        <h3 class="proj-title">${p.title || ""}</h3>
        ${p.description ? `<p class="proj-desc">${p.description}</p>` : ""}
        ${(p.bullets || []).length ? `<ul class="proj-bullets">${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
        <div class="proj-stack">${(p.tech || []).map((t) => `<span class="stack-pill">${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="proj-right">
        ${(p.badges || []).map((b) => `<span class="proj-badge">${esc(b)}</span>`).join("")}
        ${linkHTML}${hintHTML}
      </div>
    </div>`;
  }).join(""));

  /* ---------- Experience ---------- */
  const E = C.experience || {};
  setText("experience-title", E.title);
  setHTML("experience-list", (E.items || []).map((e) => `
    <div class="exp-row reveal">
      <div class="exp-left"><div class="exp-period">${esc(e.period)}</div><div class="exp-type">${esc(e.type)}</div></div>
      <div class="exp-right">
        <h3 class="exp-role">${esc(e.role)}</h3>
        <p class="exp-company">${esc(e.company)}</p>
        ${(e.points || []).length ? `<ul class="exp-points">${e.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>` : ""}
      </div>
    </div>`).join(""));

  /* ---------- Contact ---------- */
  const K = C.contact || {};
  setText("contact-title", K.title);
  setHTML("contact-heading", K.heading);
  setText("contact-blurb", K.blurb);
  setHTML("contact-links", (K.links || []).filter((l) => l.value).map((l) => {
    const external = l.url && /^https?:/i.test(l.url);
    const val = l.url
      ? `<a href="${esc(l.url)}" class="cl-val"${external ? ' target="_blank" rel="noopener"' : ""}>${esc(l.value)}</a>`
      : `<span class="cl-val">${esc(l.value)}</span>`;
    return `<div class="contact-link-row"><span class="cl-label">${esc(l.label)}</span>${val}</div>`;
  }).join(""));

  const form = $("contact-form");
  const sent = $("cf-sent");
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fields = ["cf-name", "cf-email", "cf-msg"].map($);
    let ok = true;
    fields.forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !f.checkValidity());
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) return;
    const [name, email, msg] = fields.map((f) => f.value.trim());
    const btn = form.querySelector(".cf-submit");

    if (K.formEndpoint) {
      // Send through Formspree (or any service that accepts a form POST)
      btn.disabled = true;
      try {
        const res = await fetch(K.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form)
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        sent.textContent = K.sentMessage || "Message sent — thank you!";
      } catch (_) {
        sent.textContent = "Something went wrong — please email me directly.";
      }
      sent.style.display = "block";
      btn.disabled = false;
    } else {
      // No form service configured: open the visitor's email app, pre-filled
      const to = K.formEmail || C.footerEmail || "";
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      sent.textContent = "Your email app should open with the message ready to send.";
      sent.style.display = "block";
    }
  });
  form.querySelectorAll(".cf-input").forEach((f) => f.addEventListener("input", () => f.classList.remove("invalid")));

  /* ---------- Footer ---------- */
  setText("foot-l", `© ${year} ${fullName} · All rights reserved`);
  if (C.footerEmail) setHTML("foot-r", `<a href="mailto:${esc(C.footerEmail)}">${esc(C.footerEmail)}</a>`);

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("on"));
  }
})();
