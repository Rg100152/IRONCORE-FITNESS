// IronCore Fitness - Main JavaScript

// Loading Screen
window.addEventListener('load', () => {
  const loader = document.querySelector('.loading-screen');
  if (loader) {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500);
  }
});

// Scroll Reveal
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });
  
  revealElements.forEach(el => observer.observe(el));
}

// Animated Counter
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
}

// Toast Notification
function showToast(message, type = 'success') {
  const container = document.querySelector('.toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${message}</span>
  `;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastContainer() {
  const container = document.createElement('div');
  container.className = 'toast-container';
  document.body.appendChild(container);
  return container;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  
  // Animate counters
  document.querySelectorAll('.animated-counter').forEach(counter => {
    const target = parseInt(counter.dataset.target);
    if (!isNaN(target)) {
      animateCounter(counter, target);
    }
  });
});

// Navigation
function navigateTo(page) {
  window.location.href = page;
}

// Form Handler
function handleFormSubmit(formId, callback) {
  const form = document.getElementById(formId);
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (callback) {
        callback(new FormData(form));
      }
    });
  }
}