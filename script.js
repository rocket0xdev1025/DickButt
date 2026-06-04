// ====== Reveal-on-scroll ======
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);
document.querySelectorAll(".pop").forEach((el) => io.observe(el));

// ====== Parallax clouds ======
const clouds = document.querySelectorAll(".cloud");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  clouds.forEach((c, i) => {
    const speed = (i + 1) * 0.04;
    c.style.marginTop = `${-y * speed}px`;
  });
});

// ====== Copy contract address (any .js-copy button) ======
function wireCopyButton(btn, sourceEl) {
  if (!btn || !sourceEl) return;
  btn.addEventListener("click", async () => {
    const text = sourceEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const r = document.createRange();
      r.selectNode(sourceEl);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(r);
    }
    btn.classList.add("copied");
    const txt = btn.querySelector(".copy-text");
    const ico = btn.querySelector(".copy-icon");
    if (txt) txt.textContent = "Copied!";
    if (ico) ico.textContent = "✓";
    setTimeout(() => {
      btn.classList.remove("copied");
      if (txt) txt.textContent = "Copy";
      if (ico) ico.textContent = "📋";
    }, 1800);
  });
}

// Tokenomics CA box (existing)
wireCopyButton(
  document.getElementById("copyBtn"),
  document.getElementById("contractAddr")
);

// Any js-copy button with data-target referencing the source
document.querySelectorAll(".js-copy").forEach((btn) => {
  const sel = btn.getAttribute("data-target");
  const src = sel ? document.querySelector(sel) : null;
  wireCopyButton(btn, src);
});

// ====== Tilt cards ======
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translate(-4px,-4px) rotate(${
      px * -3
    }deg) scale(1.02)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// ====== Confetti burst on Buy click ======
const buyBtns = document.querySelectorAll(".btn-primary");
buyBtns.forEach((b) => {
  b.addEventListener("click", (e) => {
    if (b.id === "copyBtn") return;
    burst(e.clientX, e.clientY);
  });
});

function burst(x, y) {
  const colors = [
    "#ff7a3b",
    "#ffd166",
    "#ff6fa3",
    "#c64bbf",
    "#6b3fa0",
    "#fefcf6",
  ];
  const emojis = ["🌅", "✨", "⭐", "🌟", "💫", "☁️"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("div");
    const useEmoji = Math.random() < 0.4;
    if (useEmoji) {
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.fontSize = `${14 + Math.random() * 14}px`;
    } else {
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.width = `${8 + Math.random() * 8}px`;
      p.style.height = p.style.width;
      p.style.border = "2px solid #1a1a1a";
      p.style.borderRadius = Math.random() < 0.5 ? "50%" : "4px";
    }
    p.style.position = "fixed";
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.pointerEvents = "none";
    p.style.zIndex = "9999";
    p.style.transition =
      "transform 1s cubic-bezier(.2,.6,.4,1), opacity 1s ease";
    document.body.appendChild(p);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 160;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 60;
      p.style.transform = `translate(${tx}px, ${ty}px) rotate(${
        Math.random() * 720 - 360
      }deg)`;
      p.style.opacity = "0";
    });
    setTimeout(() => p.remove(), 1100);
  }
}

// ====== Animated counter ======
const countEls = document.querySelectorAll("[data-count]");
const counterIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      let v = 0;
      const step = target / 60;
      const tick = () => {
        v += step;
        if (v >= target) {
          el.textContent = "1B";
          return;
        }
        el.textContent = formatShort(Math.floor(v));
        requestAnimationFrame(tick);
      };
      tick();
      counterIO.unobserve(el);
    });
  },
  {
    threshold: 0.5,
  }
);
countEls.forEach((el) => counterIO.observe(el));

function formatShort(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(0) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
  return String(n);
}
