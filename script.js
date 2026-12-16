// Update your real profile and CV URLs here — they sync across all pages.
const SOCIAL_LINKS = {
  ig: "https://www.instagram.com/aryanrathinsta/",
  x: "https://x.com/AryanRathAR",
  substack: "https://deary.substack.com/",
  linkedin: "https://www.linkedin.com/in/aryanrath/",
  cv: "#" // e.g. "assets/Aryan_Rath_CV.pdf"
};

// First 5 images fixed, followed by pixie13-17 & remaining images (shuffled on load)
const FIRST_FIVE_IMAGES = [
  "assets/images/pixie1.jpg",
  "assets/images/pixie3.jpeg",
  "assets/images/pixie4.jpeg",
  "assets/images/pixie5.jpeg"
];

const REST_IMAGES = [
  "assets/images/pixie16.jpg",
  "assets/images/pixie6.jpeg",
  "assets/images/pixie14.jpg",
  "assets/images/pixie9.png",
  "assets/images/pixie17.JPG",
  "assets/images/pixie7.jpg",
  "assets/images/pixie13.jpg",
  "assets/images/pixie11.png",
  "assets/images/pixie15.jpeg",
  "assets/images/pixie8.jpeg",
  "assets/images/pixie10.png",
  "assets/images/pixie12.png",
  "assets/images/pixie18.png",
  "assets/images/pixie19.png",
  "assets/images/pixie20.png",
  "assets/images/pixie21.jpg"
];

for (let i = REST_IMAGES.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [REST_IMAGES[i], REST_IMAGES[j]] = [REST_IMAGES[j], REST_IMAGES[i]];
}

const GALLERY_IMAGES = [...FIRST_FIVE_IMAGES, ...REST_IMAGES];

const FAV_QUOTES = [
  {
    text: "When in doubt, follow your curiosity. It never lies, and it knows more than you do about what's worth paying attention to.",
    author: "Paul Graham"
  },
  {
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde"
  },
  {
    text: "Excellence is never an accident. It is always the result of high intention, sincere effort, and intelligent execution; it represents the wise choice of many alternatives - choice, not chance, determines your destiny.",
    author: "Aristotle"
  },
  {
    text: "Repetition is the mother of learning, the father of action, which makes it the architect of accomplishment.",
    author: "Zig Ziglar"
  },
  {
    text: "Do something everyday that you don't want to do; this is the golden rule for acquiring the habit of doing your duty without pain.",
    author: "Mark Twain"
  },
  {
    text: "Absence is to Love what the Wind is to Fire. It extinguishes the Small and inflames the Great.",
    author: ""
  },
  {
    text: "There is no greater reward than working from your heart and making a difference in the world.",
    author: "Carlos Santana"
  },
  {
    text: "He who has a dislike for argument is secretly a lover of myth.",
    author: "Plato"
  },
  {
    text: "You can't choose your history, but you can choose the story you tell about it.",
    author: ""
  },
  {
    text: "Hope is like a road in the country; there was never a road, but when many people walk on it, the road comes into existence.",
    author: "Lu Xun"
  },
  {
    text: "The smarter the person, the better the excuse.",
    author: ""
  },
  {
    text: "Greatness was not achieved through consensus.",
    author: ""
  },
  {
    text: "When you understand that every opinion is a vision loaded with personal history, you will begin to understand that all judgement is a confession.",
    author: "Nikola Tesla"
  },
  {
    text: "People don't have ideas. Ideas have people.",
    author: "Carl Jung"
  },
  {
    text: "Blaming the right culprit won't change the consequences you are dealing.",
    author: ""
  },
  {
    text: "To suffer before it is necessary is to suffer more than necessary.",
    author: "Seneca"
  },
  {
    text: "When you concentrate on what you have, you'll always end up having more.",
    author: ""
  },
  {
    text: "You can see a lot just by observing.",
    author: "Yogi Berra"
  },
  {
    text: "Greed doesn't run the world, envy does.",
    author: ""
  },
  {
    text: "It ain't what you don't know that gets you into trouble. It's what you know for sure that just ain't so.",
    author: "Mark Twain"
  },
  {
    text: "If you are not overdoing it, you are underdoing it.",
    author: "Alexander Wang"
  },
  {
    text: "It is inevitable that bad things will happen to you. When they do get up, keep going, and remember: Self pity has no utility.",
    author: ""
  },
  {
    text: "The true test of a man's character is what he does when no one is watching.",
    author: "John Wooden"
  },
  {
    text: "We don't believe something by merely saying we believe it, or even when we believe that we believe it. We believe something when we act as if it were true.",
    author: "Dallas Willard"
  },
  {
    text: "Art is limitation; the essence of every picture is the frame.",
    author: ""
  },
  {
    text: "The one who learns and learns and doesn't practice is like the one who plows and plows and never plants.",
    author: "Plato"
  },
  {
    text: "If you only wished to be happy, this could be easily accomplished; but we wish to be happier than other people, and this is always difficult, for we believe others to be happier than they are.",
    author: "Montesquieu"
  },
  {
    text: "People have beautiful things to say about you, but you must die first.",
    author: "Fyodor Dostoevsky"
  },
  {
    text: "There are no solutions. There are only trade-offs.",
    author: "Thomas Sowell"
  },
  {
    text: "Environment matters a lot; move to where you flourish maximally. Put yourself in environments where you have to perform to your utmost; if you can get by being average, you probably will. (Greek saying: 'A captain only shows during a storm.')",
    author: ""
  }
];

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-social]").forEach((el) => {
    const key = el.dataset.social;
    if (SOCIAL_LINKS[key]) {
      el.setAttribute("href", SOCIAL_LINKS[key]);
    }
  });

  if (document.body.dataset.page === "home") {
    initHeaderReveal();
    initQuoteGenerator();
    initPhotoDeck();
  }
});

