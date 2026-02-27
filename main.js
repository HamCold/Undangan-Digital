/* ============================================================
   WEDDING INVITATION — Main JavaScript
   ============================================================ */

// ─── CONFIG ─────────────────────────────────────────────────
const CONFIG = {
  weddingDate: "2025-06-14T08:00:00", // ← Ubah tanggal di sini
  coupleName: "Rizki & Amara",
  whatsappMsg:
    "Halo! Aku baru saja melihat undangan pernikahan Rizki & Amara 🎉 Cek juga yuk: ",
  galleryItems: [
    {
      caption: "First Date · 2021",
      bg: "linear-gradient(135deg,#d4b896 0%,#c4956a 50%,#a07850 100%)",
    },
    {
      caption: "Di Tepi Pantai · 2021",
      bg: "linear-gradient(135deg,#c9a8b2 0%,#b8819a 50%,#9a6080 100%)",
    },
    {
      caption: "Road Trip · 2022",
      bg: "linear-gradient(135deg,#a8c4b8 0%,#7aab96 50%,#5a9078 100%)",
    },
    {
      caption: "Lamaran · 2023",
      bg: "linear-gradient(135deg,#c4b8d4 0%,#9a84c4 50%,#7a64a8 100%)",
    },
    {
      caption: "Pre-Wedding Yogya",
      bg: "linear-gradient(135deg,#d4c896 0%,#c4a86a 50%,#a08050 100%)",
    },
    {
      caption: "Pre-Wedding Bali",
      bg: "linear-gradient(135deg,#b8c8d4 0%,#7aaac4 50%,#5a8aa8 100%)",
    },
  ],
};

// ─── COVER OPEN ─────────────────────────────────────────────
const openBtn = document.getElementById("openInvitation");
const mainContent = document.getElementById("mainContent");
const cover = document.getElementById("cover");

openBtn.addEventListener("click", () => {
  // Reveal main content
  mainContent.classList.remove("hidden");
  cover.style.opacity = "1";
  cover.style.transition = "opacity 0.8s ease";

  setTimeout(() => {
    cover.style.opacity = "0";
    cover.style.pointerEvents = "none";
    setTimeout(() => (cover.style.display = "none"), 800);
  }, 100);

  // Try to play music on user interaction
  tryPlayMusic();

  // Scroll to top of main content
  setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 850);
});

// ─── MUSIC ──────────────────────────────────────────────────
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let musicPlaying = false;

function setMusicState(playing) {
  musicPlaying = playing;
  // Update icon & label
  const icon = musicBtn.querySelector(".music-icon");
  const label = musicBtn.querySelector(".music-label");
  if (playing) {
    icon.textContent = "♪";
    label.textContent = "Musik ON";
    musicBtn.classList.add("playing");
    musicBtn.title = "Matikan musik";
  } else {
    icon.textContent = "♪";
    label.textContent = "Musik OFF";
    musicBtn.classList.remove("playing");
    musicBtn.title = "Nyalakan musik";
  }
}

function tryPlayMusic() {
  bgMusic.volume = 0.35;
  bgMusic
    .play()
    .then(() => setMusicState(true))
    .catch(() => setMusicState(false)); // autoplay blocked → OFF
}

musicBtn.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    setMusicState(false);
  } else {
    bgMusic.play().then(() => setMusicState(true));
  }
});

// Init label on page load
setMusicState(false);

// ─── GUEST NAME FROM URL PARAM ───────────────────────────────
(function () {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to");
  if (guest) {
    document.getElementById("guestName").textContent =
      decodeURIComponent(guest);
  }
})();

// ─── COUNTDOWN ──────────────────────────────────────────────
function updateCountdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p style="font-family:var(--font-serif);font-size:1.8rem;color:var(--gold)">Hari yang Bahagia telah tiba! 🎉</p>';
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  document.getElementById("days").textContent = String(d).padStart(2, "0");
  document.getElementById("hours").textContent = String(h).padStart(2, "0");
  document.getElementById("minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ─── SCROLL ANIMATION (Intersection Observer) ────────────────
const fadeEls = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delays based on siblings
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
);

fadeEls.forEach((el) => observer.observe(el));

// ─── NAV SCROLL HIGHLIGHT ────────────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove("active"));
        const active = document.querySelector(
          `.nav__link[href="#${entry.target.id}"]`,
        );
        if (active) active.classList.add("active");
      }
    });
  },
  { threshold: 0.4 },
);

sections.forEach((s) => navObserver.observe(s));

// ─── GALLERY LIGHTBOX ────────────────────────────────────────
let currentLightbox = 0;

