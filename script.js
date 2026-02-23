/* ====== GLOBAL SCRIPTS ====== */

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
  });
}

if (closeMenu) {
  closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', false);
}

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Fade-in animation on scroll
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ====== MENU PAGE ====== */
document.addEventListener('DOMContentLoaded', () => {
  // Tab switching for menu categories
  const tabButtons = document.querySelectorAll('.tab-btn');
  const sections = document.querySelectorAll('.menu-section');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-target');

      // Remove active class from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Hide all sections
      sections.forEach(section => section.classList.remove('active'));

      // Show target section
      const targetSection = document.getElementById(target);
      if (targetSection) {
        targetSection.classList.add('active');
        // Re-trigger fade-in animations
        targetSection.querySelectorAll('.fade-in').forEach(el => {
          observer.observe(el);
        });
      }
    });
  });
});

/* ====== GALLERY PAGE ====== */
document.addEventListener('DOMContentLoaded', () => {
  // Gallery filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const masonry = document.getElementById('masonry');
  const masonryItems = document.querySelectorAll('.masonry-item');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.querySelector('.lb-caption');
  const lbClose = document.querySelector('.lb-close');
  const lbPrev = document.querySelector('.lb-prev');
  const lbNext = document.querySelector('.lb-next');

  let currentImageIndex = 0;
  let visibleImages = [];

  if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');

        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter items
        visibleImages = [];
        masonryItems.forEach((item, index) => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            visibleImages.push(item);
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });

    // Initialize visible images
    visibleImages = Array.from(masonryItems);
  }

  // Lightbox functionality
  if (masonryItems.length > 0) {
    masonryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const caption = item.getAttribute('data-caption');
        currentImageIndex = visibleImages.indexOf(item);
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        if (lbCaption) lbCaption.textContent = caption || img.alt;
        lightbox.classList.add('open');
      });
    });
  }

  if (lbClose) {
    lbClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
    });
  }

  if (lbPrev) {
    lbPrev.addEventListener('click', () => {
      currentImageIndex = (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
      const img = visibleImages[currentImageIndex].querySelector('img');
      const caption = visibleImages[currentImageIndex].getAttribute('data-caption');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (lbCaption) lbCaption.textContent = caption || img.alt;
    });
  }

  if (lbNext) {
    lbNext.addEventListener('click', () => {
      currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
      const img = visibleImages[currentImageIndex].querySelector('img');
      const caption = visibleImages[currentImageIndex].getAttribute('data-caption');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (lbCaption) lbCaption.textContent = caption || img.alt;
    });
  }

  // Close lightbox on background click
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
      }
    });
  }
});

/* ====== CONTACT PAGE ====== */
document.addEventListener('DOMContentLoaded', () => {
  // Form submission
  const form = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');

  if (form) {
    // Clear error messages on input
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => clearFieldError(field));
      field.addEventListener('change', () => clearFieldError(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear previous errors
      clearAllErrors();

      // Validate fields
      const fields = {
        nom: { id: 'nom', label: 'Nom', required: true, type: 'text' },
        tel: { id: 'tel', label: 'Téléphone', required: true, type: 'tel' },
        email: { id: 'email', label: 'Email', required: false, type: 'email' },
        personnes: { id: 'personnes', label: 'Nombre de personnes', required: true, type: 'select' },
        date: { id: 'date', label: 'Date', required: true, type: 'date' },
        heure: { id: 'heure', label: 'Heure', required: true, type: 'select' },
        message: { id: 'message', label: 'Message', required: false, type: 'textarea' }
      };

      let hasErrors = false;

      // Validate each field
      for (const [key, fieldConfig] of Object.entries(fields)) {
        const field = document.getElementById(fieldConfig.id);
        const value = field.value.trim();
        const errorElement = document.getElementById(`err-${key}`);

        if (fieldConfig.required && !value) {
          showFieldError(field, `${fieldConfig.label} est requis.`);
          hasErrors = true;
        } else if (fieldConfig.type === 'email' && value && !isValidEmail(value)) {
          showFieldError(field, `Veuillez entrer une adresse email valide.`);
          hasErrors = true;
        } else if (fieldConfig.type === 'tel' && value && !isValidPhone(value)) {
          showFieldError(field, `Veuillez entrer un numéro de téléphone valide.`);
          hasErrors = true;
        } else if (fieldConfig.type === 'text' && value.length < 2) {
          showFieldError(field, `Le nom doit avoir au moins 2 caractères.`);
          hasErrors = true;
        } else {
          clearFieldError(field);
        }
      }

      if (hasErrors) {
        showMessage('Veuillez corriger les erreurs ci-dessus.', 'error');
        return;
      }

      // Collect form data
      const formData = {
        nom: document.getElementById('nom').value,
        tel: document.getElementById('tel').value,
        email: document.getElementById('email').value,
        personnes: document.getElementById('personnes').value,
        date: document.getElementById('date').value,
        heure: document.getElementById('heure').value,
        message: document.getElementById('message').value
      };

      // Log data (in production, send to server)
      console.log('Réservation soumise:', formData);

      // Show success message
      showMessage('✓ Réservation envoyée! Nous vous confirmerons dès que possible.', 'success');

      // Reset form
      form.reset();
      clearAllErrors();
    });
  }

  function showFieldError(field, errorMessage) {
    const errorElement = document.getElementById(`err-${field.name}`);
    const formGroup = field.closest('.form-group');
    
    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.style.display = 'block';
    }
    
    if (formGroup) {
      formGroup.classList.add('has-error');
    }
    
    field.classList.add('input-error');
  }

  function clearFieldError(field) {
    const errorElement = document.getElementById(`err-${field.name}`);
    const formGroup = field.closest('.form-group');
    
    if (errorElement) {
      errorElement.textContent = '';
      errorElement.style.display = 'none';
    }
    
    if (formGroup) {
      formGroup.classList.remove('has-error');
    }
    
    field.classList.remove('input-error');
  }

  function clearAllErrors() {
    form.querySelectorAll('.form-error').forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.classList.remove('input-error');
      field.closest('.form-group')?.classList.remove('has-error');
    });
  }

  function showMessage(text, type) {
    if (formMsg) {
      formMsg.textContent = text;
      formMsg.className = `msg-${type}`;
      formMsg.style.display = 'block';

      if (type === 'success') {
        setTimeout(() => {
          formMsg.style.display = 'none';
        }, 5000);
      }
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return /^[\d\s\-\+\(\)]+$/.test(phone) && phone.replace(/\D/g, '').length >= 7;
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        item.classList.toggle('open');
      });
    }
  });
});