function initHeaderReveal() {
  const header = document.getElementById("site-header");
  if (!header) return;

  function onScroll() {
    const threshold = window.innerHeight * 0.5;
    header.classList.toggle("header-hidden", window.scrollY < threshold);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initQuoteGenerator() {
  const textEl = document.getElementById("quote-box-text");
  const authorEl = document.getElementById("quote-box-author");
  const nextBtn = document.getElementById("quote-next-btn");
  if (!textEl || !authorEl || !nextBtn) return;

  let currentIdx = 0;

  nextBtn.addEventListener("click", () => {
    let nextIdx = Math.floor(Math.random() * FAV_QUOTES.length);
    if (nextIdx === currentIdx) {
      nextIdx = (currentIdx + 1) % FAV_QUOTES.length;
    }
    currentIdx = nextIdx;
    const quote = FAV_QUOTES[currentIdx];
    textEl.textContent = `"${quote.text}"`;
    authorEl.textContent = quote.author ? `— ${quote.author}` : "";
    authorEl.style.display = quote.author ? "block" : "none";
  });
}

function initPhotoDeck() {
  const stack = document.getElementById("deck-stack");
  const countEl = document.getElementById("deck-count");
  const prevBtn = document.getElementById("deck-prev");
  const nextBtn = document.getElementById("deck-next");
  if (!stack) return;

  let currentIndex = 0;
  let startX = 0;
  let dragging = false;

  const cards = GALLERY_IMAGES.map((src, i) => {
    const card = document.createElement("div");
    card.className = "deck-card";
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Snapshot ${i + 1}`;
    img.draggable = false;
    card.appendChild(img);
    stack.appendChild(card);
    return card;
  });

  // Prevent context menu on images so they can't be opened separately
  stack.addEventListener("contextmenu", (e) => e.preventDefault());

  function layoutDeck(dragOffset = 0) {
    const total = cards.length;
    cards.forEach((card, i) => {
      const rel = (i - currentIndex + total) % total;
      if (rel === 0) {
        const rot = dragOffset * 0.04;
        card.style.zIndex = String(total);
        card.style.opacity = "1";
        card.style.filter = "blur(0px)";
        card.style.transform = `translateX(${dragOffset}px) rotate(${rot}deg) scale(1)`;
      } else if (rel === 1) {
        card.style.zIndex = String(total - 1);
        card.style.opacity = "0.45";
        card.style.filter = "blur(5px)";
        card.style.transform = "translate(8px, 6px) rotate(2.5deg) scale(0.96)";
      } else if (rel === 2) {
        card.style.zIndex = String(total - 2);
        card.style.opacity = "0.25";
        card.style.filter = "blur(9px)";
        card.style.transform = "translate(-8px, 12px) rotate(-2.5deg) scale(0.92)";
      } else {
        card.style.zIndex = "0";
        card.style.opacity = "0";
        card.style.filter = "blur(10px)";
        card.style.transform = "translate(0, 14px) scale(0.88)";
      }
    });
    if (countEl) {
      countEl.textContent = `${currentIndex + 1} / ${total}`;
    }
  }

  function step(delta) {
    currentIndex = (currentIndex + delta + cards.length) % cards.length;
    layoutDeck(0);
  }

  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));

  // Pointer drag (desktop) + touch swipe (mobile)
  stack.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    stack.setPointerCapture(e.pointerId);
  });

  stack.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    layoutDeck(e.clientX - startX);
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 45) {
      step(diff < 0 ? 1 : -1);
    } else {
      layoutDeck(0);
    }
  }

  stack.addEventListener("pointerup", endDrag);
  stack.addEventListener("pointercancel", () => {
    dragging = false;
    layoutDeck(0);
  });

  layoutDeck(0);
}
