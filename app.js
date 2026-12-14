(function () {
"use strict";
var BASE = window.SITE_DATA;
var DKEY = "aa_portfolio_draft_v2", AKEY = "aa_admin_v1";
var PAGE = document.body.dataset.page;
var app = document.getElementById("app");
var $ = function (s, r) { return (r || document).querySelector(s); };
var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
var lines = function (s) { return String(s).split("\n").map(function (x) { return x.trim(); }).filter(Boolean); };
var csv = function (s) { return String(s).split(",").map(function (x) { return x.trim(); }).filter(Boolean); };
var slug = function (s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project"; };

/* Not real security: it only decides whether the editing tools appear. Edits never reach the live site until you export and re-upload. */
function hash(s) {
  var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

var admin=false; try {admin = sessionStorage.getItem(AKEY) === "1"} catch(e) {}
var D = clone(BASE);
if (admin) { try { var dr = localStorage.getItem(DKEY); if (dr) D = JSON.parse(dr); } catch (e) {} }

function toast(msg) {
  var t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 4500);
}
function save() {
  if (!admin) return;
  try { localStorage.setItem(DKEY, JSON.stringify(D)); }
  catch (e) { toast("Browser storage is full. Export now, and use file paths in the media folder for large images."); }
}
function get(p) { return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, D); }
function set(p, v) { var ks = p.split("."), last = ks.pop(); ks.reduce(function (a, k) { return a[k]; }, D)[last] = v; save(); }

/* ---------- building blocks ---------- */
function T(path, tag, cls, ml) {
  return "<" + tag + ' class="' + (cls || "") + '" data-e="' + path + '"' + (ml ? ' data-ml="1"' : "") + ">" + esc(get(path)) + "</" + tag + ">";
}
function A(act, label, extra) { return admin ? '<button class="abtn" data-act="' + act + '" ' + (extra || "") + ">" + label + "</button>" : ""; }
function ytId(u) { var m = String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/); return m && m[1]; }
function isVid(u) { return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(u) || /^data:video/.test(u); }
function media(src, alt, ph, path, cls) {
  var inner;
  if (!src) inner = '<span class="phtxt">' + esc(ph || "Photo or video coming soon") + "</span>";
  else if (ytId(src)) inner = '<iframe src="https://www.youtube.com/embed/' + ytId(src) + '" title="' + esc(alt) + '" allowfullscreen loading="lazy"></iframe>';
  else if (isVid(src)) inner = '<video src="' + esc(src) + '" controls muted playsinline preload="metadata"></video>';
  else inner = '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy">';
  var chg = admin && path ? '<button class="abtn chg" data-act="media" data-path="' + path + '">Change photo / video</button>' : "";
  return '<div class="media ' + (cls || "") + (src ? "" : " empty") + '">' + inner + chg + "</div>";
}
function chips(arr, cls) { return '<div class="chips ' + (cls || "") + '">' + arr.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>"; }
function footer() { return '<footer class="foot">' + T("site.footer", "span") + "</footer>"; }

/* ---------- index page ---------- */
function card(p) {
  var idx = D.projects.indexOf(p), wip = p.status === "wip";
  var inner = media(p.media, p.title, p.caption, "projects." + idx + ".media") +
    '<div class="cbody"><div class="pmeta"><span>' + esc(p.dates) + "</span>" + (wip ? '<span class="wipb">WIP</span>' : "") + "</div><h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p>" + chips(p.tags) + (admin ? "" : '<span class="more">View project &rarr;</span>') + "</div>";
  var ctl = admin ? '<div class="ctl"><button class="abtn" data-act="editProj" data-id="' + p.id + '">Edit</button><button class="abtn" data-act="mvProj" data-id="' + p.id + '" data-d="-1" title="Move earlier">&larr;</button><button class="abtn" data-act="mvProj" data-id="' + p.id + '" data-d="1" title="Move later">&rarr;</button><a class="abtn" href="project.html?id=' + encodeURIComponent(p.id) + '">Open page</a></div>' : "";
  return '<article class="proj' + (wip ? " wip" : "") + '">' + ctl + (admin ? '<div class="cwrap">' + inner + "</div>" : '<a class="cwrap" href="project.html?id=' + encodeURIComponent(p.id) + '">' + inner + "</a>") + "</article>";
}
function renderIndex() {
  var s = D.site;
  document.title = s.name + " | " + s.tag;
  var done = D.projects.filter(function (p) { return p.status !== "wip"; });
  var wip = D.projects.filter(function (p) { return p.status === "wip"; });
  app.innerHTML =
    '<header class="topnav"><div class="brand">' + T("site.brand", "span") + '</div><nav><a href="#projects">Projects</a><a href="#wip">In progress</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav></header>' +
    '<section class="hero" id="top"><div class="wrap">' + T("site.tag", "p", "eyebrow") + T("site.heroTitle", "h1", "big") + T("site.heroText", "p", "lede", true) +
    chips(s.domains, "dark") + A("editList", "&#9998; Edit focus areas", 'data-path="site.domains" data-sep="," data-label="Focus areas"') +
    '<div class="actions"><a class="btn primary" href="#projects">See my projects</a><a class="btn" href="#contact">Get in touch</a></div>' +
    '<div class="stats">' + s.stats.map(function (x, i) { return "<div>" + T("site.stats." + i + ".v", "strong") + T("site.stats." + i + ".l", "span") + "</div>"; }).join("") + "</div></div></section>" +
    '<section class="sec" id="projects"><div class="wrap">' + T("site.projectsHeading", "h2") + T("site.projectsLead", "p", "lead", true) +
    '<div class="pgrid">' + done.map(card).join("") + "</div>" + A("addProj", "+ Add project", 'data-st="done"') + "</div></section>" +
    (wip.length || admin ? '<section class="sec alt" id="wip"><div class="wrap">' + T("site.wipHeading", "h2") + T("site.wipLead", "p", "lead", true) +
      '<div class="pgrid">' + wip.map(card).join("") + "</div>" + A("addProj", "+ Add work-in-progress project", 'data-st="wip"') + "</div></section>" : "") +
    '<section class="sec" id="experience"><div class="wrap">' + T("site.expHeading", "h2") + "<div>" +
    D.experience.map(function (e, i) {
      return '<div class="exp"><div class="logo">' + (e.logo ? '<img src="' + esc(e.logo) + '" alt="' + esc(e.company) + ' logo">' : esc(e.initials)) +
        (admin ? '<button class="abtn chg" data-act="media" data-path="experience.' + i + '.logo">Logo</button>' : "") + "</div><div>" +
        T("experience." + i + ".company", "h3") + T("experience." + i + ".role", "div", "role") +
        "<ul>" + e.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
        (admin ? '<div class="ctl2"><button class="abtn" data-act="editExp" data-i="' + i + '">Edit bullets &amp; details</button><button class="abtn" data-act="mvExp" data-i="' + i + '" data-d="-1">&uarr;</button><button class="abtn" data-act="mvExp" data-i="' + i + '" data-d="1">&darr;</button></div>' : "") + "</div></div>";
    }).join("") + "</div>" + A("addExp", "+ Add job") + "</div></section>" +
    '<section class="sec alt" id="skills"><div class="wrap">' + T("site.skillsHeading", "h2") + '<div class="cols">' +
    D.skills.map(function (g, i) { return "<div><h3>" + esc(g.name) + "</h3>" + chips(g.items) + A("editSkill", "&#9998; Edit", 'data-i="' + i + '"') + "</div>"; }).join("") +
    "</div>" + A("addSkill", "+ Add skill group") + "</div></section>" +
    '<section class="sec" id="about"><div class="wrap">' + T("site.aboutHeading", "h2") + '<div class="two">' + T("site.about1", "p", "", true) + T("site.about2", "p", "", true) + "</div></div></section>" +
    '<section class="sec alt" id="education"><div class="wrap">' + T("site.eduHeading", "h2") + '<div class="two"><div>' +
    s.edu.map(function (l, i) { return "<p" + (i === 0 ? ' class="strong"' : "") + ">" + esc(l) + "</p>"; }).join("") + "</div></div>" +
    A("editList", "&#9998; Edit education lines", 'data-path="site.edu" data-sep="\n" data-label="Education"') + "</div></section>" +
    '<section class="deep" id="contact"><div class="wrap center">' + T("site.contactHeading", "p", "eyebrow") +
    '<a class="mailbig" href="mailto:' + esc(s.email) + '">' + esc(s.email) + "</a>" +
    '<div class="clinks"><a href="' + esc(s.linkedin) + '">LinkedIn</a><a href="mailto:' + esc(s.email2) + '">' + esc(s.email2) + '</a><a href="tel:' + esc((s.phone||"").replace(/[^+\d]/g, "")) + '">' + esc(s.phone) + '</a><a href="' + esc(s.resume) + '">Resume (PDF)</a></div>' +
    A("editContact", "&#9998; Edit contact details") + "</div></section>" + footer();
}

/* ---------- project page ---------- */
function renderProject() {
  var id = new URLSearchParams(location.search).get("id");
  var i = D.projects.findIndex(function (p) { return p.id === id; });
  var top = '<header class="topnav"><div class="brand"><a href="index.html">' + esc(D.site.brand) + '</a></div><nav><a href="index.html#projects">&larr; All projects</a><a href="index.html#contact">Contact</a></nav></header>';
  if (i < 0) { app.innerHTML = top + '<div class="wrap pad"><h1>Project not found</h1><p><a class="btn primary" href="index.html">Back to portfolio</a></p></div>'; return; }
  var p = D.projects[i], P = "projects." + i;
  document.title = p.title + " | " + D.site.name;
  var prev = D.projects[i - 1], next = D.projects[i + 1];
  var side = '<aside class="side"><h4>Status</h4><p>' + (p.status === "wip" ? '<span class="wipb">Work in progress</span>' : "Completed") + "</p><h4>Timeline</h4>" + T(P + ".dates", "p") +
    (p.role || admin ? "<h4>Role</h4>" + T(P + ".role", "p") : "") + (p.tags.length ? "<h4>Tools &amp; skills</h4>" + chips(p.tags) : "") +
    (p.link ? '<h4>More</h4><p><a href="' + esc(p.link) + '">Related link &rarr;</a></p>' : "") + "</aside>";
  var gal = p.gallery.map(function (g, k) {
    return "<figure>" + media(g.src, g.caption, "Photo or video coming soon", P + ".gallery." + k + ".src") + "<figcaption>" + T(P + ".gallery." + k + ".caption", "span") +
      (admin ? '<button class="abtn" data-act="delGal" data-k="' + k + '">Remove</button>' : "") + "</figcaption></figure>";
  }).join("");
  app.innerHTML = top + '<div class="wrap pad"><p class="eyebrow">' + (p.status === "wip" ? "Work in progress" : "Project") + "</p>" + T(P + ".title", "h1", "ptitle") +
    (admin ? '<div class="ctl2"><button class="abtn" data-act="editProj" data-id="' + p.id + '">Edit details, tags &amp; bullets</button></div>' : "") +
    media(p.media, p.title, p.caption, P + ".media", "hero-media") +
    '<div class="pcols"><div class="pmain">' + T(P + ".summary", "p", "lede", true) +
    (p.bullets.length || admin ? "<h2>What I did</h2><ul>" + p.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "") +
    (p.outcome || admin ? "<h2>Outcome</h2>" + T(P + ".outcome", "p", "", true) : "") + "</div>" + side + "</div>" +
    (gal || admin ? "<h2>Gallery</h2><div class=\"gal\">" + gal + "</div>" + A("addGal", "+ Add photo or video") : "") +
    '<div class="pn">' + (prev ? '<a href="project.html?id=' + encodeURIComponent(prev.id) + '">&larr; ' + esc(prev.title) + "</a>" : "<span></span>") + (next ? '<a href="project.html?id=' + encodeURIComponent(next.id) + '">' + esc(next.title) + " &rarr;</a>" : "<span></span>") + "</div></div>" + footer();
}

/* ---------- modal forms ---------- */
function fieldHTML(f, v) {
  v = v == null ? "" : v;
  var l = "<label>" + esc(f.l) + "</label>";
  if (f.t === "area") return l + '<textarea data-k="' + f.k + '">' + esc(v) + "</textarea>";
  if (f.t === "password") return l + '<input type="password" data-k="' + f.k + '" autocomplete="off">';
  if (f.t === "select") return l + '<select data-k="' + f.k + '">' + f.o.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === v ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>";
  if (f.t === "media") return l + '<input type="text" data-k="' + f.k + '" value="' + esc(String(v).indexOf("data:") === 0 ? "(uploaded image)" : v) + '" placeholder="media/photo.jpg, a web address, or a YouTube link"><input type="file" data-file="' + f.k + '" accept="image/*,video/*"><div class="hint">Upload a photo (it is resized and stored inside your export), or type the path of a file in your media folder. For video use a media-folder path or a YouTube link. Clear the box to remove it.</div><div class="mstat" data-stat="' + f.k + '"></div>';
  return l + '<input type="text" data-k="' + f.k + '" value="' + esc(v) + '">';
}
function readImage(file, max) {
  return new Promise(function (res, rej) {
    if (file.type.indexOf("video/") === 0) { rej(new Error("Videos are too big to embed. Put the file in the media folder and type its path (for example media/demo.mp4), or paste a YouTube link.")); return; }
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL(file.type === "image/png" && max <= 500 ? "image/png" : "image/jpeg", 0.82));
      };
      img.onerror = function () { rej(new Error("Could not read that image.")); };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
function closeModal() { var m = $("#modal"); m.hidden = true; m.innerHTML = ""; }
function form(title, fields, vals, onSave, onDelete, max) {
  var m = $("#modal"), held = {};
  m.innerHTML = '<div class="mbox"><h3>' + esc(title) + "</h3>" + fields.map(function (f) { return fieldHTML(f, vals[f.k]); }).join("") +
    '<div class="mrow"><button class="btn primary" data-m="save">Save</button><button class="btn" data-m="cancel">Cancel</button>' + (onDelete ? '<button class="btn danger" data-m="del">Delete</button>' : "") + "</div></div>";
  m.hidden = false;
  var first = m.querySelector("input,textarea,select"); if (first) first.focus();
  m.querySelectorAll("[data-file]").forEach(function (fi) {
    fi.onchange = function () {
      var f = fi.files[0]; if (!f) return;
      var st = m.querySelector('[data-stat="' + fi.dataset.file + '"]');
      readImage(f, max || 1600).then(function (d) { held[fi.dataset.file] = d; m.querySelector('[data-k="' + fi.dataset.file + '"]').value = "(uploaded " + f.name + ")"; st.textContent = "Ready. Click Save."; })
        .catch(function (e) { st.textContent = e.message; });
    };
  });
  m.onkeydown = function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "file") { e.preventDefault(); m.querySelector('[data-m="save"]').click(); } if (e.key === "Escape") closeModal(); };
  m.onclick = function (e) {
    var b = e.target.closest("[data-m]");
    if (!b) { if (e.target === m) closeModal(); return; }
    if (b.dataset.m === "cancel") closeModal();
    if (b.dataset.m === "save") {
      var o = {};
      m.querySelectorAll("[data-k]").forEach(function (el) {
        var k = el.dataset.k;
        o[k] = held[k] !== undefined ? held[k] : (/^\((uploaded|\w)/.test(el.value) && el.value.indexOf("(uploaded") === 0 ? vals[k] : el.value);
      });
      closeModal(); onSave(o);
    }
    if (b.dataset.m === "del") { if (b.dataset.sure) { closeModal(); onDelete(); } else { b.dataset.sure = 1; b.textContent = "Click again to delete"; } }
  };
}

/* ---------- editors ---------- */
var PF = [
  { k: "title", l: "Title" }, { k: "dates", l: "Dates (for example Dec 2024 - May 2025)" },
  { k: "status", l: "Section", t: "select", o: [["done", "Finished projects"], ["wip", "Work in progress"]] },
  { k: "media", l: "Main photo or video", t: "media" }, { k: "caption", l: "Photo caption or alternate text" },
  { k: "summary", l: "Short summary (shown on the card and the top of the project page)", t: "area" },
  { k: "category", l: "Project category" }, { k: "kind", l: "Image label (e.g. Concept render)" },
  { k: "challenge", l: "Design challenge", t: "area" }, { k: "role", l: "Your role (project page)", t: "area" }, { k: "bullets", l: "What I did (one bullet per line)", t: "area" },
  { k: "outcome", l: "Outcome / results", t: "area" }, { k: "tags", l: "Tools & skills (comma separated)" }, { k: "link", l: "Related link (optional: video, report, GitHub)" }
];
function editProject(id, st) {
  var isNew = !id;
  var p = isNew ? { title: "", dates: "", status: st || "done", media: "", caption: "Photo or video coming soon", summary: "", role: "", bullets: [], outcome: "", tags: [], link: "", gallery: [] } : D.projects.find(function (x) { return x.id === id; });
  var vals = Object.assign({}, p, { bullets: p.bullets.join("\n"), tags: p.tags.join(", ") });
  form(isNew ? "Add project" : "Edit project", PF, vals, function (o) {
    var n = Object.assign({}, p, { title: o.title.trim() || "Untitled project", dates: o.dates, status: o.status, media: o.media, caption: o.caption, summary: o.summary, category:o.category, kind:o.kind, challenge:o.challenge, role: o.role, bullets: lines(o.bullets), outcome: o.outcome, tags: csv(o.tags), link: o.link });
    if (isNew) { var base = slug(n.title), nid = base, c = 2; while (D.projects.some(function (x) { return x.id === nid; })) nid = base + "-" + c++; n.id = nid; D.projects.push(n); }
    else Object.assign(p, n);
    save(); render();
  }, isNew ? null : function () { D.projects = D.projects.filter(function (x) { return x !== p; }); save(); if (PAGE === "project") location.href = "index.html"; else render(); });
}
function mvProject(id, d) {
  var p = D.projects.find(function (x) { return x.id === id; });
  var same = D.projects.filter(function (x) { return x.status === p.status; }), q = same[same.indexOf(p) + d];
  if (!q) return;
  var a = D.projects.indexOf(p), b = D.projects.indexOf(q); D.projects[a] = q; D.projects[b] = p; save(); render();
}
function editMedia(path) {
  var isLogo = /\.logo$/.test(path);
  form(isLogo ? "Company logo" : "Photo or video", [{ k: "v", l: isLogo ? "Logo image" : "Photo or video", t: "media" }], { v: get(path) }, function (o) { set(path, o.v.trim()); render(); }, null, isLogo ? 400 : 1600);
}
function editExp(i) {
  var isNew = i < 0, e = isNew ? { company: "", initials: "", logo: "", role: "", bullets: [] } : D.experience[i];
  form(isNew ? "Add job" : "Edit job", [{ k: "company", l: "Company or group" }, { k: "initials", l: "Initials (shown if there is no logo)" }, { k: "logo", l: "Logo", t: "media" }, { k: "role", l: "Role, location, dates" }, { k: "bullets", l: "Bullets (one per line)", t: "area" }],
    Object.assign({}, e, { bullets: e.bullets.join("\n") }), function (o) {
      var n = { company: o.company, initials: o.initials, logo: o.logo, role: o.role, bullets: lines(o.bullets) };
      if (isNew) D.experience.push(n); else D.experience[i] = n; save(); render();
    }, isNew ? null : function () { D.experience.splice(i, 1); save(); render(); }, 400);
}
function editSkill(i) {
  var isNew = i < 0, g = isNew ? { name: "", items: [] } : D.skills[i];
  form(isNew ? "Add skill group" : "Edit skill group", [{ k: "name", l: "Group name" }, { k: "items", l: "Items (comma separated)", t: "area" }], { name: g.name, items: g.items.join(", ") }, function (o) {
    var n = { name: o.name, items: csv(o.items) }; if (isNew) D.skills.push(n); else D.skills[i] = n; save(); render();
  }, isNew ? null : function () { D.skills.splice(i, 1); save(); render(); });
}
function editList(path, sep, label) {
  var nl = sep === "\n";
  form(label, [{ k: "v", l: label + (nl ? " (one per line)" : " (comma separated)"), t: "area" }], { v: get(path).join(nl ? "\n" : ", ") }, function (o) { set(path, nl ? lines(o.v) : csv(o.v)); render(); });
}
function editContact() {
  form("Contact details", [{ k: "github", l: "GitHub address" }, { k: "email", l: "Main email" }, { k: "email2", l: "Second email" }, { k: "phone", l: "Phone" }, { k: "linkedin", l: "LinkedIn address" }, { k: "resume", l: "Resume file (keep resume.pdf, or replace the file in the folder)" }], D.site, function (o) { Object.assign(D.site, o); save(); render(); });
}

/* ---------- admin session ---------- */
function login() {
  if (!BASE.site.passHash) {
    if (!confirm("Open the local draft editor? Edits stay in this browser until you export and publish them."))return;
    sessionStorage.setItem(AKEY,"1");
    history.replaceState(null,"",location.pathname+location.search);
    location.reload();
    return;
  }
  form("Owner sign-in", [{ k: "pw", l: "Passcode", t: "password" }], {}, function (o) {
    if (BASE.site.passHash && hash(o.pw) === BASE.site.passHash) { sessionStorage.setItem(AKEY, "1"); history.replaceState(null, "", location.pathname + location.search); location.reload(); }
    else toast("Wrong passcode.");
  });
}
function exportData() {
  var txt = "window.SITE_DATA = " + JSON.stringify(D, null, 2) + ";\n";
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: "text/javascript" })); a.download = "data.js";
  document.body.appendChild(a); a.click(); a.remove();
  toast("Downloaded data.js. Replace the copy in your site folder, then publish the update.");
}
function bar() {
  var b = $("#abar");
  if (!admin) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement("div"); b.id = "abar"; document.body.appendChild(b); }
  b.innerHTML = '<span>Editing a draft on this device</span><button data-act="export">Export data.js</button><button data-act="pass">Passcode</button><button data-act="discard">Discard draft</button><button data-act="exit">Exit</button>';
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-act]"); if (!b || !admin) return;
  var a = b.dataset.act, d = b.dataset;
  if (a === "editProj") editProject(d.id);
  else if (a === "addProj") editProject(null, d.st);
  else if (a === "mvProj") mvProject(d.id, +d.d);
  else if (a === "media") editMedia(d.path);
  else if (a === "editExp") editExp(+d.i);
  else if (a === "addExp") editExp(-1);
  else if (a === "mvExp") { var j = +d.i + +d.d; if (j >= 0 && j < D.experience.length) { var t = D.experience[j]; D.experience[j] = D.experience[+d.i]; D.experience[+d.i] = t; save(); render(); } }
  else if (a === "editSkill") editSkill(+d.i);
  else if (a === "addSkill") editSkill(-1);
  else if (a === "editList") editList(d.path, d.sep, d.label);
  else if (a === "editContact") editContact();
  else if (a === "addGal") { var id = new URLSearchParams(location.search).get("id"); D.projects.find(function (x) { return x.id === id; }).gallery.push({ src: "", caption: "Caption" }); save(); render(); }
  else if (a === "delGal") { if (b.dataset.sure) { var id2 = new URLSearchParams(location.search).get("id"); D.projects.find(function (x) { return x.id === id2; }).gallery.splice(+d.k, 1); save(); render(); } else { b.dataset.sure = 1; b.textContent = "Sure?"; } }
  else if (a === "export") exportData();
  else if (a === "pass") form("Change passcode", [{ k: "pw", l: "New passcode", t: "password" }], {}, function (o) { if (o.pw.length < 6) { toast("Use at least 6 characters."); return; } D.site.passHash = hash(o.pw); save(); toast("Saved in your draft. Export and re-upload to make it permanent."); });
  else if (a === "discard") { if (b.dataset.sure) { localStorage.removeItem(DKEY); location.reload(); } else { b.dataset.sure = 1; b.textContent = "Click again to discard"; } }
  else if (a === "exit") { sessionStorage.removeItem(AKEY); location.reload(); }
});
document.addEventListener("focusout", function (e) { if (!admin) return; var el = e.target.closest && e.target.closest("[data-e]"); if (el) set(el.dataset.e, el.textContent.trim()); });
document.addEventListener("keydown", function (e) {
  if (admin && e.target.matches && e.target.matches("[data-e]:not([data-ml])") && e.key === "Enter") { e.preventDefault(); e.target.blur(); }
  if (!admin && e.ctrlKey && e.shiftKey && (e.key === "E" || e.key === "e")) { e.preventDefault(); login(); }
});
document.addEventListener("paste", function (e) { if (admin && e.target.closest && e.target.closest("[data-e]")) { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); } });

