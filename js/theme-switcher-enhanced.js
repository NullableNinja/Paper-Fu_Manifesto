/**
 * Paper-Fu Enhanced Theme Switcher
 * Handles dynamic theme switching with elegant dropdown UI
 */

class PaperFuThemeSwitcher {
  constructor() {
    this.themes = {
      'light': {
        name: 'Light',
        description: 'Clean & Modern',
        icon: '☀️',
        colors: ['#f8f9fa', '#3b82f6', '#8b5cf6']
      },
      'newsprint': {
        name: 'Newsprint',
        description: 'Editorial Ink',
        icon: '📰',
        colors: ['#f5f5dc', '#2d2d2d', '#696969']
      },
      'dark': {
        name: 'Dark',
        description: 'Cosmic Night',
        icon: '🌙',
        colors: ['#0a0e27', '#818cf8', '#c4b5fd']
      },
      'zen-garden': {
        name: 'Zen Garden',
        description: 'Japanese Minimalism',
        icon: '🎋',
        colors: ['#1a1d1a', '#7a9b76', '#d4a5a5']
      },
      'autumn-cabin': {
        name: 'Autumn Cabin',
        description: 'Cozy Warmth',
        icon: '🍂',
        colors: ['#2d1810', '#ff8c42', '#d4a574']
      },
      'neon-nights': {
        name: 'Neon Nights',
        description: 'Retro Cyber',
        icon: '🌃',
        colors: ['#0a0a0a', '#00d4ff', '#ff006e']
      },
      'true-dark': {
        name: 'True Dark',
        description: 'Cinematic Monochrome',
        icon: '🎬',
        colors: ['#131416', '#ffffff', '#8b0000']
      },
      'blueprint': {
        name: 'Blueprint',
        description: 'Technical Drawing',
        icon: '📐',
        colors: ['#0d47a1', '#ffffff', '#00e5ff']
      },
      'vintage': {
        name: 'Vintage',
        description: 'Aged Parchment',
        icon: '📜',
        colors: ['#e8dcc4', '#3d2817', '#8b4513']
      },
      'terminal': {
        name: 'Terminal',
        description: 'Code Editor Dark',
        icon: '💻',
        colors: ['#1e1e1e', '#4ec9b0', '#569cd6']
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

    // Setup theme selector UI
    this.setupThemeSelector();
    
    // Setup simple button switchers (backward compatibility)
    this.setupSimpleSwitchers();
  }

  setupThemeSelector() {
    const selectors = document.querySelectorAll('[data-pf-theme-selector]');
    
    selectors.forEach(container => {
      // Create theme selector UI
      const trigger = document.createElement('button');
      trigger.className = 'pf-theme-trigger';
      trigger.setAttribute('aria-label', 'Choose theme');
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      
      const currentThemeData = this.themes[this.currentTheme];
      trigger.innerHTML = `
        <span class="pf-theme-icon">${currentThemeData.icon}</span>
        <span class="pf-theme-label">${currentThemeData.name}</span>
        <span class="pf-theme-arrow">▼</span>
      `;
      
      // Create dropdown
      const dropdown = document.createElement('div');
      dropdown.className = 'pf-theme-dropdown';
      dropdown.setAttribute('role', 'menu');
      
      // Add theme options
      Object.entries(this.themes).forEach(([id, theme]) => {
        const option = document.createElement('button');
        option.className = 'pf-theme-option';
        option.dataset.theme = id;
        option.setAttribute('role', 'menuitem');
        
        if (id === this.currentTheme) {
          option.classList.add('active');
        }
        
        option.innerHTML = `
          <div class="pf-theme-preview">
            ${theme.colors.map(color => `<div class="pf-theme-color" style="background: ${color}"></div>`).join('')}
          </div>
          <div class="pf-theme-info">
            <div class="pf-theme-name">${theme.icon} ${theme.name}</div>
            <div class="pf-theme-description">${theme.description}</div>
          </div>
          <span class="pf-theme-check">✓</span>
        `;
        
        option.addEventListener('click', () => {
          this.switchToTheme(id);
          this.closeDropdown(trigger, dropdown);
        });
        
        dropdown.appendChild(option);
      });
      
      // Toggle dropdown
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleDropdown(trigger, dropdown);
      });
      
      // Close on outside click
      document.addEventListener('click', (e) => {
        if (!container.contains(e.target)) {
          this.closeDropdown(trigger, dropdown);
        }
      });
      
      // Close on escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeDropdown(trigger, dropdown);
        }
      });
      
      // Assemble
      const wrapper = document.createElement('div');
      wrapper.className = 'pf-theme-selector';
      wrapper.appendChild(trigger);
      wrapper.appendChild(dropdown);
      