window.openLightbox = function (index) {
  currentLightbox = index;
  renderLightbox();
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
};

window.closeLightbox = function () {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
};

window.changeLightbox = function (dir) {
  currentLightbox =
    (currentLightbox + dir + CONFIG.galleryItems.length) %
    CONFIG.galleryItems.length;
  renderLightbox();
};

function renderLightbox() {
  const item = CONFIG.galleryItems[currentLightbox];
  document.getElementById("lightboxImg").style.background = item.bg;
  document.getElementById("lightboxCaption").textContent = item.caption;
}

// Keyboard nav for lightbox
document.addEventListener("keydown", (e) => {
  if (!document.getElementById("lightbox").classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") changeLightbox(-1);
  if (e.key === "ArrowRight") changeLightbox(1);
});

// ─── RSVP FORM ───────────────────────────────────────────────
const rsvpForm = document.getElementById("rsvpForm");
const guestCountGroup = document.getElementById("guestCountGroup");

// Show/hide guest count based on attendance
document.getElementById("rsvp_attend").addEventListener("change", function () {
  guestCountGroup.style.display = this.value === "hadir" ? "block" : "none";
});
guestCountGroup.style.display = "none";

rsvpForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Validation
  let valid = true;

  const fields = [
    { id: "rsvp_name", errId: "err_name", msg: "Nama tidak boleh kosong." },
    {
      id: "rsvp_phone",
      errId: "err_phone",
      msg: "Nomor WhatsApp tidak valid.",
      pattern: /^08[0-9]{8,13}$/,
    },
    {
      id: "rsvp_attend",
      errId: "err_attend",
      msg: "Mohon pilih konfirmasi kehadiran.",
    },
  ];

  fields.forEach((f) => {
    const el = document.getElementById(f.id);
    const err = document.getElementById(f.errId);
    el.classList.remove("error");
    err.textContent = "";

    const val = el.value.trim();
    let fieldValid = !!val;
    if (fieldValid && f.pattern && !f.pattern.test(val)) fieldValid = false;

    if (!fieldValid) {
      el.classList.add("error");
      err.textContent = f.msg;
      valid = false;
    }
  });

  if (!valid) return;

  // Collect data
  const data = {
    id: Date.now(),
    name: document.getElementById("rsvp_name").value.trim(),
    phone: document.getElementById("rsvp_phone").value.trim(),
    attend: document.getElementById("rsvp_attend").value,
    guests: document.getElementById("rsvp_guests").value,
    wish: document.getElementById("rsvp_wish").value.trim(),
    time: new Date().toLocaleString("id-ID"),
  };

  // Save to localStorage
  const stored = JSON.parse(localStorage.getItem("rsvp_list") || "[]");
  stored.push(data);
  localStorage.setItem("rsvp_list", JSON.stringify(stored));

  // UI feedback
  document.getElementById("formSuccess").style.display = "block";
  rsvpForm.reset();
  guestCountGroup.style.display = "none";
  if (data.wish) addWishToList(data.name, data.wish);

  // Auto-hide success after 5s
  setTimeout(() => {
    document.getElementById("formSuccess").style.display = "none";
  }, 5000);
});

function addWishToList(name, wish) {
  const list = document.getElementById("wishesList");
  const initial = name.charAt(0).toUpperCase();
  const div = document.createElement("div");
  div.className = "wish__item";
  div.style.animation = "revealUp 0.5s ease forwards";
  div.innerHTML = `
    <div class="wish__avatar">${initial}</div>
    <div class="wish__body">
      <strong>${escapeHtml(name)}</strong>
      <p>${escapeHtml(wish)}</p>
    </div>
  `;
  list.insertBefore(div, list.firstChild);
}

function escapeHtml(str) {
  return str.replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        m
      ],
  );
}

// ─── WHATSAPP SHARE ──────────────────────────────────────────
document.getElementById("waShare").addEventListener("click", () => {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(CONFIG.whatsappMsg) + url;
  window.open(`https://wa.me/?text=${text}`, "_blank");
});

// ─── LOAD SAVED WISHES FROM LOCALSTORAGE ────────────────────
(function loadSavedWishes() {
  const stored = JSON.parse(localStorage.getItem("rsvp_list") || "[]");
  stored
    .slice()
    .reverse()
    .forEach((entry) => {
      if (entry.wish) addWishToList(entry.name, entry.wish);
    });
})();

// ─── NAV ACTIVE STYLE (CSS for active) ──────────────────────
const styleEl = document.createElement("style");
styleEl.textContent = `.nav__link.active { color: var(--charcoal); background: rgba(200,169,126,0.15); }`;
document.head.appendChild(styleEl);
