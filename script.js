
const OPS = [
    {
        id: "OPERATION 001",
        name: "ThesisMeet",
        status: "SUCCESS",
        obj: "Web application for managing thesis consultations between students and lecturers.",
        stack: ["Laravel", "Blade", "FullCalendar", "MySQL"],
        image: "asset/ops/thesismeet.png",
        report: {
            overview: "A Laravel-based scheduling platform designed to streamline thesis consultation management. Features lecturer schedule visualization, office hour management, and role-based access for students and faculty.",
            problem: "Students struggled to find available consultation times with lecturers, and managing office hours was cumbersome and unorganized.",
            approach: "Built a full-stack web application using Laravel backend with Blade templating, integrated FullCalendar for interactive schedule visualization, and implemented role-based access with multi-language support (English/Indonesian).",
            outcome: "Provides a centralized platform for viewing lecturer schedules, booking consultations, and managing office hours seamlessly."
        },
        links: [
            ["GitHub", "https://github.com/Joshua123895/ThesisMeet"]
        ]
    },
    {
        id: "OPERATION 002",
        name: "Itinerary",
        status: "DEPLOYED",
        obj: "React-based itinerary planning application for organizing and managing travel plans.",
        stack: ["React", "JavaScript", "CSS", "Responsive Design"],
        image: "asset/ops/itinerary.png",
        report: {
            overview: "A modern web application that enables users to create, organize, and manage detailed travel itineraries with an intuitive interface.",
            problem: "Travelers needed a centralized tool to plan multi-day trips, organize activities by date, and share itineraries efficiently.",
            approach: "Developed a React-based single-page application with component-driven architecture, state management for itinerary data, and responsive design for mobile and desktop.",
            outcome: "Deployed live with seamless itinerary creation, editing, and visualization capabilities for users to plan their trips effectively."
        },
        links: [
            ["Live", "https://itinerary.id"]
        ]
    },
    {
        id: "OPERATION 003",
        name: "Step Into Code",
        status: "IN_PROGRESS",
        obj: "Interactive web platform for students to learn Python programming with hands-on coding exercises.",
        stack: ["React", "Python", "Node.js", "Vercel"],
        image: "asset/ops/stepintocode.png",
        report: {
            overview: "An educational platform designed to teach Python fundamentals through interactive lessons, real-time code execution, and immediate feedback mechanisms.",
            problem: "Students learning Python needed an accessible, browser-based environment with guided exercises and instant feedback without complex setup.",
            approach: "Built a React frontend with integrated Python sandbox environment, allowing students to write, execute, and test code directly in the browser with structured lessons.",
            outcome: "Currently in active development with a functional learning interface where students can progress through Python tutorials and complete coding challenges."
        },
        links: [
            ["Live", "https://stepintocode.vercel.app"],
            ["GitHub", "https://github.com/Joshua123895/Step-Into-Code"]
        ]
    },
    {
        id: "OPERATION 004",
        name: "Portfolio Dashboard",
        status: "SUCCESS",
        obj: "Personal portfolio and project showcase dashboard with analytics and project filtering.",
        stack: ["React", "Tailwind CSS", "JavaScript", "REST API"],
        image: "asset/ops/portfolio.png",
        report: {
            overview: "A comprehensive portfolio dashboard that showcases projects, skills, and achievements with dynamic content management and filtering capabilities.",
            problem: "Need for a centralized platform to display and manage multiple projects, track their status, and provide comprehensive project details to potential collaborators.",
            approach: "Developed a React-based dashboard with modular project cards, advanced filtering by technology and status, and integrated project metadata from a structured data source.",
            outcome: "Created a professional portfolio platform that dynamically displays all projects with individual reports, links, and categorization for easy navigation and exploration."
        },
        links: [
            ["GitHub", "https://github.com/Joshua123895/portfolio"]
        ]
    }
];


