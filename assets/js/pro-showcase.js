(function () {
    'use strict';
    const showcase = document.querySelector('.pro-showcase');
    if (!showcase) return;
    const __ = window.wp && window.wp.i18n ? window.wp.i18n.__ : text => text;
    const titles = {
        report: __('Pro report', 'b5-persona'),
        analytics: __('Pro insights', 'b5-persona'),
        offer: __('Result-specific next steps', 'b5-persona'),
        followup: __('Follow-up with Pro', 'b5-persona'),
        layouts: __('Assessment layouts', 'b5-persona'),
    };
    const viewer = showcase.querySelector('.feature-viewer');
    let opener;
    let previousOverflow;
    showcase.querySelectorAll('[data-open-preview]').forEach(button => {
        button.addEventListener('click', () => {
            const type = button.dataset.openPreview;
            const template = document.getElementById(`preview-${type}`);
            if (!template || !titles[type]) return;
            opener = button;
            viewer.querySelector('h2').textContent = titles[type];
            viewer.querySelector('.feature-body').replaceChildren(template.content.cloneNode(true));
            previousOverflow = document.body.style.overflow;
            viewer.showModal();
            viewer.scrollTop = 0;
            document.body.style.overflow = 'hidden';
            viewer.querySelector('[data-close-preview]').focus();
        });
    });
    viewer.querySelector('[data-close-preview]').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        const button = event.target.closest('button[data-report-view]');
        if (!button) return;
        const reader = button.closest('.pro-report-reader');
        reader.dataset.reportView = button.dataset.reportView;
        reader.querySelectorAll('button[data-report-view]').forEach(candidate => {
            candidate.setAttribute('aria-pressed', String(candidate === button));
        });
        const viewport = reader.querySelector('.pro-report-viewport');
        viewport.scrollTop = 0;
        viewport.scrollLeft = 0;
    });
    viewer.addEventListener('close', () => {
        document.body.style.overflow = previousOverflow;
        opener?.focus();
    });
    viewer.addEventListener('click', event => {
        if (event.target !== viewer) return;
        const rect = viewer.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
    });
    showcase.querySelectorAll('button[data-pro-scheme]').forEach(button => {
        button.addEventListener('click', () => {
            showcase.dataset.proScheme = button.dataset.proScheme;
            showcase.querySelectorAll('button[data-pro-scheme]').forEach(candidate => {
                candidate.setAttribute('aria-pressed', String(candidate === button));
            });
        });
    });
})();
