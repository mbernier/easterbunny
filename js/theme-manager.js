/**
 * EggDrop Theme Manager
 * Handles light / dark / system theme switching with persistence.
 */

class ThemeManager {
  constructor() {
    this.STORAGE_KEY = 'eggdrop-theme';
    this.currentTheme = this.getStoredTheme() || 'system';
    this.applyTheme(this.currentTheme);
    this.initializeToggle();
    this.listenForSystemChanges();
  }

  getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  getStoredTheme() {
    try {
      return localStorage.getItem(this.STORAGE_KEY);
    } catch {
      return null;
    }
  }

  applyTheme(theme) {
    this.currentTheme = theme;

    if (theme === 'system') {
      document.documentElement.removeAttribute('data-theme');
      try { localStorage.removeItem(this.STORAGE_KEY); } catch { /* noop */ }
    } else {
      document.documentElement.setAttribute('data-theme', theme);
      try { localStorage.setItem(this.STORAGE_KEY, theme); } catch { /* noop */ }
    }

    this.updateToggleUI();
  }

  initializeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', (e) => {
      const option = e.target.closest('.theme-toggle-option');
      if (option && option.dataset.theme) {
        this.applyTheme(option.dataset.theme);
      }
    });
  }

  updateToggleUI() {
    const options = document.querySelectorAll('.theme-toggle-option');
    options.forEach((option) => {
      const isActive = option.dataset.theme === this.currentTheme;
      option.classList.toggle('active', isActive);
      option.setAttribute('aria-checked', String(isActive));
    });
  }

  listenForSystemChanges() {
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', () => {
        if (this.currentTheme === 'system') {
          // Re-trigger any JS that reads the effective theme
          this.updateToggleUI();
        }
      });
  }

  /** Returns the effective visual theme ('light' or 'dark') */
  getEffectiveTheme() {
    if (this.currentTheme === 'system') {
      return this.getSystemTheme();
    }
    return this.currentTheme;
  }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new ThemeManager());
} else {
  new ThemeManager();
}