const grid = document.getElementById("opsGrid");
OPS.forEach((op, i) => {
    const card = document.createElement("article");
    card.className = "op";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Open case file: " + op.name);
    card.innerHTML = `
    <div class="op__visual"><img src="${op.image}" alt="${op.name}" loading="lazy"></div>
    <div class="op__body">
      <div class="op__top"><span class="op__id">${op.id}</span>
        <span class="op__badge"><span class="dot"></span>${op.status}</span></div>
      <h3 class="op__name">${op.name}</h3>
      <p class="op__obj">${op.obj}</p>
      <div class="op__stack">${op.stack.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
      <span class="op__open">OPEN CASE FILE <span>→</span></span>
    </div>`;
    card.addEventListener("click", () => openModal(op));
    card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(op);
        }
    });
    grid.appendChild(card);
});

const modal = document.getElementById("modal");
let lastFocus = null;

function openModal(op) {
    lastFocus = document.activeElement;
    document.getElementById("modalMeta").textContent = op.id + " · STATUS " + op.status;
    document.getElementById("modalTitle").textContent = op.name;
    const r = op.report;
    document.getElementById("modalBody").innerHTML = `
    <div class="report-block"><h4>Overview</h4><p>${r.overview}</p></div>
    <div class="report-block"><h4>Problem</h4><p>${r.problem}</p></div>
    <div class="report-block"><h4>Approach</h4><p>${r.approach}</p></div>
    <div class="report-block"><h4>Outcome</h4><p>${r.outcome}</p></div>
    <div class="report-block"><h4>Tech Stack</h4><div class="report-stack">${op.stack.map(t=>`<span class="tag">${t}</span>`).join("")}</div></div>`;
    document.getElementById("modalLinks").innerHTML = op.links.map(l => `<a class="btn btn--ghost" href="${l[1]}">${l[0]} →</a>`).join("");
    modal.setAttribute("data-open", "");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
}

function closeModal() {
    modal.removeAttribute("data-open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
}
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalScrim").addEventListener("click", closeModal);
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.hasAttribute("data-open")) closeModal();
});


(function() {
    const loader = document.getElementById("loader"),
        fill = document.getElementById("loaderFill"),
        pct = document.getElementById("loaderPct"),
        line = document.getElementById("loaderLine"),
        auth = document.getElementById("loaderAuth"),
        skip = document.getElementById("loaderSkip");
    const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const seen = sessionStorage.getItem("dossier_seen");

    function finish() {
        loader.setAttribute("hidden", "");
        document.body.style.overflow = "";
        revealInit();
    }
    if (seen || reduced) {
        finish();
        return;
    }
    document.body.style.overflow = "hidden";
    const phases = ["Initializing secure connection", "Decrypting personnel archive", "Loading personnel file"];
    let p = 0,
        phase = 0;
    const tick = setInterval(() => {
        p += Math.random() * 9 + 4;
        if (p > 100) p = 100;
        fill.style.width = p + "%";
        pct.textContent = String(Math.floor(p)).padStart(3, "0") + "%";
        const idx = Math.min(phases.length - 1, Math.floor(p / 34));
        if (idx !== phase) {
            phase = idx;
            line.firstChild.textContent = phases[phase] + " ";
        }
        if (p >= 100) {
            clearInterval(tick);
            line.firstChild.textContent = "";
            line.querySelector(".loader__caret").style.display = "none";
            auth.setAttribute("data-show", "");
            sessionStorage.setItem("dossier_seen", "1");
            setTimeout(finish, 650);
        }
    }, 95);
    skip.addEventListener("click", () => {
        clearInterval(tick);
        sessionStorage.setItem("dossier_seen", "1");
        finish();
    });
})();


function revealInit() {
    const io = new IntersectionObserver((es) => {
        es.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
            }
        });
    }, {
        threshold: .12,
        rootMargin: "0px 0px -8% 0px"
    });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}


const nav = document.getElementById("nav");
let ticking = false;
addEventListener("scroll", () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            nav.toggleAttribute("data-scrolled", scrollY > 40);
            ticking = false;
        });
        ticking = true;
    }
});
const spy = new IntersectionObserver((es) => {
    es.forEach(e => {
        if (e.isIntersecting) {
            const id = e.target.id;
            document.querySelectorAll("#tabs .nav__tab").forEach(t =>
                t.setAttribute("aria-current", t.getAttribute("href") === "#" + id));
        }
    });
}, {
    rootMargin: "-45% 0px -50% 0px"
});
["profile", "capabilities", "operations", "log", "education", "recruitment"].forEach(id => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
});
const overlay = document.getElementById("overlay"),
    navToggle = document.getElementById("navToggle");

