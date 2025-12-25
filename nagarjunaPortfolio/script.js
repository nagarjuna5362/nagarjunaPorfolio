// ============ THEME TOGGLE ============
const themeBtn = document.getElementById("themeBtn");
const body = document.body;
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light";
body.classList.toggle("dark-mode", currentTheme === "dark");
updateThemeIcon(currentTheme === "dark");

themeBtn.addEventListener("click", () => {
  const isDarkMode = body.classList.toggle("dark-mode");
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  updateThemeIcon(isDarkMode);
});

function updateThemeIcon(isDark) {
  const icon = themeBtn.querySelector("i");
  if (isDark) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    html.style.colorScheme = "dark";
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    html.style.colorScheme = "light";
  }
}

// ============ SMOOTH SCROLL BEHAVIOR ============
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ============ ACTIVE NAV LINK ============
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// ============ INTERSECTION OBSERVER FOR ANIMATIONS ============
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `slideInUp 0.6s ease-out forwards`;
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe skill categories and project cards
document
  .querySelectorAll(
    ".skill-category, .project-card, .achievement-item, .stat, .timeline-content, .contact-method"
  )
  .forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });

// ============ FLOATING ELEMENTS ============
const createFloatingElement = () => {
  const float = document.createElement("div");
  float.className = "floating-element";
  float.style.position = "fixed";
  float.style.width = "100px";
  float.style.height = "100px";
  float.style.background = `linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))`;
  float.style.borderRadius = "50%";
  float.style.pointerEvents = "none";
  float.style.zIndex = "-1";
  float.style.blur = "40px";

  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * window.innerHeight;

  float.style.left = startX + "px";
  float.style.top = startY + "px";

  document.body.appendChild(float);

  const animation = float.animate(
    [
      {
        transform: "translate(0, 0) scale(1)",
        opacity: 0.5,
      },
      {
        transform: `translate(${(Math.random() - 0.5) * 200}px, ${
          (Math.random() - 0.5) * 200
        }px) scale(${Math.random() * 0.5 + 0.5})`,
        opacity: 0.2,
      },
    ],
    {
      duration: 8000 + Math.random() * 4000,
      easing: "ease-in-out",
      iterations: Infinity,
    }
  );

  return float;
};

// Create floating elements on scroll
let lastCreateTime = 0;
window.addEventListener("scroll", () => {
  const now = Date.now();
  if (now - lastCreateTime > 3000) {
    createFloatingElement();
    lastCreateTime = now;
  }
});

// Create initial floating elements
for (let i = 0; i < 3; i++) {
  createFloatingElement();
}

// ============ PARALLAX EFFECT ============
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  const parallaxAmount = window.pageYOffset * 0.5;
  hero.style.backgroundPosition = `0 ${parallaxAmount}px`;
});

// ============ MOUSE FOLLOW EFFECT ============
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX / window.innerWidth;
  mouseY = e.clientY / window.innerHeight;

  // Update the floating cube rotation on mouse move
  const cube = document.querySelector(".floating-cube");
  if (cube) {
    cube.style.transform = `rotateX(${mouseY * 10}deg) rotateY(${
      mouseX * 10
    }deg)`;
  }
});

// Reset cube rotation on mouse leave
document.addEventListener("mouseleave", () => {
  const cube = document.querySelector(".floating-cube");
  if (cube) {
    cube.style.transform = "rotateX(0) rotateY(0)";
  }
});

// ============ TYPING ANIMATION FOR HERO TEXT ============
const typeWriterEffect = () => {
  const titleWords = document.querySelectorAll(".title-word");
  let currentWordIndex = 0;

  const typeWord = () => {
    if (currentWordIndex < titleWords.length) {
      titleWords[currentWordIndex].style.opacity = "1";
      titleWords[currentWordIndex].style.animation = `slideUp 0.8s ease-out`;
      currentWordIndex++;
      setTimeout(typeWord, 200);
    }
  };

  typeWord();
};

// Initialize typing effect when page loads
window.addEventListener("load", typeWriterEffect);

// ============ SKILL TAG ANIMATION ============
document.querySelectorAll(".skill-tag").forEach((tag) => {
  tag.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.1) translateY(-3px)";
  });

  tag.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1) translateY(0)";
  });
});

// ============ PROJECT CARD TILT EFFECT ============
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
  });
});

// ============ SCROLL PROGRESS INDICATOR ============
const createScrollProgress = () => {
  const progressBar = document.createElement("div");
  progressBar.style.position = "fixed";
  progressBar.style.top = "0";
  progressBar.style.left = "0";
  progressBar.style.height = "4px";
  progressBar.style.background = "linear-gradient(90deg, #6366f1, #ec4899)";
  progressBar.style.zIndex = "2000";
  progressBar.style.width = "0%";
  progressBar.style.boxShadow = "0 0 10px rgba(99, 102, 241, 0.5)";
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const windowHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + "%";
  });
};

createScrollProgress();

// ============ CONTACT FORM INTERACTION ============
const contactLinks = document.querySelectorAll(".contact-method a");

contactLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    if (!this.href.includes("mailto:") && !this.href.includes("http")) {
      e.preventDefault();
      this.style.animation = "pulse 0.5s ease-out";
      setTimeout(() => {
        this.style.animation = "";
      }, 500);
    }
  });
});

