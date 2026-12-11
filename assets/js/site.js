/*
 * Shared behaviour for every page.
 *
 * 1. Inserts the shared header and footer: any element with
 *    data-include="includes/header.html" is replaced by that file.
 *    Edit includes/header.html or includes/footer.html once and every page updates.
 * 2. Highlights the current page in the menu.
 * 3. Keeps the copyright year current.
 *
 * Note: browsers only allow this when the site is served over http(s), for example
 * on GitHub Pages or a local preview server. It won't work from a file:// URL.
 */
(() => {
    'use strict';

    async function loadIncludes() {
        const slots = document.querySelectorAll('[data-include]');

        await Promise.all(Array.from(slots, async (slot) => {
            const url = slot.getAttribute('data-include');
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                slot.outerHTML = await response.text();
            } catch (error) {
                console.error(`Could not load ${url}:`, error);
            }
        }));
    }

    function pageName(path) {
        const file = path.split('/').pop() || 'index.html';
        return file.replace(/\.html$/, '');
    }

    function markCurrentPage() {
        const current = pageName(window.location.pathname);
        document.querySelectorAll('.site-nav a').forEach((link) => {
            if (pageName(link.getAttribute('href')) === current) {
                link.setAttribute('aria-current', 'page');
            }
        });
    }

    function updateYear() {
        const year = String(new Date().getFullYear());
        document.querySelectorAll('[data-year]').forEach((element) => {
            element.textContent = year;
        });
    }

    loadIncludes().then(() => {
        markCurrentPage();
        updateYear();
    });
})();
