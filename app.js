document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initCarousels();
  init3dTiltEffect();
  initCardMouseGlows();
  initStatCounters();
  initSessionsAccordion();
  initFounder3dCardTilt();
  initEnrollmentForm();
});

/* Navbar Scroll Effect */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* Slider / Carousel Actions */
function initCarousels() {
  // Carousel removed
}

/* 3D Scene / Visual Card Interactive Tilt Effect */
function init3dTiltEffect() {
  const visualCard = document.querySelector('.hero-visual-card');
  const wrapper = document.querySelector('.hero-visual-wrapper');
  
  if (!visualCard || !wrapper) return;

  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within container
    const y = e.clientY - rect.top;  // y position within container
    
    // Normalize coordinates around center (from -0.5 to 0.5)
    const px = (x / rect.width) - 0.5;
    const py = (y / rect.height) - 0.5;
    
    // Rotate values (max 12 degrees)
    const rotateY = px * 16;
    const rotateX = -py * 16;

    visualCard.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    visualCard.style.transition = 'transform 0.1s ease-out';
  });

  wrapper.addEventListener('mouseleave', () => {
    // Return back to center smoothly
    visualCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    visualCard.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  });
}

/* Mouse Coordinate Glows */
function initCardMouseGlows() {
  const cards = document.querySelectorAll('.glass-card, .founder-card, .stat-capsule');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* Statistics Incremental Counters */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-capsule-num');
  
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseInt(target.getAttribute('data-target'));
        const unit = target.getAttribute('data-unit') || '';
        const duration = 2000; // 2 seconds
        let startTimestamp = null;
        
        const step = (timestamp) => {
          if (!startTimestamp) startTimestamp = timestamp;
          const progress = Math.min((timestamp - startTimestamp) / duration, 1);
          const currentVal = Math.floor(progress * targetVal);
          
          target.innerText = `${currentVal}${unit}`;

          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            target.innerText = `${targetVal}${unit}`;
          }
        };

        window.requestAnimationFrame(step);
        observer.unobserve(target); // Only animate once
      }
    });
  }, observerOptions);

  statNumbers.forEach(num => observer.observe(num));
}



/* Interactive Sessions Accordion Slider controller with Autoplay */
function initSessionsAccordion() {
  const accordionPanels = document.querySelectorAll('.accordion-panel');
  const leftArrow = document.querySelector('.left-arrow');
  const rightArrow = document.querySelector('.right-arrow');
  const sliderWrapper = document.querySelector('.sessions-slider-wrapper');
  
  if (accordionPanels.length === 0) return;
  
  let activeIndex = Array.from(accordionPanels).findIndex(panel => panel.classList.contains('active'));
  if (activeIndex === -1) activeIndex = 0; // Default to Session 1

  let autoplayTimer = null;
  const autoplayDelay = 5000; // 5 seconds interval

  const setActivePanel = (index) => {
    activeIndex = index;
    accordionPanels.forEach((panel, idx) => {
      if (idx === index) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });
  };

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      let nextIndex = activeIndex + 1;
      if (nextIndex >= accordionPanels.length) {
        nextIndex = 0;
      }
      setActivePanel(nextIndex);
    }, autoplayDelay);
  };

  const stopAutoplay = () => {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  // Panel hover/click logic
  accordionPanels.forEach((panel, idx) => {
    // Hover to expand on desktop, click/tap on mobile/desktop
    panel.addEventListener('mouseenter', () => {
      stopAutoplay();
      if (window.innerWidth >= 992) {
        setActivePanel(idx);
      }
    });

    panel.addEventListener('click', () => {
      stopAutoplay();
      setActivePanel(idx);
      startAutoplay(); // Reset timer and resume
    });
  });

  // Resume autoplay when leaving the slider wrapper area
  if (sliderWrapper) {
    sliderWrapper.addEventListener('mouseleave', () => {
      startAutoplay();
    });
  }

  // Arrow navigation logic
  if (leftArrow && rightArrow) {
    leftArrow.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent triggering panel click
      stopAutoplay();
      let newIndex = activeIndex - 1;
      if (newIndex < 0) {
        newIndex = accordionPanels.length - 1;
      }
      setActivePanel(newIndex);
      startAutoplay();
    });

    rightArrow.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent triggering panel click
      stopAutoplay();
      let newIndex = activeIndex + 1;
      if (newIndex >= accordionPanels.length) {
        newIndex = 0;
      }
      setActivePanel(newIndex);
      startAutoplay();
    });
  }

  // Start autoplay on load
  startAutoplay();
}

/* 3D Founder Cards Tilt Effect */
function initFounder3dCardTilt() {
  const cards = document.querySelectorAll('.founder-3d-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      
      const rotateY = px * 12;
      const rotateX = -py * 12;
      
      card.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(-10px) translateZ(15px)`;
      card.style.boxShadow = `0 35px 70px rgba(15, 58, 52, 0.12), 0 0 40px rgba(212, 164, 55, 0.25)`;
      card.style.borderColor = `rgba(212, 164, 55, 0.45)`;
      card.style.transition = 'transform 0.1s ease-out, box-shadow 0.1s ease-out, border-color 0.3s ease';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0) translateZ(0)';
      card.style.boxShadow = '0 20px 45px rgba(15, 58, 52, 0.05)';
      card.style.borderColor = 'rgba(255, 255, 255, 0.7)';
      card.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.8s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.8s ease';
    });
  });
}

/* Enrollment Form Submission Handler */
function initEnrollmentForm() {
  const enrollmentForm = document.getElementById('enrollment-form');
  const successMessage = document.getElementById('form-feedback');

  if (enrollmentForm && successMessage) {
    enrollmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!enrollmentForm.checkValidity()) {
        return;
      }

      const submitBtn = enrollmentForm.querySelector('.submit-button');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'ENROLLING...';

      setTimeout(() => {
        // Success State
        submitBtn.textContent = 'SUCCESS!';
        successMessage.style.display = 'block';
        
        // Clear Form inputs after submission
        enrollmentForm.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          successMessage.style.display = 'none';
        }, 3000);
      }, 1500);
    });
  }
}