// ============ ADD PULSE ANIMATION ============
const style = document.createElement("style");
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.7);
        }
        70% {
            box-shadow: 0 0 0 15px rgba(99, 102, 241, 0);
        }
        100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(99, 102, 241, 0);
        }
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ============ LOAD ANIMATIONS ============
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// ============ PERFORMANCE OPTIMIZATION ============
let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      ticking = false;
    });
    ticking = true;
  }
});

// ============ PREFETCH EXTERNAL RESOURCES ============
const prefetchResources = () => {
  const links = [
    { rel: "preconnect", href: "https://cdnjs.cloudflare.com" },
    { rel: "dns-prefetch", href: "https://github.com" },
    { rel: "dns-prefetch", href: "https://www.linkedin.com" },
  ];

  links.forEach((link) => {
    const linkElement = document.createElement("link");
    linkElement.rel = link.rel;
    linkElement.href = link.href;
    document.head.appendChild(linkElement);
  });
};

prefetchResources();

// ============ CUSTOM CURSOR EFFECT ============
const createCustomCursor = () => {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.style.width = "30px";
  cursor.style.height = "30px";
  cursor.style.border = "2px solid rgba(99, 102, 241, 0.5)";
  cursor.style.borderRadius = "50%";
  cursor.style.position = "fixed";
  cursor.style.pointerEvents = "none";
  cursor.style.display = "none";
  cursor.style.zIndex = "9999";
  cursor.style.transition = "width 0.3s, height 0.3s, border-color 0.3s";

  document.body.appendChild(cursor);

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX - 15 + "px";
    cursor.style.top = e.clientY - 15 + "px";
    cursor.style.display = "block";
  });

  document.addEventListener("mouseenter", () => {
    cursor.style.display = "block";
  });

  document.addEventListener("mouseleave", () => {
    cursor.style.display = "none";
  });

  // Hover effect on interactive elements
  const interactiveElements = document.querySelectorAll(
    "a, button, .skill-tag, .project-link, .btn"
  );
  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.style.width = "50px";
      cursor.style.height = "50px";
      cursor.style.borderColor = "rgba(236, 72, 153, 0.8)";
    });

    el.addEventListener("mouseleave", () => {
      cursor.style.width = "30px";
      cursor.style.height = "30px";
      cursor.style.borderColor = "rgba(99, 102, 241, 0.5)";
    });
  });
};

// Only enable custom cursor on non-touch devices
if (!window.matchMedia("(pointer: coarse)").matches) {
  createCustomCursor();
  document.body.style.cursor = "none";
}

// ============ STAGGER ANIMATION FOR MULTIPLE ELEMENTS ============
const staggerAnimation = (elements, delay = 100) => {
  elements.forEach((el, index) => {
    el.style.animation = `slideInUp 0.6s ease-out ${index * delay}ms forwards`;
    el.style.opacity = "0";
  });
};

// Apply stagger animation to skill categories
const skillCategories = document.querySelectorAll(".skill-category");
staggerAnimation(skillCategories, 80);

// Apply stagger animation to project cards
const projectCardsStagger = document.querySelectorAll(".project-card");
staggerAnimation(projectCardsStagger, 100);

// ============ NAVBAR SCROLL EFFECT ============
const navbar = document.querySelector(".navbar");
let lastScrollY = 0;

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  if (scrollY > lastScrollY && scrollY > 100) {
    // Scrolling down
    navbar.style.transform = "translateY(-100%)";
    navbar.style.transition = "transform 0.3s ease";
  } else {
    // Scrolling up
    navbar.style.transform = "translateY(0)";
    navbar.style.transition = "transform 0.3s ease";
  }

  // Add shadow on scroll
  if (scrollY > 0) {
    navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.05)";
  }

  lastScrollY = scrollY;
});

// ============ SMOOTH PAGE LOAD ============
document.addEventListener("DOMContentLoaded", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease-in";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// ============ INTERSECTION OBSERVER FOR COUNTING ANIMATION ============
const stats = document.querySelectorAll(".stat h4");
const countUp = (element, target, duration = 2000) => {
  let current = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current * 10) / 10;
    }
  }, 16);
};

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const text = target.textContent;
        // Check if it contains a number
        if (/\d/.test(text)) {
          const num = parseFloat(text);
          countUp(target, num);
          statObserver.unobserve(target);
        }
      }
    });
  },
  { threshold: 0.5 }
);

stats.forEach((stat) => statObserver.observe(stat));

// ============ ACCESSIBILITY IMPROVEMENTS ============
// Ensure keyboard navigation works
document.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("focus", function () {
    this.style.outline = "2px solid var(--primary-color)";
    this.style.outlineOffset = "2px";
  });

  el.addEventListener("blur", function () {
    this.style.outline = "none";
  });
});

// ============ CONSOLE WELCOME MESSAGE ============
console.log(
  "%c Welcome to Arjun's Portfolio! ",
  "background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-size: 16px; font-weight: bold; padding: 10px 20px; border-radius: 5px;"
);
console.log(
  "%c Parvatha Nagarjuna Reddy ",
  "font-size: 14px; font-weight: bold; color: #6366f1;"
);
console.log(
  "%c Full Stack Developer | Blockchain Enthusiast | Problem Solver ",
  "font-size: 12px; color: #666; margin-bottom: 10px;"
);
console.log(
  "%c GitHub: https://github.com/nagarjuna5362 ",
  "font-size: 11px; color: #666;"
);
console.log(
  "%c LinkedIn: https://www.linkedin.com/in/nagarjuna-reddy-226b402b1/ ",
  "font-size: 11px; color: #666;"
);
