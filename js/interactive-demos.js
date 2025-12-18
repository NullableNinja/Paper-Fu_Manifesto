/**
 * Paper-Fu Interactive Demonstrations
 * Provides interactive examples and code snippets
 */

class InteractiveDemos {
  constructor() {
    this.init();
  }

  init() {
    this.setupCodeCopy();
    this.setupComponentToggles();
    this.setupPrincipleToggles();
    this.setupScrollAnimations();
  }

  // Copy code snippets to clipboard
  setupCodeCopy() {
    const copyButtons = document.querySelectorAll('[data-copy-code]');
    
    copyButtons.forEach(button => {
      button.addEventListener('click', async () => {
        const targetId = button.dataset.copyCode;
        const codeBlock = document.getElementById(targetId);
        
        if (codeBlock) {
          const code = codeBlock.textContent;
          
          try {
            await navigator.clipboard.writeText(code);
            this.showCopyFeedback(button, 'Copied!');
          } catch (err) {
            this.showCopyFeedback(button, 'Failed to copy');
          }
        }
      });
    });
  }

  showCopyFeedback(button, message) {
    const originalText = button.textContent;
    button.textContent = message;
    button.classList.add('copied');
    
    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('copied');
    }, 2000);
  }

  // Toggle component visibility for demonstrations
  setupComponentToggles() {
    const toggles = document.querySelectorAll('[data-toggle-component]');
    
    toggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        const targetId = toggle.dataset.toggleComponent;
        const target = document.getElementById(targetId);
        
        if (target) {
          target.classList.toggle('hidden');
          toggle.classList.toggle('active');
          
          const isHidden = target.classList.contains('hidden');
          toggle.setAttribute('aria-expanded', !isHidden);
        }
      });
    });
  }

  // Toggle Paper-Fu principles on/off for comparison
  setupPrincipleToggles() {
    const principleToggles = document.querySelectorAll('[data-toggle-principle]');
    
    principleToggles.forEach(toggle => {
      toggle.addEventListener('change', (e) => {
        const principle = toggle.dataset.togglePrinciple;
        const isEnabled = e.target.checked;
        
        this.togglePrinciple(principle, isEnabled);
      });
    });
  }

  togglePrinciple(principle, enabled) {
    const demoElements = document.querySelectorAll('[data-demo-element]');
    
    switch(principle) {
      case 'shadows':
        demoElements.forEach(el => {
          if (enabled) {
            el.style.boxShadow = '';
          } else {
            el.style.boxShadow = 'none';
          }
        });
        break;
        
      case 'layers':
        demoElements.forEach(el => {
          if (enabled) {
            el.style.position = '';
            el.style.zIndex = '';
          } else {
            el.style.position = 'static';
            el.style.zIndex = 'auto';
          }
        });
        break;
        
      case 'micro-details':
        const microDetails = document.querySelectorAll('.pf-tape, .pf-sticky-note, [data-micro-detail]');
        microDetails.forEach(el => {
          if (enabled) {
            el.style.display = '';
          } else {
            el.style.display = 'none';
          }
        });
        break;
        
      case 'borders':
        demoElements.forEach(el => {
          if (enabled) {
            el.style.border = '';
          } else {
            el.style.border = 'none';
          }
        });
        break;
    }
  }

  // Animate elements on scroll
  setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate-on-scroll]');
    
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('pf-animate-fade-in');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      animatedElements.forEach(el => observer.observe(el));
    } else {
      // Fallback: just show all elements
      animatedElements.forEach(el => {
        el.classList.add('pf-animate-fade-in');
      });
    }
  }

  // Utility: Generate random rotation for elements
  static randomRotation(min = -3, max = 3) {
    return Math.random() * (max - min) + min;
  }

  // Utility: Apply random slight rotation to elements
  static applyRandomRotations(selector) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      const rotation = InteractiveDemos.randomRotation();
      el.style.transform = `rotate(${rotation}deg)`;
    });
  }
}

// Initialize interactive demos when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.interactiveDemos = new InteractiveDemos();
    
    // Apply random rotations to cards for natural feel
    InteractiveDemos.applyRandomRotations('.pf-card[data-random-rotation]');
  });
} else {
  window.interactiveDemos = new InteractiveDemos();
  InteractiveDemos.applyRandomRotations('.pf-card[data-random-rotation]');
}

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a[href^="#"]');
  if (anchor) {
    e.preventDefault();
    const targetId = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
});