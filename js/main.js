// ===== Mobile Menu Toggle =====
const navbarToggle = document.querySelector('.navbar__toggle');
const navbarDropdown = document.querySelector('.navbar__dropdown');

if (navbarToggle && navbarDropdown) {
  navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('open');
    navbarDropdown.classList.toggle('open');
  });

  // Close menu on link click
  navbarDropdown.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navbarToggle.classList.remove('open');
      navbarDropdown.classList.remove('open');
    });
  });
}

// ===== Video Modal =====
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose = document.querySelector('.modal__close');
const modalTitle = document.querySelector('.modal__header h3');

function openModal(title) {
  if (modalOverlay && modalTitle) {
    modalTitle.textContent = title;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (modalOverlay) {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Attach click handlers to video cards
document.querySelectorAll('.video-card').forEach((card) => {
  card.addEventListener('click', () => {
    const title = card.getAttribute('data-title') || 'Video Preview';
    openModal(title);
  });
});

// ===== Registration Form Validation =====
const regForm = document.getElementById('registrationForm');

if (regForm) {
  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Reset errors
    regForm.querySelectorAll('.form-group').forEach((group) => {
      group.classList.remove('error');
    });

    // Full name
    const nameInput = document.getElementById('fullName');
    if (nameInput && nameInput.value.trim().length < 2) {
      nameInput.closest('.form-group').classList.add('error');
      valid = false;
    }

    // Email
    const emailInput = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput && !emailPattern.test(emailInput.value.trim())) {
      emailInput.closest('.form-group').classList.add('error');
      valid = false;
    }

    // Course selection
    const courseInput = document.getElementById('course');
    if (courseInput && !courseInput.value) {
      courseInput.closest('.form-group').classList.add('error');
      valid = false;
    }

    // Terms
    const termsInput = document.getElementById('terms');
    if (termsInput && !termsInput.checked) {
      termsInput.closest('.form-group').classList.add('error');
      valid = false;
    }

    if (valid) {
      regForm.style.display = 'none';
      const success = document.querySelector('.success-message');
      if (success) {
        success.classList.add('show');
      }
    }
  });
}
