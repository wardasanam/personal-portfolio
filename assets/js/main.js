/* Warda Naeem — portfolio interactions.
   Hero pause control + projects list / laptop preview / detail view. */

(function () {
  "use strict";

  /* ---------- Hero pause button ---------- */
  var pauseBtn = document.getElementById("pauseBtn");
  var scene = document.getElementById("scene");
  if (pauseBtn && scene) {
    pauseBtn.addEventListener("click", function () {
      var paused = scene.classList.toggle("paused");
      pauseBtn.textContent = paused ? "Play animation" : "Pause animation";
    });
  }

  /* ---------- Projects ---------- */
  var listEl = document.getElementById("projectList");
  var dotsEl = document.getElementById("dots");
  var screenEl = document.getElementById("laptopScreen");
  var stageEl = document.getElementById("stage");
  var panelEl = document.querySelector(".panel");
  if (!listEl || !screenEl) return;

  var GH = "https://github.com/wardasanam/";

  var projects = [
    {
      name: "Shoes Shop",
      tag: "E-commerce storefront",
      mock: "shop",
      desc: "A modern e-commerce front end built with React, Vite and Tailwind CSS, with a bold Neo-Brutalist look.",
      lead: "A shoe store that feels like a shop window — big type, strong colour and a checkout flow that stays out of the way.",
      body: "I built this as a complete storefront: product listings, filtering and a cart, all in a single-page React app. The Neo-Brutalist styling — heavy borders, flat colour and oversized type — makes the products the focus while keeping the interface playful.",
      features: ["Product grid with filtering and search", "Cart with add, remove and quantity controls", "Responsive layout from mobile to desktop", "Neo-Brutalist design system in Tailwind"],
      specs: [["Stack", "React + Vite"], ["Styling", "Tailwind CSS"], ["Type", "Front-end app"], ["Status", "Open source"]],
      repo: "shoes-shop"
    },
    {
      name: "Chat App",
      tag: "Real-time chat",
      mock: "chat",
      desc: "A real-time chat app with a cosmic design — twinkling stars and glowing effects — built with React and Socket.IO.",
      lead: "Messaging that feels alive: live rooms, instant delivery and a night-sky interface.",
      body: "A full real-time chat experience. Messages travel over Socket.IO, so conversations update instantly for everyone in the room — no refresh, no polling. The cosmic styling with glowing accents gives the app its own personality.",
      features: ["Live messaging with Socket.IO", "Chat rooms and online users", "Responsive cosmic-themed UI", "Message history per room"],
      specs: [["Stack", "React + Node.js"], ["Real-time", "Socket.IO"], ["Type", "Full-stack app"], ["Status", "Open source"]],
      repo: "chat-app"
    },
    {
      name: "AI Image Generator",
      tag: "Text-to-image app",
      mock: "images",
      desc: "A React + Node.js app that generates images from text prompts using Stable Diffusion.",
      lead: "Type a sentence, get a picture — an image studio powered by Stable Diffusion.",
      body: "The app sends a text prompt to a Node.js back end, which calls a Stable Diffusion model and returns the generated image. I focused on the experience around the model: a clean prompt box, loading states and a gallery of past generations.",
      features: ["Text-prompt image generation", "Node.js API back end", "Gallery of generated images", "Download generated artwork"],
      specs: [["Stack", "React + Node.js"], ["AI model", "Stable Diffusion"], ["Type", "Full-stack app"], ["Status", "Open source"]],
      repo: "AI_Image_Generator"
    },
    {
      name: "Expense Tracker",
      tag: "Personal finance",
      mock: "chart",
      desc: "A personal expense tracker in React, Firebase and Tailwind — track income and expenses and see spending habits at a glance.",
      lead: "Know where your money goes: income, spending and trends in one calm dashboard.",
      body: "A practical everyday tool. Users add income and expenses, and the dashboard visualises spending over time. Firebase handles authentication and storage, so data follows the user across devices.",
      features: ["Add income and expense entries", "Charts for spending habits", "Firebase auth and cloud storage", "Monthly summaries"],
      specs: [["Stack", "React + Firebase"], ["Styling", "Tailwind CSS"], ["Type", "Web app"], ["Status", "Open source"]],
      repo: "react-expense-tracker"
    },
    {
      name: "TaskDrops",
      tag: "Visual task manager",
      mock: "drops",
      desc: "A visual task manager with draggable droplets — double-click to complete, drag to trash, and track progress with animations.",
      lead: "Tasks as droplets: drag them around, drop them in the bin, watch your progress fill up.",
      body: "A to-do app that treats tasks as physical objects. Droplets can be dragged, completed with a double-click and thrown away — with playful animations that make finishing a task feel rewarding.",
      features: ["Drag-and-drop task droplets", "Double-click to complete", "Progress tracking with animations", "Local persistence"],
      specs: [["Stack", "React + JavaScript"], ["Type", "Front-end app"], ["Status", "Open source"]],
      repo: "TaskDrops"
    },
    {
      name: "Instagram Clone",
      tag: "Social app clone",
      mock: "grid",
      desc: "A fully responsive Instagram clone in React and Tailwind — feed, stories, reels, profile and more.",
      lead: "The Instagram experience, rebuilt from scratch: feed, stories, reels and profiles.",
      body: "A single-page app recreating the core of Instagram's mobile and web experience. It covers the feed, stories, reels and profile pages, all responsive and styled with Tailwind CSS.",
      features: ["Feed, stories and reels", "Profile pages", "Like, comment and follow interactions", "Fully responsive design"],
      specs: [["Stack", "React"], ["Styling", "Tailwind CSS"], ["Type", "Front-end app"], ["Status", "Open source"]],
      repo: "instagram-clone"
    },
    {
      name: "Spill the Tea",
      tag: "Anonymous confessions",
      mock: "tea",
      desc: "An anonymous confession platform — share unhinged thoughts, react with vibes, and watch confessions expire after 24 hours.",
      lead: "Anonymous confessions with a 24-hour lifespan — say it, then it's gone.",
      body: "A high-energy social experiment: anyone can post a confession anonymously, others react to it, and every post disappears after a day. The time limit keeps the timeline fresh and the tone light.",
      features: ["Anonymous posting", "Reactions and live timeline", "Posts expire after 24 hours", "Real-time updates"],
      specs: [["Stack", "React + JavaScript"], ["Type", "Web app"], ["Status", "Open source"]],
      repo: "spill-the-tea"
    },
    {
      name: "Memory Game",
      tag: "Card matching game",
      mock: "memory",
      desc: "A classic card-matching memory game built with React and styled with Tailwind CSS.",
      lead: "Flip the cards, find the pairs — a memory game in as few moves as you can.",
      body: "A polished take on the classic matching game. Cards flip with smooth animations, the move counter keeps score, and the game tracks your best run so you can try to beat it.",
      features: ["Card flip animations", "Move counter and best score", "Shuffled deck every game", "Responsive board"],
      specs: [["Stack", "React"], ["Styling", "Tailwind CSS"], ["Type", "Game"], ["Status", "Open source"]],
      repo: "memory-game"
    }
  ];

  var selected = 0;
  var detailOpen = false;

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  /* Mini preview shown on the laptop screen, one per project type. */
  function mockHTML(p) {
    var bar = '<div class="mock-bar">' + esc(p.name) + "</div>";
    if (p.mock === "shop") {
      return '<div class="mock">' + bar +
        '<div class="mock-img">Shoes</div>' +
        '<div class="mock-row"><div class="mock-card"><b></b><b></b><b></b></div>' +
        '<div class="mock-card"><b></b><b></b><b></b></div>' +
        '<div class="mock-card"><b></b><b></b><b></b></div></div></div>';
    }
    if (p.mock === "chat") {
      return '<div class="mock">' + bar +
        '<div class="mock-chat"><i></i><i></i><i></i><i></i><i></i></div></div>';
    }
    if (p.mock === "images") {
      return '<div class="mock">' + bar +
        '<div class="mock-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    }
    if (p.mock === "chart") {
      return '<div class="mock">' + bar +
        '<div class="mock-row"><div class="mock-card"><b></b><b></b><b></b></div></div>' +
        '<div class="mock-chart"><i style="height:40%"></i><i style="height:65%"></i><i style="height:52%"></i><i style="height:88%"></i><i style="height:70%"></i></div></div>';
    }
    if (p.mock === "drops") {
      return '<div class="mock">' + bar +
        '<div class="mock-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    }
    if (p.mock === "grid") {
      return '<div class="mock">' + bar +
        '<div class="mock-grid"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    }
    if (p.mock === "tea") {
      return '<div class="mock">' + bar +
        '<div class="mock-chat"><i></i><i></i><i></i><i></i></div></div>';
    }
    return '<div class="mock">' + bar +
      '<div class="mock-grid"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
  }

  function renderList() {
    listEl.innerHTML = "";
    dotsEl.innerHTML = "";
    projects.forEach(function (p, i) {
      var li = document.createElement("li");
      if (i === selected) li.className = "selected";
      li.innerHTML = "<span>" + esc(p.name) + "</span><small>" + esc(p.tag) + "</small>";
      li.addEventListener("click", function () {
        if (i === selected && !detailOpen) { openDetail(i); return; }
        select(i);
      });
      listEl.appendChild(li);

      var d = document.createElement("i");
      if (i === selected) d.className = "on";
      d.addEventListener("click", function () { select(i); });
      dotsEl.appendChild(d);
    });
  }

  function renderScreen() {
    screenEl.innerHTML = mockHTML(projects[selected]);
  }

  function select(i) {
    selected = i;
    detailOpen = false;
    if (stageEl) stageEl.classList.remove("tilted");
    renderList();
    renderScreen();
  }

  function openDetail(i) {
    selected = i;
    detailOpen = true;
    var p = projects[i];
    if (stageEl) stageEl.classList.add("tilted");
    renderScreen();

    var specs = p.specs.map(function (s) {
      return "<li><span>" + esc(s[0]) + "</span><span>" + esc(s[1]) + "</span></li>";
    }).join("");
    var feats = p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");

    panelEl.innerHTML =
      '<div class="detail">' +
        '<div class="browser-bar"><span class="dots3"><i></i><i></i><i></i></span>' +
        '<span class="url">github.com/wardasanam/' + esc(p.repo) + "</span>" +
        '<a class="visit" href="' + GH + p.repo + '" target="_blank" rel="noopener">VISIT &nearr;</a>' +
        '<button class="close-x" id="closeDetail" aria-label="Close">&times;</button></div>' +
        "<h2>" + esc(p.name) + "</h2>" +
        '<p class="kicker">' + esc(p.tag) + "</p>" +
        '<p class="lead">' + esc(p.lead) + "</p>" +
        '<p class="body">' + esc(p.body) + "</p>" +
        "<h3>What I built</h3><ul>" + feats + "</ul>" +
        "<h3>Development specs</h3><ul class=\"spec-list\">" + specs + "</ul>" +
        '<div class="actions">' +
          '<a class="btn btn-solid" href="' + GH + p.repo + '" target="_blank" rel="noopener">View code on GitHub</a>' +
          '<button class="btn btn-ghost" id="backBtn" type="button">&larr; All projects</button>' +
        "</div>" +
      "</div>";

    document.getElementById("closeDetail").addEventListener("click", closeDetail);
    document.getElementById("backBtn").addEventListener("click", closeDetail);
  }

  function closeDetail() {
    panelEl.innerHTML = '<ul class="project-list" id="projectList"></ul><div class="dots" id="dots"></div>';
    listEl = document.getElementById("projectList");
    dotsEl = document.getElementById("dots");
    select(selected);
  }

  /* Scrolling over the list cycles projects. */
  listEl.addEventListener("wheel", function (e) {
    if (detailOpen) return;
    e.preventDefault();
    var next = selected + (e.deltaY > 0 ? 1 : -1);
    if (next < 0) next = projects.length - 1;
    if (next >= projects.length) next = 0;
    select(next);
  }, { passive: false });

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (detailOpen) return;
      e.preventDefault();
      select((selected + (e.key === "ArrowDown" ? 1 : -1) + projects.length) % projects.length);
    }
    if (e.key === "Escape" && detailOpen) closeDetail();
  });

  select(0);
})();
