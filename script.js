
/* ================================================
   NEXSTREAM - FIXED JAVASCRIPT
   ================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     1. MOBILE NAVIGATION
  ========================================= */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
      });
    });
  }

  /* =========================================
     2. LOGIN & SIGNUP MODALS
  ========================================= */

  const loginModal = document.getElementById("loginModal");
  const signupModal = document.getElementById("signupModal");

  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");

  const heroSignup = document.getElementById("heroSignup");
  const ctaSignup = document.getElementById("ctaSignup");

  const closeLogin = document.getElementById("closeLogin");
  const closeSignup = document.getElementById("closeSignup");

  // Open Login Modal
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      loginModal.style.display = "flex";
    });
  }

  // Open Signup Modal
  if (signupBtn) {
    signupBtn.addEventListener("click", () => {
      signupModal.style.display = "flex";
    });
  }

  // Hero Signup Button
  if (heroSignup) {
    heroSignup.addEventListener("click", () => {
      signupModal.style.display = "flex";
    });
  }

  // CTA Signup Button
  if (ctaSignup) {
    ctaSignup.addEventListener("click", () => {
      signupModal.style.display = "flex";
    });
  }

  // Close Login Modal
  if (closeLogin) {
    closeLogin.addEventListener("click", () => {
      loginModal.style.display = "none";
    });
  }

  // Close Signup Modal
  if (closeSignup) {
    closeSignup.addEventListener("click", () => {
      signupModal.style.display = "none";
    });
  }

  // Close modal when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === loginModal) {
      loginModal.style.display = "none";
    }

    if (e.target === signupModal) {
      signupModal.style.display = "none";
    }
  });

  // ESC key closes modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      loginModal.style.display = "none";
      signupModal.style.display = "none";
    }
  });

  /* =========================================
     3. PRICING TOGGLE
  ========================================= */

  const billingToggle = document.getElementById("billingToggle");
  const amounts = document.querySelectorAll(".amount");
  const periods = document.querySelectorAll(".period");

  const monthly = [29, 79, 199];
  const yearly = [23, 63, 159];

  if (billingToggle) {
    billingToggle.addEventListener("change", () => {

      amounts.forEach((amount, index) => {

        amount.style.opacity = "0";

        setTimeout(() => {

          if (billingToggle.checked) {
            amount.textContent = yearly[index];
            periods[index].textContent = "/year";
          } else {
            amount.textContent = monthly[index];
            periods[index].textContent = "/month";
          }

          amount.style.opacity = "1";

        }, 200);

      });

    });
  }

  /* =========================================
     4. STICKY HEADER
  ========================================= */

  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
      header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.08)";
      header.style.background =
        "rgba(255,255,255,0.95)";
    } else {
      header.style.boxShadow = "none";
      header.style.background =
        "rgba(255,255,255,0.9)";
    }

  });

  /* =========================================
     5. SMOOTH SCROLL
  ========================================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

      const targetId = this.getAttribute("href");

      if (targetId === "#") return;

      e.preventDefault();

      const target = document.querySelector(targetId);

      if (target) {

        const headerOffset = 80;

        const elementPosition =
          target.getBoundingClientRect().top;

        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });

      }

    });

  });

  /* =========================================
     6. SCROLL ANIMATIONS
  ========================================= */

  const animatedItems = document.querySelectorAll(
    ".feature-card, .step, .pricing-card, .testimonial-card"
  );

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.1
  });

  animatedItems.forEach((item, index) => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition =
      `all 0.6s ease ${index * 0.1}s`;

    observer.observe(item);

  });

  /* =========================================
     7. COUNTER ANIMATION
  ========================================= */

  const stats = document.querySelectorAll(".stat-number");

  stats.forEach(stat => {

    const finalText = stat.innerText;

    const number =
      parseInt(finalText.replace(/\D/g, ""));

    const suffix =
      finalText.replace(/[0-9]/g, "");

    let start = 0;

    const increment = Math.ceil(number / 100);

    const counter = setInterval(() => {

      start += increment;

      if (start >= number) {
        start = number;
        clearInterval(counter);
      }

      stat.innerText = start + suffix;

    }, 20);

  });

});

