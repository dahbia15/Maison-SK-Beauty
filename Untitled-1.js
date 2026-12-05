<script>
    const WHATSAPP_NUMBER = "212635588321";

    const services = [
      { title: "HydraFace Simple", category: "visage", label: "Soins du visage", duration: "1 h", price: "600 MAD" },
      { title: "Pack Soin Complet", category: "visage", label: "Soins du visage", duration: "1 h 15", price: "1 200 MAD" },
      { title: "Microneedling", category: "visage", label: "Soins du visage", duration: "30 min", price: "600 MAD" },
      { title: "Hollywood Peel au Laser", category: "visage", label: "Soins du visage", duration: "30 min", price: "500 MAD" },

      { title: "Épilation Laser", category: "laser", label: "Laser & électrolyse", duration: "20 min à 1 h 30", price: "dès 300 MAD" },
      { title: "Détatouage Laser", category: "laser", label: "Laser & électrolyse", duration: "15 min à 30 min", price: "300 MAD" },
      { title: "Électrolyse", category: "laser", label: "Laser & électrolyse", duration: "15 min à 1 h", price: "dès 300 MAD" },

      { title: "Manucure + Semi-Permanent", category: "onglerie", label: "Onglerie", duration: "45 min", price: "150 MAD" },
      { title: "Pédicure Spa + Semi-Permanent", category: "onglerie", label: "Onglerie", duration: "45 min", price: "200 MAD" },
      { title: "BIAB sur Ongles Naturels", category: "onglerie", label: "Onglerie", duration: "45 min", price: "200 MAD" },
      { title: "Rallongement Gel / Capsules", category: "onglerie", label: "Onglerie", duration: "1 h", price: "300 MAD" },

      { title: "Hydra Glow", category: "avances", label: "Soins avancés", duration: "30 min", price: "1 000 MAD" },
      { title: "Skin Renewal", category: "avances", label: "Soins avancés", duration: "30 min", price: "600 MAD" },
      { title: "Salmon DNA Glow", category: "avances", label: "Soins avancés", duration: "30 min", price: "1 500 MAD" },
      { title: "Lip Signature", category: "avances", label: "Soins avancés", duration: "30 min", price: "1 000 MAD" },

      { title: "Drainage Lymphatique + Lipocavitation", category: "corps", label: "Corps & bien-être", duration: "1 h", price: "400 MAD" },
      { title: "Pack Drainage + Radiofréquence", category: "corps", label: "Corps & bien-être", duration: "1 h", price: "1 800 MAD" },
      { title: "Madérothérapie", category: "corps", label: "Corps & bien-être", duration: "1 h", price: "400 MAD" },
      { title: "Massage Relaxant", category: "corps", label: "Corps & bien-être", duration: "45 min", price: "350 MAD" },

      { title: "GLOW DRIP", category: "vitamines", label: "Vitaminothérapie · Éclat & Teint", duration: "Soin IV", price: "1 000 DHR" },
      { title: "SLIM DRIP", category: "vitamines", label: "Vitaminothérapie · Minceur & Drainage", duration: "Soin IV", price: "900 DHR" },
      { title: "ENERGY BOOST", category: "vitamines", label: "Vitaminothérapie · Énergie & Vitalité", duration: "Soin IV", price: "900 DHR" }
    ];

    let activeCategory = "all";
    let searchQuery = "";

    const grid = document.getElementById("servicesGrid");
    const tabs = document.querySelectorAll(".tab-btn");
    const searchInput = document.getElementById("searchInput");

    // 1. Filtrage + Recherche Dynamique
    function renderServices() {
      const filtered = services.filter(item => {
        const matchCat = activeCategory === "all" || item.category === activeCategory;
        const matchSearch =
          item.title.toLowerCase().includes(searchQuery) ||
          item.label.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-state">Aucun soin trouvé pour "${searchQuery}". Essayez un autre mot-clé.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(item => `
        <article class="service-card">
          <div>
            <div class="service-cat">${item.label}</div>
            <h3 class="service-title">${item.title}</h3>
            <div class="service-meta">Durée : ${item.duration}</div>
          </div>
          <div class="service-footer">
            <span class="price">${item.price}</span>
            <button type="button" class="btn btn-outline btn-sm open-booking" data-service="${item.title}" data-price="${item.price}">
              Réserver
            </button>
          </div>
        </article>
      `).join("");
    }

    tabs.forEach(btn => {
      btn.addEventListener("click", () => {
        tabs.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        renderServices();
      });
    });

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderServices();
    });

    // 2. Modal de Réservation Dynamique (Event Delegation)
    const modal = document.getElementById("bookingModal");
    const closeModalBtn = document.getElementById("closeModal");
    const serviceInput = document.getElementById("selectedService");
    const dateInput = document.getElementById("bookingDate");
    const bookingForm = document.getElementById("bookingForm");

    // Date minimum = aujourd'hui
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".open-booking");
      if (trigger) {
        const sName = trigger.dataset.service || "";
        const sPrice = trigger.dataset.price ? ` (${trigger.dataset.price})` : "";
        serviceInput.value = `${sName}${sPrice}`;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
      }
    });

    function closeBookingModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    closeModalBtn.addEventListener("click", closeBookingModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeBookingModal();
    });

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const service = serviceInput.value;
      const name = document.getElementById("clientName").value.trim();
      const date = dateInput.value;
      const time = document.getElementById("bookingTime").value;

      const text = `Bonjour Maison SK Beauty,\nJe souhaite réserver :\n• Soin : ${service}\n• Nom : ${name}\n• Date : ${date} à ${time}`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
      closeBookingModal();
    });

    // 3. Statut Ouvert / Fermé en temps réel (Lundi - Samedi, 10h - 20h)
    function updateOpenStatus() {
      const now = new Date();
      const day = now.getDay(); // 0 = Dimanche
      const hour = now.getHours();
      const pill = document.getElementById("openStatus");
      const text = document.getElementById("openStatusText");

      const isOpen = day >= 1 && day <= 6 && hour >= 10 && hour < 20;
      if (isOpen) {
        pill.classList.remove("closed");
        text.textContent = "Ouvert actuellement · Ferme à 20:00";
      } else {
        pill.classList.add("closed");
        text.textContent = "Fermé actuellement · Ouvre Lundi–Samedi à 10:00";
      }
    }

    // 4. Header Scroll + Active Nav Link + Reveal Animation
    const header = document.getElementById("mainHeader");
    const sections = document.querySelectorAll("section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 20);

      let currentId = "";
      sections.forEach(sec => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) currentId = sec.getAttribute("id");
      });

      navAnchors.forEach(a => {
        a.classList.toggle("active-link", a.getAttribute("href") === `#${currentId}`);
      });
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    // Menu Mobile
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    // Init
    renderServices();
    updateOpenStatus();
  </script>