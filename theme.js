(() => {
    const storageKey = 'portfolio.homeTheme.christmas';
    const classic = 'classic';
    const christmas = 'christmas';
    let enabled = true;

    try { enabled = localStorage.getItem(storageKey) !== classic; } catch { /* Storage can be disabled. */ }

    function apply() {
        document.documentElement.dataset.homeTheme = enabled ? christmas : classic;
    }

    apply();

    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.getElementById('home-theme-toggle');
        document.getElementById('year').textContent = new Date().getFullYear();

        function render() {
            apply();
            toggle.setAttribute('aria-checked', String(enabled));
        }

        render();
        toggle.disabled = false;
        toggle.addEventListener('click', () => {
            enabled = !enabled;
            render();
            try { localStorage.setItem(storageKey, document.documentElement.dataset.homeTheme); } catch { /* Keep the selection for this visit. */ }
        });

        window.addEventListener('storage', event => {
            if (event.key !== storageKey && event.key !== null) return;
            enabled = event.newValue !== classic;
            render();
        });
    });
})();
