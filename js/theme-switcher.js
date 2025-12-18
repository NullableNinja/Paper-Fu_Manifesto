/**
 * Paper-Fu Theme Switcher
 * Handles dynamic theme switching and persistence
 */

class ThemeSwitcher {
  constructor() {
    this.themes = {
      'light': {
        name: 'Light',
        description: 'Modern Editorial - Clean and professional'
      },
      'dark': {
        name: 'Dark',
        description: 'Cosmic Night - Deep space atmosphere'
      },
      'zen-garden': {
        name: 'Zen Garden',
        description: 'Peaceful Japanese minimalism'
      },
      'autumn-cabin': {
        name: 'Autumn Cabin',
        description: 'Cozy warm retreat'
      },
      'neon-nights': {
        name: 'Neon Nights',
        description: 'Retro 80s/90s cyber'
      },
      'true-dark': {
        name: 'True Dark',
        description: 'Cinematic monochrome'
      }
    };
    this.currentTheme = this.getSavedTheme() || 'light';
    this.themeLink = null;
    this.init();
  }

  init() {
    // Create or get theme stylesheet link
    this.themeLink = document.getElementById('theme-stylesheet');
    if (!this.themeLink) {
      this.themeLink = document.createElement('link');
      this.themeLink.id = 'theme-stylesheet';
      this.themeLink.rel = 'stylesheet';
      document.head.appendChild(this.themeLink);
    }

    // Apply saved theme
    this.applyTheme(this.currentTheme);

    // Setup theme switcher buttons
    this.setupSwitchers();
  }

  setupSwitchers() {
    // Find all theme switcher elements
    const switchers = document.querySelectorAll('[data-theme-switcher]');
    
    switchers.forEach(switcher => {
      switcher.addEventListener('click', (e) => {
        const targetTheme = switcher.dataset.theme;
        if (targetTheme) {
          this.switchToTheme(targetTheme);
        } else {
          // Toggle between themes
          this.toggleTheme();
        }
      });

      // Update active state
      this.updateSwitcherState(switcher);
    });
  }

  applyTheme(themeName) {
    if (!this.themes[themeName]) {
      console.warn(`Theme "${themeName}" not found. Using default.`);
      themeName = 'light';
    }

    this.themeLink.href = `css/paper-fu-theme-${themeName}.css`;
    this.currentTheme = themeName;
    document.body.dataset.theme = themeName;
    document.documentElement.dataset.theme = themeName;
    
    // Save preference
    this.saveTheme(themeName);

    // Update all switchers
    this.updateAllSwitchers();

    // Dispatch custom event
    document.dispatchEvent(new CustomEvent('themeChanged', {
      detail: { 
        theme: themeName,
        themeData: this.themes[themeName]
      }
    }));
  }

  switchToTheme(themeName) {
    this.applyTheme(themeName);
  }

  toggleTheme() {
    const themeKeys = Object.keys(this.themes);
    const currentIndex = themeKeys.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    this.applyTheme(themeKeys[nextIndex]);
  }

  updateAllSwitchers() {
    const switchers = document.querySelectorAll('[data-theme-switcher]');
    switchers.forEach(switcher => this.updateSwitcherState(switcher));
  }

  updateSwitcherState(switcher) {
    const targetTheme = switcher.dataset.theme;
    
    if (targetTheme) {
      // Specific theme button
      if (targetTheme === this.currentTheme) {
        switcher.classList.add('active');
        switcher.setAttribute('aria-pressed', 'true');
      } else {
        switcher.classList.remove('active');
        switcher.setAttribute('aria-pressed', 'false');
      }
    } else {
      // Toggle button - update text/icon
      const themeText = switcher.querySelector('[data-theme-text]');
      if (themeText) {
        themeText.textContent = this.currentTheme.charAt(0).toUpperCase() + this.currentTheme.slice(1);
      }
    }
  }

  saveTheme(themeName) {
    try {
      localStorage.setItem('pf-theme', themeName);
    } catch (e) {
      console.warn('Could not save theme preference:', e);
    }
  }

  getSavedTheme() {
    try {
      return localStorage.getItem('pf-theme');
    } catch (e) {
      console.warn('Could not load theme preference:', e);
      return null;
    }
  }

  getCurrentTheme() {
    return this.currentTheme;
  }

  getAvailableThemes() {
    return Object.keys(this.themes);
  }
  
  getThemeInfo(themeName) {
    return this.themes[themeName] || null;
  }
  
  getAllThemesInfo() {
    return { ...this.themes };
  }
}

// Initialize theme switcher when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.themeSwitcher = new ThemeSwitcher();
  });
} else {
  window.themeSwitcher = new ThemeSwitcher();
}