/* Public portfolio. Owner editing uses the original controls. */
function portfolio(){
  const s=D.site,projects=D.projects;
  const icons={
    email:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    file:'<path d="M14 2H5v20h14V7zM14 2v6h5M9 12h6m-6 4h6"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    prev:'<path d="m15 5-7 7 7 7"/>', next:'<path d="m9 5 7 7-7 7"/>',menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
    close:'<path d="M5 5l14 14M19 5 5 19"/>',zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>'
  };
  const icon=n=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
  const info=p=>'project.html?id='+encodeURIComponent(p.id);
  const image=(src,name,priority=false)=>`<img src="${esc(src)}" alt="${esc(name)}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
  const list=xs=>`<ul>${xs.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul>`;
  const isPhoto=src=>src&&!ytId(src)&&!isVid(src);
  const home=PAGE==='index'?'':'index.html';
  const header=`<a href="#main" class="skip">Skip to content</a><header><div class="width navrow"><a class="word" href="${home||'#top'}"><img src="mark.svg" width="42" height="32" alt="">${esc(s.name)}</a>
  <nav id="navlinks">${['Projects','Experience','Skills','About'].map(t=>`<a href="${home}#${t.toLowerCase()}">${t}</a>`).join('')}</nav>
  <a class="touch" href="${s.email ? home+'#contact' : esc(s.contactURL)}">${icon('email')}Contact</a><button class="menu" aria-label="Menu" aria-controls="navlinks" aria-expanded="false">${icon('menu')}</button></div></header>`;
  const socials=`<a href="${esc(s.github)}">GitHub</a><a href="${esc(s.linkedin)}">LinkedIn</a>`;
  const foot=`<footer id="contact"><div class="width"><div class="label">${esc(s.contactHeading)}</div>${s.email?`<a class="address" href="mailto:${esc(s.email)}">${esc(s.email)}</a>`:`<a class="address" href="${esc(s.contactURL)}">Contact Aaron Altman</a>`}<div class="links">${socials}${s.email2?`<a href="mailto:${esc(s.email2)}">${esc(s.email2)}</a>`:''}${s.phone?`<a href="tel:${s.phone.replace(/[^+0-9]/g,'')}">${esc(s.phone)}</a>`:''}<a href="${esc(s.resume)}">Résumé (PDF)</a></div><div class="copyright">${esc(s.footer)}<a href="#top">Back to top</a></div></div></footer>`;
  function shell(body){
    app.innerHTML=header+'<main id="main">'+body+'</main>'+foot;
    const menu=$('.menu'), nav=$('#navlinks');
    function toggle(on){menu.setAttribute('aria-expanded',on);menu.innerHTML=icon(on?'close':'menu');nav.classList.toggle('open',on)}
    menu.onclick=e=>{e.stopPropagation();toggle(!nav.classList.contains('open'))};
    nav.onclick=()=>toggle(false);
    document.addEventListener('click',e=>{if(nav.classList.contains('open')&&(!e.target.closest('header')||e.target.closest('a')))toggle(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
  }
  const tags=xs=>`<div class="tags">${xs.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
  const status=p=>p.status==='wip'?'In progress':'Completed';
  function card(p){
    const pair=p.id==='magrep'&&p.gallery.find(g=>g.src.includes('magrep-3'));
    const fit=['christian','pantry-passport','james-bond-spy-watch','milwaukee-redesign'].includes(p.id)?'contain':'';
    return `<article data-status="${p.status}"><a href="${info(p)}">
      <div class="pic ${fit} ${pair?'pair':''} ${esc(p.id)}">${isPhoto(p.media)?image(p.media,p.caption||p.title):esc(p.title)}${pair?image(pair.src,pair.caption):''}</div>
      <div class="meta">${esc(p.category||p.tags[0]||'Project')}${p.kind?' · '+esc(p.kind):''}${p.status==='wip'?'<b>In progress</b>':''}</div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a></article>`
  }
  if(PAGE==='index'){
    const featured=['desk-robot-companion','magrep','digicam','pizza-former','led-lamp','rideable-minecraft-pig'].map(id=>projects.find(p=>p.id===id&&isPhoto(p.media))).filter(Boolean);
    let pos=0;
    const filters=[['all','All projects'],['done','Completed'],['wip','In progress']];
    shell(`<div class="intro"><div class="width heroGrid"><div class="heroCopy">
        <div class="label">Engineering portfolio</div><h1>${esc(s.heroTitle)}<span>.</span></h1><h2>${esc(s.tag)}</h2><p>${esc(s.heroText)}</p>
        <div class="buttons"><a class="action orange" href="#projects">${icon('grid')}View projects</a><a class="action" href="${esc(s.resume)}" target="_blank" rel="noopener">${icon('file')}Résumé</a></div>
        </div>${featured.length?`<div class="feature" role="region" aria-label="Featured projects"><div id="featured" aria-live="polite"></div><div class="controls"><button aria-label="Previous project">${icon('prev')}</button><button aria-label="Next project">${icon('next')}</button></div></div>`:''}</div></div>
        <section class="width block" id="projects"><div class="bar"><h2>${esc(s.projectsHeading)}</h2><div class="filters" role="group" aria-label="Filter projects">${filters.map(([id,t])=>`<button data-filter="${id}">${t}</button>`).join('')}</div></div>
        <div role="status" class="sr" id="count"></div><div class="works">${projects.map(card).join('')}</div></section>
        <section class="tint" id="experience"><div class="width block"><h2>${esc(s.expHeading)}</h2>${D.experience.map(e=>`<div class="job"><div class="joblogo">${e.logo?image(e.logo,e.company):esc(e.initials)}</div><div><h3>${esc(e.company)}</h3><p>${esc(e.role)}</p></div>${list(e.bullets)}</div>`).join('')}</div></section>
        <section class="width block" id="skills"><h2>${esc(s.skillsHeading)}</h2><div class="skills">${D.skills.map(g=>`<div><h3>${esc(g.name)}</h3>${tags(g.items)}</div>`).join('')}</div></section>
        <section class="tint" id="about"><div class="width block"><div class="bio"><div><h2>About me</h2><p>${esc(s.about1)}</p><p>${esc(s.about2)}</p></div><div id="education"><h2>Education</h2>${s.edu.map(x=>'<p>'+esc(x)+'</p>').join('')}</div></div><div class="facts">${s.stats.map(x=>`<div><strong>${esc(x.v)}</strong>${esc(x.l)}</div>`).join('')}</div></div></section>`);
    function feature(delta){
      pos=(pos+featured.length+delta)%featured.length;
      const p=featured[pos];
      $('#featured').innerHTML=`<a href="${info(p)}"><div class="showcase ${esc(p.id)}">${image(p.media,p.caption,true)}${p.id==='magrep'&&p.gallery.some(g=>g.src.endsWith('magrep-3.jpg'))?image(p.gallery.find(g=>g.src.endsWith('magrep-3.jpg')).src,'MagRep hardware mounted on the machine',true):''}</div><div class="legend"><strong>${esc(p.title)}</strong><span>${esc(p.kind||'Prototype')}</span></div></a>`;
    }
    if(featured.length){feature(0);document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>feature(i?1:-1))}
    function filter(id){
      $('#count').textContent=projects.filter(p=>id==='all'||p.status===id).length+' projects shown';
      document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===id));
      document.querySelectorAll('article').forEach(a=>a.hidden=id!=='all'&&id!==a.dataset.status);
    }
    document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter(b.dataset.filter);history.replaceState(null,'',b.dataset.filter==='all'?'#projects':'#'+b.dataset.filter)});
    function jump(){if(['#wip','#done'].includes(location.hash)){filter(location.hash.slice(1));$('#projects').scrollIntoView()}else if(location.hash==='#projects')filter('all')}
    filter('all');jump();window.addEventListener('hashchange',jump);
    document.querySelectorAll('a[href="#projects"]').forEach(a=>a.addEventListener('click',()=>filter('all')));
  }else{
    const id=new URLSearchParams(location.search).get('id'),i=projects.findIndex(p=>p.id===id),p=projects[i];
    if(!p){shell('<div class="width block"><h1>Project not found</h1><a href="index.html#projects">View projects</a></div>');return}
    document.title=p.title+' | '+s.name;
    const frames=[{src:p.media,caption:p.caption||p.title},...p.gallery].filter(g=>g.src);
    const next=projects[(i+1)%projects.length],prev=projects[(i+projects.length-1)%projects.length];
    shell(`<section class="width detail"><a href="index.html#projects" class="back">${icon('grid')}All projects</a><div class="split"><div class="viewer"><figure id="frame"></figure><div class="thumbs">${frames.length>1?frames.map((g,j)=>`<button aria-label="View image ${j+1}">${isPhoto(g.src)?image(g.src,g.caption):'Video'}</button>`).join(''):''}</div></div>
    <div class="story"><div class="label">${p.dates==='Concept'?'Concept':status(p)}${p.dates&&p.dates!=='Concept'?' · '+esc(p.dates):''}</div><h1>${esc(p.title)}</h1><p class="summary">${esc(p.summary)}</p>${tags(p.tags)}
    ${p.challenge?'<h2>Design challenge</h2><p>'+esc(p.challenge)+'</p>':''}
    ${p.role?'<h2>My role</h2><p>'+esc(p.role)+'</p>':''}
    ${p.bullets.length?'<h2>'+(p.dates==='Concept'?'Design goals':p.status==='wip'?'Design & development':'What I did')+'</h2>'+list(p.bullets):''}
    ${p.outcome?'<h2>'+(p.status==='wip'?'Current status':'Outcome')+'</h2><p>'+esc(p.outcome)+'</p>':''}${p.link?`<a href="${esc(p.link)}">Project resource</a>`:''}</div></div>
    <div class="adjacent"><a href="${info(prev)}"><small>Previous project</small>${esc(prev.title)}</a><a href="${info(next)}"><small>Next project</small>${esc(next.title)}</a></div></section>
    <dialog aria-label="Enlarged project photo"><button class="close" aria-label="Close">${icon('close')}</button><div class="full"></div><div class="tray">${frames.length>1&&frames.every(g=>isPhoto(g.src))?`<button aria-label="Previous image">${icon('prev')}</button><span aria-live="polite"></span><button aria-label="Next image">${icon('next')}</button>`:''}</div></dialog>`);
    const dialog=$('dialog');
    let current=0;
    function fillZoom(){
      const g=frames[current];$('.full').classList.remove('detailZoom');
      $('.full').innerHTML='<button aria-label="Toggle larger view">'+image(g.src,g.caption,true)+'</button>';
      $('.full').scrollTo(0,0);
      const count=$('.tray span');
      if(count) count.textContent=(current+1)+' / '+frames.length;
    }
    function advance(delta) {
      if(!$('.tray button'))return;
      show((current+delta+frames.length)%frames.length);
      fillZoom();
    }
    document.querySelectorAll('.tray button').forEach((b,j)=>b.onclick=()=>advance(j?1:-1));
    dialog.addEventListener('keydown',event=>{
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();advance(event.key==='ArrowRight'?1:-1)}
    });
    dialog.addEventListener('close',()=>$('.enlarge')?.focus({preventScroll:true}));
    function show(j){
      const g=frames[j];if(!g)return;current=j;
      $('#frame').innerHTML=(isPhoto(g.src)?`<button class="enlarge" aria-label="Enlarge image">${image(g.src,g.caption,true)}<span>${icon('zoom')}</span></button>`:media(g.src,g.caption))+'<figcaption>'+esc(g.caption)+'</figcaption>';
      document.querySelectorAll('.thumbs button').forEach((b,k)=>b.setAttribute('aria-pressed',j===k));
      if($('.enlarge'))$('.enlarge').onclick=()=>{fillZoom();dialog.showModal()};
    }
    $('.full').onclick=()=>$('.full').classList.toggle('detailZoom');
    $('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    document.querySelectorAll('.thumbs button').forEach((b,j)=>b.onclick=()=>show(j));show(0);
  }
}

function render() {
  if (!admin) {document.body.classList.add("public");document.body.id="top";portfolio();return;}
  document.body.classList.remove("public");
  if (PAGE === "project") renderProject(); else renderIndex();
  document.body.classList.toggle("admin", admin);
  if (admin) document.querySelectorAll("[data-e]").forEach(function (el) { el.contentEditable = "true"; el.spellcheck = true; });
  bar();
}
render();
if (location.hash === "#admin" && !admin) login();
})();
