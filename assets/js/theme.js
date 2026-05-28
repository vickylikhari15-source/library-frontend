// Theme Management Module
// Handles dark/light mode toggle and persistence

(function() {
    'use strict';

    const THEME_KEY = 'library_theme';
    const DARK_CLASS = 'dark';

    window.ThemeManager = {
        // Initialize theme
        init: function() {
            this.loadSavedTheme();
            this.setupToggleButton();
            this.watchSystemTheme();
        },

        // Load saved theme from localStorage
        loadSavedTheme: function() {
            const savedTheme = localStorage.getItem(THEME_KEY);
            
            if (savedTheme === 'dark') {
                this.enableDarkMode();
            } else if (savedTheme === 'light') {
                this.enableLightMode();
            } else {
                // Check system preference
                if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    this.enableDarkMode();
                } else {
                    this.enableLightMode();
                }
            }
        },

        // Enable dark mode
        enableDarkMode: function() {
            document.body.classList.add(DARK_CLASS);
            localStorage.setItem(THEME_KEY, 'dark');
            this.updateToggleIcon('dark');
            this.dispatchThemeEvent('dark');
        },

        // Enable light mode
        enableLightMode: function() {
            document.body.classList.remove(DARK_CLASS);
            localStorage.setItem(THEME_KEY, 'light');
            this.updateToggleIcon('light');
            this.dispatchThemeEvent('light');
        },

        // Toggle between dark and light modes
        toggleTheme: function() {
            if (document.body.classList.contains(DARK_CLASS)) {
                this.enableLightMode();
            } else {
                this.enableDarkMode();
            }
        },

        // Update toggle button icon
        updateToggleIcon: function(theme) {
            const toggleBtn = document.getElementById('theme-toggle-btn');
            if (!toggleBtn) return;

            const icon = toggleBtn.querySelector('i');
            if (icon) {
                if (theme === 'dark') {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            }
        },

        // Setup theme toggle button
        setupToggleButton: function() {
            const checkInterval = setInterval(() => {
                const toggleBtn = document.getElementById('theme-toggle-btn');
                if (toggleBtn) {
                    clearInterval(checkInterval);
                    toggleBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        this.toggleTheme();
                    });
                }
            }, 100);
        },

        // Watch for system theme changes
        watchSystemTheme: function() {
            if (window.matchMedia) {
                window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                    // Only apply if user hasn't manually set a preference
                    if (!localStorage.getItem(THEME_KEY)) {
                        if (e.matches) {
                            this.enableDarkMode();
                        } else {
                            this.enableLightMode();
                        }
                    }
                });
            }
        },

        // Dispatch custom event when theme changes
        dispatchThemeEvent: function(theme) {
            const event = new CustomEvent('themeChanged', { detail: { theme: theme } });
            document.dispatchEvent(event);
        },

        // Get current theme
        getCurrentTheme: function() {
            return document.body.classList.contains(DARK_CLASS) ? 'dark' : 'light';
        }
    };

    // Initialize theme manager
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
    } else {
        ThemeManager.init();
    }
})();