      container.appendChild(wrapper);
    });
  }

  toggleDropdown(trigger, dropdown) {
    const isOpen = dropdown.classList.contains('open');
    
    if (isOpen) {
      this.closeDropdown(trigger, dropdown);
    } else {
      this.openDropdown(trigger, dropdown);
    }
  }

  openDropdown(trigger, dropdown) {
    trigger.classList.add('active');
    trigger.setAttribute('aria-expanded', 'true');
    dropdown.classList.add('open');
  }

  closeDropdown(trigger, dropdown) {
    trigger.classList.remove('active');
    trigger.setAttribute('aria-expanded', 'false');
    dropdown.classList.remove('open');
  }

  setupSimpleSwitchers() {
    const switchers = document.querySelectorAll('[data-theme-switcher]');
    
    switchers.forEach(switcher => {
      switcher.addEventListener('click', (e) => {
        const targetTheme = switcher.dataset.theme;
        if (targetTheme) {
          this.switchToTheme(targetTheme);
        } else {
          this.toggleTheme();
        }
      });

      this.updateSwitcherState(switcher);
    });
  }

  applyTheme(themeName) {
    if (!this.themes[themeName]) {
      console.warn(`Theme "${themeName}" not found. Using default.`);
      themeName = 'light';
    }

    // Preload the new theme before switching to prevent flash
    const newThemeLink = document.createElement('link');
    newThemeLink.rel = 'stylesheet';
    newThemeLink.href = `css/paper-fu-theme-${themeName}.css`;
    
    // Wait for the new theme to load
    newThemeLink.onload = () => {
      // Remove old theme link
      if (this.themeLink && this.themeLink.parentNode) {
        this.themeLink.parentNode.removeChild(this.themeLink);
      }
      
      // Set new theme link as current
      this.themeLink = newThemeLink;
      this.themeLink.id = 'theme-stylesheet';
      
      // Update data attributes
      this.currentTheme = themeName;
      document.body.dataset.theme = themeName;
      document.documentElement.dataset.theme = themeName;
      
      // Save preference
      this.saveTheme(themeName);

      // Update all UI elements
      this.updateAllUI();

      // Dispatch custom event
      document.dispatchEvent(new CustomEvent('themeChanged', {
        detail: { 
          theme: themeName,
          themeData: this.themes[themeName]
        }
      }));
    };
    
    // Add new theme link to head
    document.head.appendChild(newThemeLink);
  }

  switchToTheme(themeName) {
    if (themeName === this.currentTheme) return;
    
    // Add transition class for smooth switching
    document.body.classList.add('theme-transitioning');
    
    // Apply new theme
    this.applyTheme(themeName);
    
    // Remove transition class after animation
    setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 400);
  }

  toggleTheme() {
    const themeKeys = Object.keys(this.themes);
    const currentIndex = themeKeys.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    this.switchToTheme(themeKeys[nextIndex]);
  }

  updateAllUI() {
    // Update theme selector triggers
    document.querySelectorAll('.pf-theme-trigger').forEach(trigger => {
      const currentThemeData = this.themes[this.currentTheme];
      const icon = trigger.querySelector('.pf-theme-icon');
      const label = trigger.querySelector('.pf-theme-label');
      
      if (icon) icon.textContent = currentThemeData.icon;
      if (label) label.textContent = currentThemeData.name;
    });
    
    // Update theme options
    document.querySelectorAll('.pf-theme-option').forEach(option => {
      const themeId = option.dataset.theme;
      if (themeId === this.currentTheme) {
        option.classList.add('active');
      } else {
        option.classList.remove('active');
      }
    });
    
    // Update simple switchers
    document.querySelectorAll('[data-theme-switcher]').forEach(switcher => {
      this.updateSwitcherState(switcher);
    });
  }

  updateSwitcherState(switcher) {
    const targetTheme = switcher.dataset.theme;
    
    if (targetTheme) {
      if (targetTheme === this.currentTheme) {
        switcher.classList.add('active');
        switcher.setAttribute('aria-pressed', 'true');
      } else {
        switcher.classList.remove('active');
        switcher.setAttribute('aria-pressed', 'false');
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
    window.paperFuThemeSwitcher = new PaperFuThemeSwitcher();
  });
} else {
  window.paperFuThemeSwitcher = new PaperFuThemeSwitcher();
}

// Add smooth theme transition styles
const style = document.createElement('style');
style.textContent = `
  body.theme-transitioning {
    transition: background-color 0.4s ease, color 0.4s ease;
  }
  
  body.theme-transitioning * {
    transition: background-color 0.4s ease, color 0.4s ease, border-color 0.4s ease !important;
  }
`;
document.head.appendChild(style);