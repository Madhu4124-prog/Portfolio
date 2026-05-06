(function() {
  'use strict';

  // ========================================
  // PARTICLE BACKGROUND
  // ========================================
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
        this.growing = Math.random() > 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.growing) {
          this.opacity += this.fadeSpeed;
          if (this.opacity >= 0.6) this.growing = false;
        } else {
          this.opacity -= this.fadeSpeed;
          if (this.opacity <= 0.05) this.growing = true;
        }
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 197, 253, ${this.opacity})`;
        ctx.fill();
      }
    }

    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    particles = Array.from({ length: count }, () => new Particle());

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const opacity = (1 - dist / 120) * 0.15;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(147, 197, 253, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      drawConnections();
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ========================================
  // NAVBAR SCROLL EFFECT
  // ========================================
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // ========================================
  // MOBILE MENU
  // ========================================
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('.navbar-link').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ========================================
  // SCROLL TO TOP
  // ========================================
  const scrollToTop = document.getElementById('scrollToTop');
  if (scrollToTop) {
    window.addEventListener('scroll', () => {
      scrollToTop.classList.toggle('visible', window.scrollY > 300);
    });
    scrollToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========================================
  // TYPING EFFECT
  // ========================================
  if (typeof typingTexts !== 'undefined' && typingTexts.length > 0) {
    const typingEl = document.getElementById('typing-text');
    if (typingEl) {
      let textIndex = 0, charIndex = 0, isDeleting = false;

      function type() {
        const current = typingTexts[textIndex];
        if (!isDeleting && charIndex < current.length) {
          typingEl.textContent = current.substring(0, charIndex + 1);
          charIndex++;
          setTimeout(type, 80);
        } else if (!isDeleting && charIndex === current.length) {
          isDeleting = true;
          setTimeout(type, 2000);
        } else if (isDeleting && charIndex > 0) {
          typingEl.textContent = current.substring(0, charIndex - 1);
          charIndex--;
          setTimeout(type, 40);
        } else {
          isDeleting = false;
          textIndex = (textIndex + 1) % typingTexts.length;
          setTimeout(type, 500);
        }
      }
      type();
    }
  }

  // ========================================
  // SKILL BARS ANIMATION
  // ========================================
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  if (skillBars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.style.setProperty('--skill-level', el.dataset.level + '%');
          el.classList.add('animated');
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.2 });
    skillBars.forEach(bar => observer.observe(bar));
  }

  // ========================================
  // SCROLL ANIMATIONS
  // ========================================
  const animateElements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-down, .animate-scale-in, .animate-fade-in');
  if (animateElements.length > 0) {
    const animObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          animObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    animateElements.forEach(el => {
      el.style.animationPlayState = 'paused';
      animObserver.observe(el);
    });
  }

  // ========================================
  // AUTO-DISMISS FLASH MESSAGES
  // ========================================
  const flashes = document.querySelectorAll('.flash');
  flashes.forEach(f => {
    setTimeout(() => {
      f.style.transition = 'opacity 0.3s, transform 0.3s';
      f.style.opacity = '0';
      f.style.transform = 'translateX(100%)';
      setTimeout(() => f.remove(), 300);
    }, 5000);
  });

})();
