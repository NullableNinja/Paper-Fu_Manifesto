/**
 * Paper-Fu Layer Depth Controller
 * Dynamically adjusts the depth/intensity of layering effects
 */

class LayerController {
  constructor() {
    this.minDepth = 0.5;
    this.maxDepth = 2.0;
    this.currentDepth = 1.0;
    this.step = 0.1;
    this.init();
  }

  init() {
    // Set initial depth
    this.setDepth(this.currentDepth);

    // Setup controls
    this.setupControls();

    // Listen for custom events
    document.addEventListener('layerDepthChange', (e) => {
      this.setDepth(e.detail.depth);
    });
  }

  setupControls() {
    // Find all layer control elements
    const increaseButtons = document.querySelectorAll('[data-layer-increase]');
    const decreaseButtons = document.querySelectorAll('[data-layer-decrease]');
    const resetButtons = document.querySelectorAll('[data-layer-reset]');
    const sliders = document.querySelectorAll('[data-layer-slider]');

    increaseButtons.forEach(btn => {
      btn.addEventListener('click', () => this.increaseDepth());
    });

    decreaseButtons.forEach(btn => {
      btn.addEventListener('click', () => this.decreaseDepth());
    });

    resetButtons.forEach(btn => {
      btn.addEventListener('click', () => this.resetDepth());
    });

    sliders.forEach(slider => {
      slider.min = this.minDepth;
      slider.max = this.maxDepth;
      slider.step = this.step;
      slider.value = this.currentDepth;

      slider.addEventListener('input', (e) => {
        this.setDepth(parseFloat(e.target.value));
      });
    });

    // Update all controls
    this.updateControls();
  }

  setDepth(depth) {
    // Clamp value
    depth = Math.max(this.minDepth, Math.min(this.maxDepth, depth));
    this.currentDepth = depth;

    // Update CSS custom property
    document.documentElement.style.setProperty('--pf-layer-depth', depth);

    // Update shadow intensities for all shadow levels
    this.updateShadows(depth);

    // Update controls
    this.updateControls();

    // Dispatch event
    document.dispatchEvent(new CustomEvent('layerDepthChanged', {
      detail: { depth: depth }
    }));
  }

  updateShadows(depth) {
    console.log('🔧 Layer Controller: Updating shadows with depth:', depth);
    
    // Get current theme's base shadow color or use default
    const computedStyle = getComputedStyle(document.documentElement);
    const currentShadowColor = computedStyle.getPropertyValue('--pf-shadow-color').trim();
    
    console.log('🎨 Current shadow color:', currentShadowColor);
    
    // Extract rgba values if present, otherwise use default
    let r = 0, g = 0, b = 0, baseAlpha = 0.08;
    
    const rgbaMatch = currentShadowColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (rgbaMatch) {
      r = parseInt(rgbaMatch[1]);
      g = parseInt(rgbaMatch[2]);
      b = parseInt(rgbaMatch[3]);
      baseAlpha = rgbaMatch[4] ? parseFloat(rgbaMatch[4]) : 0.08;
      console.log('✅ Parsed RGBA:', { r, g, b, baseAlpha });
    } else {
      console.warn('⚠️ Could not parse shadow color, using defaults');
    }

    // Apply depth multiplier to shadow opacity
    const adjustedAlpha = baseAlpha * depth;
    const adjustedAlphaStrong = Math.min(baseAlpha * 1.5 * depth, 1);

    console.log('📊 Adjusted alphas:', { adjustedAlpha, adjustedAlphaStrong });

    // Update shadow colors with adjusted opacity
    const newShadowColor = `rgba(${r}, ${g}, ${b}, ${adjustedAlpha})`;
    const newShadowColorStrong = `rgba(${r}, ${g}, ${b}, ${adjustedAlphaStrong})`;
    
    document.documentElement.style.setProperty('--pf-shadow-color', newShadowColor);
    document.documentElement.style.setProperty('--pf-shadow-color-strong', newShadowColorStrong);
    
    console.log('✨ Applied new shadow colors:', { newShadowColor, newShadowColorStrong });
    
    // Also update the layer depth multiplier for shadow calculations
    document.documentElement.style.setProperty('--pf-layer-depth', depth);
    
    // Force a repaint by toggling a class
    document.body.classList.add('pf-shadows-updating');
    requestAnimationFrame(() => {
      document.body.classList.remove('pf-shadows-updating');
    });
  }

  increaseDepth() {
    this.setDepth(this.currentDepth + this.step);
  }

  decreaseDepth() {
    this.setDepth(this.currentDepth - this.step);
  }

  resetDepth() {
    this.setDepth(1.0);
  }

  updateControls() {
    // Update sliders
    const sliders = document.querySelectorAll('[data-layer-slider]');
    sliders.forEach(slider => {
      slider.value = this.currentDepth;
    });

    // Update value displays
    const displays = document.querySelectorAll('[data-layer-value]');
    displays.forEach(display => {
      display.textContent = this.currentDepth.toFixed(1);
    });

    // Update button states
    const increaseButtons = document.querySelectorAll('[data-layer-increase]');
    const decreaseButtons = document.querySelectorAll('[data-layer-decrease]');

    increaseButtons.forEach(btn => {
      btn.disabled = this.currentDepth >= this.maxDepth;
    });

    decreaseButtons.forEach(btn => {
      btn.disabled = this.currentDepth <= this.minDepth;
    });

    // Update percentage display
    const percentage = Math.round((this.currentDepth / this.maxDepth) * 100);
    const percentDisplays = document.querySelectorAll('[data-layer-percentage]');
    percentDisplays.forEach(display => {
      display.textContent = `${percentage}%`;
    });
  }

  getCurrentDepth() {
    return this.currentDepth;
  }

  getDepthInfo() {
    return {
      current: this.currentDepth,
      min: this.minDepth,
      max: this.maxDepth,
      percentage: Math.round((this.currentDepth / this.maxDepth) * 100)
    };
  }
}

// Initialize layer controller when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.layerController = new LayerController();
  });
} else {
  window.layerController = new LayerController();
}