function setMenu(open) {
    overlay.classList.toggle("open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "✕" : "☰";
    document.body.style.overflow = open ? "hidden" : "";
}
navToggle.addEventListener("click", () => setMenu(!overlay.classList.contains("open")));
overlay.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => {
    if (e.key === "Escape" && overlay.classList.contains("open")) setMenu(false);
});


if (matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    const cursor = document.getElementById("cursor");
    const gridEl = document.querySelector(".atmos__grid");
    const root = document.documentElement;
    let tx = innerWidth / 2,
        ty = innerHeight / 2;
    let cx = tx,
        cy = ty;
    let ax = tx,
        ay = ty;
    let woke = false;

    addEventListener("mousemove", e => {
        tx = e.clientX;
        ty = e.clientY;
    }, {
        passive: true
    });
    document.addEventListener("mouseleave", () => {
        woke = false;
    });

    (function frame() {
        cx += (tx - cx) * .18;
        cy += (ty - cy) * .18;
        cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
        ax += (tx - ax) * .06;
        ay += (ty - ay) * .06;
        root.style.setProperty("--mx", ax + "px");
        root.style.setProperty("--my", ay + "px");
        const nx = ax / innerWidth - 0.5,
            ny = ay / innerHeight - 0.5;
        gridEl.style.transform = `translate3d(${(nx*30).toFixed(2)}px,${(ny*30).toFixed(2)}px,0)`;
        requestAnimationFrame(frame);
    })();

    document.querySelectorAll("a,button,.op,.cap,.record").forEach(el => {
        el.addEventListener("mouseenter", () => cursor.classList.add("hot"));
        el.addEventListener("mouseleave", () => cursor.classList.remove("hot"));
    });
    document.querySelectorAll(".magnetic").forEach(btn => {
        btn.addEventListener("mousemove", e => {
            const r = btn.getBoundingClientRect();
            btn.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.16}px,${(e.clientY-r.top-r.height/2)*.24}px)`;
        });
        btn.addEventListener("mouseleave", () => btn.style.transform = "");
    });
}



let buf = "";
addEventListener("keydown", e => {
    if (/^[a-z]$/i.test(e.key)) {
        buf = (buf + e.key.toLowerCase()).slice(-6);
        if (buf.endsWith("agent")) {
            document.getElementById("statCommits").textContent = (420 + Math.floor(Math.random() * 180));
            document.getElementById("statUptime").textContent = Math.floor(performance.now() / 1000) + "s";
            document.getElementById("agentPanel").setAttribute("data-open", "");
        }
    }
});
document.getElementById("agentClose").addEventListener("click", () => document.getElementById("agentPanel").removeAttribute("data-open"));


const KON = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let ki = 0,
    confidential = false;
addEventListener("keydown", e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    ki = (k === KON[ki]) ? ki + 1 : (k === KON[0] ? 1 : 0);
    if (ki === KON.length) {
        ki = 0;
        confidential = !confidential;
        const clr = confidential ? "CONFIDENTIAL" : "PUBLIC";
        document.querySelector("#clearance b").textContent = clr;
        document.getElementById("clearance").classList.toggle("confidential", confidential);
        document.getElementById("heroClear").textContent = confidential ? "Confidential" : "Public";
    }
});


document.getElementById("logo").addEventListener("dblclick", () => {
    document.getElementById("diagEngine").textContent = navigator.userAgent.includes("Chrome") ? "Blink" : navigator.userAgent.includes("Firefox") ? "Gecko" : "WebKit";
    document.getElementById("diagView").textContent = innerWidth + "×" + innerHeight;
    document.getElementById("diagRM").textContent = matchMedia("(prefers-reduced-motion:reduce)").matches ? "ON" : "OFF";
    document.getElementById("diagPanel").setAttribute("data-open", "");
});
document.getElementById("diagClose").addEventListener("click", () => document.getElementById("diagPanel").removeAttribute("data-open"));


["resumeBtn", "resumeBtn2"].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.addEventListener("click", e => {
        e.preventDefault();
        alert("Attach your resume PDF here — replace the # link in the markup.");
    });
});