const CONFIG = {
  whatsappNumber: "5541987751727", // Formato internacional, ex.: 5511999999999
  businessName: "Sampaio Detail",
  defaultMessage:
    "Ola, equipe Sampaio Detail! Vim pelo anuncio no Google e quero uma avaliacao para meu carro. Podem me passar o melhor pacote e o valor?",
};

function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || "",
    gclid: params.get("gclid") || "",
    fbclid: params.get("fbclid") || "",
  };
}

function buildWhatsappUrl(position) {
  const utm = getUtmParams();
  const trackingLines = Object.entries(utm)
    .filter(([, value]) => Boolean(value))
    .map(([key, value]) => `${key}: ${value}`);

  const messageLines = [CONFIG.defaultMessage, `CTA: ${position}`];
  if (trackingLines.length) messageLines.push(...trackingLines);

  const text = encodeURIComponent(messageLines.join("\n"));
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`;
}

function trackLead(position) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "whatsapp_click",
    cta_position: position,
    business_name: CONFIG.businessName,
  });

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", "WhatsAppClick", { cta_position: position });
    window.fbq("track", "Lead");
  }
}

function bindWhatsAppButtons() {
  const buttons = document.querySelectorAll(".js-whatsapp");
  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const position = button.getAttribute("data-cta-position") || "desconhecido";
      trackLead(position);
      window.open(buildWhatsappUrl(position), "_blank", "noopener,noreferrer");
    });
  });
}

function setCurrentYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initHeroSlider() {
  const slides = Array.from(document.querySelectorAll(".hero__bg-slide"));
  const dots = Array.from(document.querySelectorAll(".hero__dot"));
  const hero = document.querySelector(".hero");

  if (!hero || slides.length < 2) return;

  let currentIndex = 0;
  let timerId = null;
  const intervalMs = 4500;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function goToSlide(nextIndex) {
    currentIndex = nextIndex % slides.length;
    slides.forEach((slide, idx) => slide.classList.toggle("is-active", idx === currentIndex));
    dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === currentIndex));
  }

  function startAuto() {
    if (prefersReducedMotion) return;
    stopAuto();
    timerId = window.setInterval(() => goToSlide(currentIndex + 1), intervalMs);
  }

  function stopAuto() {
    if (!timerId) return;
    window.clearInterval(timerId);
    timerId = null;
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-slide-index"));
      if (Number.isNaN(idx)) return;
      goToSlide(idx);
      startAuto();
    });
  });

  hero.addEventListener("mouseenter", stopAuto);
  hero.addEventListener("mouseleave", startAuto);

  goToSlide(0);
  startAuto();
}

function initFloatingCtaVisibility() {
  const cta = document.querySelector(".floating-cta");
  const hero = document.querySelector(".hero");
  if (!cta || !hero) return;

  const mobileMedia = window.matchMedia("(max-width: 640px)");

  function updateVisibility() {
    if (!mobileMedia.matches) {
      cta.classList.remove("is-hidden");
      return;
    }

    const heroBottom = hero.getBoundingClientRect().bottom;
    const shouldShow = heroBottom < window.innerHeight * 0.45;
    cta.classList.toggle("is-hidden", !shouldShow);
  }

  updateVisibility();
  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("resize", updateVisibility);
}

bindWhatsAppButtons();
setCurrentYear();
initHeroSlider();
initFloatingCtaVisibility();
