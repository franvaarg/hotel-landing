// ===== The Pacific Luxury Hotel JS =====

// year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.style.display === "block";

    mobileMenu.style.display = isOpen ? "none" : "block";
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.setAttribute("aria-hidden", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.style.display = "none";
      menuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });
}

// slider
const slides = Array.from(document.querySelectorAll(".slide"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let current = 0;

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("is-active"));
  if (slides[index]) {
    slides[index].classList.add("is-active");
  }
}

function nextSlide() {
  if (!slides.length) return;
  current = (current + 1) % slides.length;
  showSlide(current);
}

function prevSlide() {
  if (!slides.length) return;
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

if (slides.length) {
  showSlide(0);
}

if (nextBtn) {
  nextBtn.addEventListener("click", nextSlide);
}

if (prevBtn) {
  prevBtn.addEventListener("click", prevSlide);
}

let autoSlide = null;

function startAutoSlide() {
  if (!slides.length) return;
  stopAutoSlide();
  autoSlide = setInterval(nextSlide, 4500);
}

function stopAutoSlide() {
  if (autoSlide) {
    clearInterval(autoSlide);
    autoSlide = null;
  }
}

const slider = document.querySelector(".slider");
if (slider) {
  startAutoSlide();

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);
}

// animated stats
const statEls = document.querySelectorAll("[data-count]");

function animateStat(el) {
  const target = Number(el.dataset.count);
  const isDecimal = String(target).includes(".");
  let value = 0;
  const steps = 70;
  const step = target / steps;
  let tick = 0;

  const timer = setInterval(() => {
    tick += 1;
    value += step;

    if (tick >= steps) {
      value = target;
      clearInterval(timer);
    }

    el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
  }, 16);
}

if (statEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStat(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  statEls.forEach((el) => observer.observe(el));
}

// form validation
const form = document.getElementById("bookingForm");

function setError(name, msg) {
  const errorBox = document.querySelector(`[data-error-for="${name}"]`);
  if (errorBox) {
    errorBox.textContent = msg || "";
  }
}

function clearErrors() {
  ["name", "email", "checkin", "checkout", "guests", "room"].forEach((field) =>
    setError(field, "")
  );
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const checkin = String(data.get("checkin") || "");
    const checkout = String(data.get("checkout") || "");
    const guests = String(data.get("guests") || "");
    const room = String(data.get("room") || "");
    const message = String(data.get("message") || "").trim();

    let isValid = true;

    if (!name) {
      setError("name", "Please enter your name.");
      isValid = false;
    }

    if (!email || !isEmail(email)) {
      setError("email", "Please enter a valid email.");
      isValid = false;
    }

    if (!checkin) {
      setError("checkin", "Please choose a check-in date.");
      isValid = false;
    }

    if (!checkout) {
      setError("checkout", "Please choose a check-out date.");
      isValid = false;
    }

    if (checkin && checkout && checkout <= checkin) {
      setError("checkout", "Check-out must be after check-in.");
      isValid = false;
    }

    if (!guests) {
      setError("guests", "Please select the number of guests.");
      isValid = false;
    }

    if (!room) {
      setError("room", "Please select a room type.");
      isValid = false;
    }

    if (!isValid) return;

    const text =
      `Hi, I'd like to book a stay at The Pacific Luxury Hotel in Madrid.%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Email: ${encodeURIComponent(email)}%0A` +
      `Check-in: ${encodeURIComponent(checkin)}%0A` +
      `Check-out: ${encodeURIComponent(checkout)}%0A` +
      `Guests: ${encodeURIComponent(guests)}%0A` +
      `Room: ${encodeURIComponent(room)}%0A` +
      (message ? `Message: ${encodeURIComponent(message)}%0A` : "");

    window.open(
      `https://wa.me/34910123456?text=${text}`,
      "_blank",
      "noopener"
    );

    form.reset();
  });
}