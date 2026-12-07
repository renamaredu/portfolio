/* Shared layout + page rendering. Content lives in content.js */
(function(){
  const S = window.SITE;
  const page = document.body.dataset.page;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const links = [["home","index.html","Home"],["work","work.html","Work"],["cv","cv.html","CV"],["bio","bio.html","Bio"],["contact","contact.html","Contact"]];
  const cur = k => (k===page || ((page==="project"||page==="group") && k==="work")) ? ' aria-current="page"' : "";

  // ---------- Header ----------
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap header-inner">
      <a class="signature" href="index.html" aria-label="Renata — home">${esc(S.shortName)}</a>
      <nav class="nav-desktop" aria-label="Main">
        <ul>${links.map(([k,h,l])=>`<li><a href="${h}"${cur(k)}>${l}</a></li>`).join("")}</ul>
      </nav>
      <div class="header-right">
        <a class="contact-link" href="contact.html"${cur("contact")}>Contact</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <nav class="nav-mobile" id="mobile-nav" aria-label="Main" data-open="false">
      <ul>${links.map(([k,h,l])=>`<li><a href="${h}"${cur(k)}>${l}</a></li>`).join("")}</ul>
    </nav>`;
  document.body.prepend(header);
  const skip = document.createElement("a");
  skip.className="skip"; skip.href="#main"; skip.textContent="Skip to content";
  document.body.prepend(skip);

  const btn = header.querySelector(".menu-btn"), mnav = header.querySelector(".nav-mobile");
  const setMenu = open => {
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mnav.dataset.open = open;
    if (open) mnav.querySelector("a").focus();
  };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", e => { if (e.key==="Escape" && mnav.dataset.open==="true"){ setMenu(false); btn.focus(); }});
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 4), {passive:true});

  // ---------- Footer ----------
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="wrap"><span>© ${new Date().getFullYear()} ${esc(S.name)} · Art educator based in ${esc(S.location)}</span>
    <span>${S.contact.email?`<a href="mailto:${esc(S.contact.email)}">${esc(S.contact.email)}</a> · `:""}<a href="${esc(S.contact.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></span></div>`;
  document.body.append(footer);

  const main = document.getElementById("main");
  const R = {

    home(){
      const v = S.home.video;
      document.getElementById("hero-l1").textContent = S.home.titleLine1;
      document.getElementById("hero-l2").textContent = S.home.titleLine2;
      document.getElementById("hero-intro").textContent = S.home.intro;
      document.getElementById("hero-intro2").textContent = S.home.introSecondary;
      const frame = document.getElementById("video-frame");
      if (v.src) {
        frame.innerHTML = `${v.poster?`<img class="poster" src="${esc(v.poster)}" alt="">`:""}
          <button class="play-btn" type="button" aria-label="Play ${esc(v.title)}">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l15 8-15 8z"/></svg></button>`;
        frame.querySelector(".play-btn").addEventListener("click", () => {
          frame.innerHTML = `<video controls autoplay playsinline preload="auto" ${v.poster?`poster="${esc(v.poster)}"`:""} aria-label="${esc(v.title)}">
            <source src="${esc(v.src)}">${v.captions?`<track kind="captions" src="${esc(v.captions)}" srclang="en" label="English" default>`:""}</video>`;
          frame.querySelector("video").focus();
        });
      } else {
        const ph = S.home.photo; frame.innerHTML = ph && ph.src ? `<img class="poster" src="${esc(ph.src)}" alt="${esc(ph.alt||"")}" style="object-position:${esc(ph.position||"50% 50%")}">` : `<div class="video-empty"><strong>Introduction video coming soon</strong></div>`;
      }
    },

    work(){
      const groups = (S.groups||[]).filter(g => S.projects.some(p=>p.group===g.id) || (g.moments||[]).length);
      const n = g => S.projects.filter(p=>p.group===g.id).length;
      document.getElementById("grid").innerHTML = groups.map(g => `
        <a class="card" href="group.html?g=${encodeURIComponent(g.id)}">
          <div class="thumb">${g.card?`<img src="${esc(g.card.src)}" alt="${esc(g.card.alt)}" loading="lazy">`:""}</div>
          <div class="body"><h3>${esc(g.title)}</h3><p>${esc(g.intro||"")}</p>
          <div class="meta">${n(g)} project${n(g)===1?"":"s"}${(g.moments||[]).length?" · photos with the group":""}</div></div>
        </a>`).join("");
    },

    group(){
      const g = (S.groups||[]).find(x => x.id === new URLSearchParams(location.search).get("g"));
      if (!g){ main.innerHTML = `<div class="wrap"><h1 class="page-title">Section not found</h1><a class="btn" href="work.html">Back to Work</a></div>`; return; }
      document.title = `${g.title} — Renata Martins`;
      const ps = S.projects.filter(p=>p.group===g.id), m = g.moments||[];
      const fig = i => `<figure><img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" ${i.w?`width="${i.w}" height="${i.h}"`:""}>${i.caption?`<figcaption>${esc(i.caption)}</figcaption>`:""}</figure>`;
      main.innerHTML = `<div class="wrap">
        <a class="back" href="work.html">← All groups</a>
        <h1 class="page-title">${esc(g.title)}</h1><hr class="rule">
        ${g.intro?`<p class="page-lead">${esc(g.intro)}</p>`:""}
        ${(g.covers||[]).length?`<div class="group-covers">${g.covers.map(fig).join("")}</div>`:""}
        ${ps.length?`<h2 class="section">Projects</h2><div class="grid">${ps.map(p=>`
          <a class="card" href="project.html?p=${encodeURIComponent(p.slug)}">
            <div class="thumb">${p.cover?`<img src="${esc(p.cover.src)}" alt="${esc(p.cover.alt)}" loading="lazy">`:""}</div>
            <div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></div></a>`).join("")}</div>`:""}
        ${m.length?`<h2 class="section">With the group</h2><div class="gallery moments">${m.map(fig).join("")}</div>`:""}
        <p style="margin:24px 0 72px"><a class="btn ghost" href="work.html">Back to all groups</a></p></div>`;
    },

    project(){
      const slug = new URLSearchParams(location.search).get("p");
      const p = S.projects.find(x => x.slug === slug);
      if (!p){ main.innerHTML = `<div class="wrap"><h1 class="page-title">Project not found</h1><a class="btn" href="work.html">Back to Work</a></div>`; return; }
      document.title = `${p.title} — Renata Martins`;
      const facts = [["Group",p.age],["Context",p.context],["Materials",p.materials],["Institution",p.institution],["Date",p.date]].filter(f=>f[1]);
      const qa = [["The proposal",p.proposed],["What the participants did",p.studentsDid],["What you can see",p.observe],["Language & art",p.englishLink]].filter(f=>f[1]);
      main.innerHTML = `<div class="wrap">
        <a class="back" href="${p.group?`group.html?g=${encodeURIComponent(p.group)}`:"work.html"}">← Back</a>
        <h1 class="page-title">${esc(p.title)}</h1>
        <p class="page-lead">${esc(p.summary)}</p>
        ${p.cover?`<div class="project-hero"><img src="${esc(p.cover.src.replace("-sm.","."))}" alt="${esc(p.cover.alt)}">${p.coverCredit?`<p class="credit">${esc(p.coverCredit)}</p>`:""}</div>`:""}
        ${facts.length?`<dl class="facts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${k==="Group"&&p.group?`<a href="group.html?g=${encodeURIComponent(p.group)}">${esc(v)}</a>`:esc(v)}</dd></div>`).join("")}</dl>`:""}
        ${qa.length?`<div class="qa">${qa.map(([k,v])=>`<div><h3>${k}</h3><p>${esc(v)}</p></div>`).join("")}</div>`:""}
        ${(p.images||[]).filter(i=>i.src!==p.cover?.src.replace("-sm.",".")).length?`<h2 class="section">${esc(p.galleryTitle||"In the classroom")}</h2><div class="gallery">${p.images.filter(i=>i.src!==p.cover?.src.replace("-sm.",".")).map(i=>`
          <figure><img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" ${i.w?`width="${i.w}" height="${i.h}"`:""}>
          ${i.caption||i.stage?`<figcaption>${i.stage?`<span class="stage">${esc(i.stage)}</span>`:""}${esc(i.caption||"")}</figcaption>`:""}</figure>`).join("")}</div>`:""}
        <a class="btn ghost" href="${p.group?`group.html?g=${encodeURIComponent(p.group)}`:"work.html"}">Back to ${esc((S.groups||[]).find(x=>x.id===p.group)?.title||"Work")}</a><div style="height:64px"></div></div>`;
    },

    cv(){
      const pr = document.getElementById("cv-profile"); if (pr) { if (S.cv.profile) pr.textContent = S.cv.profile; else pr.previousElementSibling.remove(), pr.remove(); }
      const dl = document.getElementById("cv-download");
      if (S.cv.pdf){ dl.href = S.cv.pdf; dl.removeAttribute("aria-disabled"); } else { dl.setAttribute("aria-disabled","true"); dl.removeAttribute("href"); }
      const sec = (id, items, f) => { const el = document.getElementById(id); el.innerHTML = items.length ? items.map(f).join("") : `<li><span class="todo">Pending — from CV</span></li>`; };
      sec("cv-teaching", S.cv.teaching, x=>`<li><span class="dates">${esc(x.dates)}</span><div><div class="role">${esc(x.role)}</div><div class="place">${esc([x.place,x.location].filter(Boolean).join(", "))}</div>${x.note?`<div>${esc(x.note)}</div>`:""}</div></li>`);
      sec("cv-education", S.cv.education, x=>`<li><span class="dates">${esc(x.dates)}</span><div><div class="role">${esc(x.title)}</div><div class="place">${esc(x.place)}</div>${x.note?`<div>${esc(x.note)}</div>`:""}</div></li>`);
      sec("cv-training", S.cv.training, x=>`<li><span class="dates">${esc(x.dates)}</span><div><div class="role">${esc(x.title)}</div><div class="place">${esc(x.place||"")}</div></div></li>`);
      sec("cv-languages", S.cv.languages, x=>`<li><span class="dates">${esc(x.language)}</span><div>${esc(x.level)}</div></li>`);
    },

    contact(){
      const c = S.contact, items = [];
      const I = {
        mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
        linkedin: ICONS.linkedin, whatsapp: ICONS.whatsapp, line: ICONS.line };
      const row = (href, ico, label, text, ext) => `<li><a href="${esc(href)}"${ext?' target="_blank" rel="noopener"':""}><span class="ico">${I[ico]}</span><span><span class="label">${label}</span>${esc(text)}</span></a></li>`;
      if (c.email) items.push(row(`mailto:${c.email}`, "mail", "Email", c.email));
      if (c.linkedin) items.push(row(c.linkedin, "linkedin", "LinkedIn", "Renata Martins", true));
      if (c.line) items.push(row(c.line, "line", "LINE", "Add me on LINE", true));
      else if (c.linePhone) items.push(`<li><div class="static"><span class="ico">${I.line}</span><span><span class="label">LINE</span><span style="white-space:nowrap">${esc(c.linePhone)}</span></span></div></li>`);
      if (c.whatsapp) items.push(row(c.whatsapp, "whatsapp", "WhatsApp", "Send me a message", true));
      document.getElementById("contact-list").innerHTML = items.join("");
    }
  };
  R[page] && R[page]();
})();
