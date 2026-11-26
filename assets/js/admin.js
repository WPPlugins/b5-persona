(function(){'use strict';var i18n=window.wp&&window.wp.i18n?window.wp.i18n:{};var __=i18n.__||function(t){return t;};
function fallbackCopy(text) {
        var helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        try {
            document.execCommand('copy');
        } catch (error) {
            // Ignore: nothing else we can do without clipboard access.
        }
        document.body.removeChild(helper);
    }

function showCopied(button) {
        var label = button.querySelector('span');
        if (!label) {
            return;
        }

        var original = label.textContent;
        label.textContent = button.getAttribute('data-copied-label') || original;
        button.classList.add('is-copied');

        window.setTimeout(function () {
            label.textContent = original;
            button.classList.remove('is-copied');
        }, 1800);
    }

function initDisplayAppearance() {
        var form = document.querySelector('.b5tools-display-form');
        var schemeRow = form ? form.querySelector('.b5tools-set-row--scheme') : null;
        if (!form || !schemeRow) {
            return;
        }

        function syncSchemeControl() {
            var selected = form.querySelector('input[name="b5tools_wp_style_source"]:checked');
            var followsTheme = !!selected && selected.value === 'wp-theme';
            schemeRow.classList.toggle('is-context-disabled', followsTheme);
            schemeRow.setAttribute('aria-disabled', followsTheme ? 'true' : 'false');
            schemeRow.querySelectorAll('input[name="b5tools_wp_scheme"]').forEach(function (input) {
                input.disabled = followsTheme || input.getAttribute('data-b5tools-plan-disabled') === '1';
            });
            var preview = form.querySelector('[data-b5tools-display-preview]');
            var scheme = form.querySelector('input[name="b5tools_wp_scheme"]:checked');
            if (preview) {
                var appearance = !followsTheme && scheme ? scheme.value : 'light';
                preview.setAttribute('data-preview-scheme', appearance);
                var imageUrl = preview.getAttribute('data-preview-' + appearance);
                if (imageUrl) form.querySelectorAll('.b5tools-assessment-summary img').forEach(function (image) { image.src = image.getAttribute('data-clean-' + appearance) || imageUrl; });
                form.querySelectorAll('.b5tools-assessment-summary source').forEach(function (source) {
                    var mobileUrl = source.getAttribute('data-clean-' + appearance);
                    if (mobileUrl) source.srcset = mobileUrl;
                });
            }
        }

        form.addEventListener('change', function (event) {
            if (event.target && event.target.matches('input[name="b5tools_wp_style_source"], input[name="b5tools_wp_scheme"]')) {
                syncSchemeControl();
            }
        });
        syncSchemeControl();
    }

function initCleanPreview() {
        var section = document.querySelector('.b5tools-assessment-summary');
        var viewer = section ? section.querySelector('.b5tools-clean-viewer') : null;
        if (!viewer) return;
        var opener;
        var previousOverflow;
        section.querySelectorAll('[data-open-clean-preview]').forEach(function (button) {
            button.addEventListener('click', function () {
                opener = button;
                previousOverflow = document.body.style.overflow;
                viewer.showModal();
                viewer.querySelector('.b5tools-clean-viewport').scrollTop = 0;
                document.body.style.overflow = 'hidden';
                viewer.querySelector('[data-close-clean-preview]').focus();
            });
        });
        viewer.querySelector('[data-close-clean-preview]').addEventListener('click', function () { viewer.close(); });
        viewer.addEventListener('close', function () {
            document.body.style.overflow = previousOverflow;
            if (opener) opener.focus();
        });
        viewer.addEventListener('click', function (event) {
            if (event.target !== viewer) return;
            var bounds = viewer.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
        });
    }

function initDisconnectConfirmation() {
        var dialog = document.querySelector('[data-b5tools-disconnect-dialog]');
        var confirmButton = dialog ? dialog.querySelector('[data-b5tools-dialog-confirm]') : null;
        var cancelButton = dialog ? dialog.querySelector('[data-b5tools-dialog-cancel]') : null;
        var pendingForm = null;
        var previousFocus = null;

        if (!dialog || !confirmButton || !cancelButton) {
            return;
        }

        function focusableElements() {
            return Array.prototype.slice.call(dialog.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        }

        function closeDialog() {
            dialog.hidden = true;
            document.body.classList.remove('b5tools-dialog-open');
            pendingForm = null;
            if (previousFocus && typeof previousFocus.focus === 'function') {
                previousFocus.focus();
            }
            previousFocus = null;
        }

        function openDialog(form) {
            pendingForm = form;
            previousFocus = document.activeElement;
            dialog.hidden = false;
            document.body.classList.add('b5tools-dialog-open');
            cancelButton.focus();
        }

        document.querySelectorAll('.b5tools-confirm-disconnect').forEach(function (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();
                openDialog(form);
            });
        });

        dialog.querySelectorAll('[data-b5tools-dialog-close]').forEach(function (button) {
            button.addEventListener('click', closeDialog);
        });

        confirmButton.addEventListener('click', function () {
            var form = pendingForm;
            if (!form) {
                closeDialog();
                return;
            }
            dialog.hidden = true;
            document.body.classList.remove('b5tools-dialog-open');
            pendingForm = null;
            HTMLFormElement.prototype.submit.call(form);
        });

        dialog.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeDialog();
                return;
            }

            if (event.key !== 'Tab') {
                return;
            }

            var focusable = focusableElements();
            if (focusable.length === 0) {
                event.preventDefault();
                return;
            }
            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }
    document.addEventListener('click', function (event) {
        var button = event.target.closest ? event.target.closest('.b5tools-copy') : null;
        if (button) {
            var text = button.getAttribute('data-copy') || '';
            if (text === '') {
                return;
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).catch(function () {
                    fallbackCopy(text);
                });
            } else {
                fallbackCopy(text);
            }

            showCopied(button);
            return;
        }

    });


initDisplayAppearance();initCleanPreview();initDisconnectConfirmation();
})();
