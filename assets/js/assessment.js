(function () {
    'use strict';

    // Each embed owns its translator. Mixed English/Arabic embeds do not mutate
    // WordPress's shared wp.i18n domain or another embed's asynchronous callbacks.
    function runInstance(container) {
    var locale = container.getAttribute('data-locale') === 'ar' ? 'ar' : 'en';
    var settings = window.B5ToolsWP || {};
    if (settings.personalityCharacters && Object.keys(settings.personalityCharacters).length) {
        container.classList.add('b5tools-personality-portraits');
    }
    var i18n = window.wp && window.wp.i18n ? window.wp.i18n : {};
    var messages = locale === 'ar' ? (window.B5ToolsVisitorI18n || {}) : {};
    var __ = function (text) { return messages[text] ? messages[text][0] : text; };
    var _n = function (single, plural, count) {
        var n = Number(count);
        var index = n === 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : n % 100 >= 3 && n % 100 <= 10 ? 3 : n % 100 >= 11 && n % 100 <= 99 ? 4 : 5;
        return messages[single] ? messages[single][index] || messages[single][0] : (n === 1 ? single : plural);
    };
    var sprintf = typeof i18n.sprintf === 'function' ? i18n.sprintf : function (template) {
        var values = Array.prototype.slice.call(arguments, 1);
        var index = 0;
        return String(template).replace(/%(?:\d+\$)?[dfs]/g, function () {
            var value = values[index];
            index += 1;
            return value;
        });
    };
    var DEFAULT_QUESTIONS_PER_PAGE = 5;
    var fallbackLikert = [
        { score: 1, label: __('Not at all', 'b5-persona') },
        { score: 2, label: __('A little', 'b5-persona') },
        { score: 3, label: __('Somewhat', 'b5-persona') },
        { score: 4, label: __('Quite a bit', 'b5-persona') },
        { score: 5, label: __('Very much', 'b5-persona') }
    ];
    var visitorErrors = {
        assessment_unavailable: __('The assessment is temporarily unavailable. Please try again shortly.', 'b5-persona'),
        answers_incomplete: __('Please answer every statement before viewing your result.', 'b5-persona'),
        answers_invalid: __('We couldn’t read your answers. Please review them and try again.', 'b5-persona'),
        rate_limited: __('Please wait a moment before trying again.', 'b5-persona'),
        session_expired: __('This page has expired. Reload it, then try again.', 'b5-persona')
    };

    var extensions = window.B5ToolsPro ? window.B5ToolsPro({settings: settings, locale: locale, __: __, _n: _n, sprintf: sprintf, fallbackLikert: fallbackLikert, DEFAULT_QUESTIONS_PER_PAGE: DEFAULT_QUESTIONS_PER_PAGE, shared: {post,errorMessage,clear,cssEscape,uid,safeJsonParse,storageAvailable,prefersReducedMotion,validThemeStyleValue,setThemeButtonToken,applyThemeButtonTokens,button,svgIcon,uiIcon,renderError,renderBranding,assessmentData,readVisitorId,createState,saveState,loadSavedState,clearSavedState,trackEvent,answeredCount,questionsPerPage,pageCount,currentItems,currentPageComplete,isComplete,durationSeconds,buildPayloadAnswers,likertLabel,commitAnswer,restoreFromSaved,renderResumePrompt,renderProgress,renderForm,textElement,resultPresentation,resultLabels,resultActions,resultArchetypeCopy,clamp01,formatTemplate,downloadBlob,shareCardColor,shareCardRgb,shareCardRgba,shareCardTextColor,shareCardLines,drawShareCardLines,dataUrlBlob,shareCardBlob,shareResultFileName,resultShareSummary,legacyCopyShareText,copyShareText,resultIconButton,appendResultSharing,reportCompletedResult,resetAssessment,safeHttpUrl,typeGuideUrl,appendTypeGuideLink,init,readyFonts}}) : {};

    function post(action, data) {
        var body = new URLSearchParams();
        body.set('action', action);
        body.set('nonce', settings.nonce || '');
        body.set('locale', locale);

        Object.keys(data || {}).forEach(function (key) {
            if (data[key] !== undefined && data[key] !== null) {
                body.set(key, data[key]);
            }
        });

        return fetch(settings.ajaxUrl, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
            },
            body: body.toString()
        }).then(function (response) {
            return response.json().then(function (payload) {
                if (!response.ok || !payload || !payload.success) {
                    var failure = new Error(errorMessage(payload && payload.data, response.status, action));
                    if (response.status === 403 && payload === -1) {
                        failure.message = visitorErrors.session_expired;
                    }
                    failure.b5toolsVisitorError = true;
                    throw failure;
                }

                return payload.data;
            });
        }).catch(function (error) {
            if (error && error.b5toolsVisitorError) { throw error; }
            // Fetch failures and JSON/HTML parser messages are browser diagnostics.
            throw new Error(visitorErrors.assessment_unavailable);
        });
    }

    function errorMessage(data, status, action) {
        var code = data && data.error && data.error.code;
        if (Object.prototype.hasOwnProperty.call(visitorErrors, code)) { return visitorErrors[code]; }
        // These validation messages are generated locally by WordPress, not the API.
        if (data && (data.message === 'Invalid answers payload.' || data.message === 'No valid answers were submitted.' || data.message === __('Invalid answers payload.', 'b5-persona') || data.message === __('No valid answers were submitted.', 'b5-persona'))) {
            return visitorErrors.answers_invalid;
        }
        // Lead form validation is authored locally in Pro, including the site's
        // required field labels. It does not come from the scoring service.
        if (action === 'b5tools_save_lead' && status === 400 && data && typeof data.message === 'string' && data.message !== __('Invalid lead result payload.', 'b5tools-wp-pro') && data.message !== __('The lead result summary was invalid.', 'b5tools-wp-pro')) {
            return __(data.message, 'b5tools-wp-pro');
        }
        return visitorErrors.assessment_unavailable;
    }

    function clear(element) {
        var environmentNotice = null;

        if (
            element
            && element.firstElementChild
            && element.firstElementChild.classList.contains('b5tools-environment-notice')
        ) {
            environmentNotice = element.firstElementChild;
        }

        while (element.firstChild) {
            element.removeChild(element.firstChild);
        }

        if (environmentNotice) {
            element.appendChild(environmentNotice);
        }
    }

    function cssEscape(value) {
        if (window.CSS && typeof window.CSS.escape === 'function') {
            return window.CSS.escape(value);
        }

        return String(value).replace(/"/g, '\\"');
    }

    function uid() {
        return 'b5t-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    }

    function safeJsonParse(value) {
        try {
            return value ? JSON.parse(value) : null;
        } catch (error) {
            return null;
        }
    }

    function storageAvailable() {
        try {
            var key = '__b5tools_test__';
            window.localStorage.setItem(key, key);
            window.localStorage.removeItem(key);
            return true;
        } catch (error) {
            return false;
        }
    }

    function prefersReducedMotion() {
        return window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function validThemeStyleValue(value) {
        return Boolean(value) && value !== 'normal' && value !== 'auto';
    }

    function setThemeButtonToken(container, name, value) {
        if (validThemeStyleValue(value)) {
            container.style.setProperty(name, value);
        }
    }

    function applyThemeButtonTokens(container, styleSource) {
        if (styleSource !== 'wp-theme' || !document.body || !window.getComputedStyle) {
            return;
        }

        var probe = document.createElement('button');
        var baseline = document.createElement('button');
        var hiddenStyle = 'position:absolute;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;white-space:nowrap;';
        probe.type = 'button';
        baseline.type = 'button';
        probe.className = 'wp-element-button';
        probe.textContent = 'B5Tools';
        baseline.textContent = 'B5Tools';
        probe.setAttribute('style', hiddenStyle);
        baseline.setAttribute('style', hiddenStyle);
        document.body.appendChild(probe);
        document.body.appendChild(baseline);

        var themed = window.getComputedStyle(probe);
        var plain = window.getComputedStyle(baseline);
        var hasThemeButtonStyle = themed.backgroundColor !== plain.backgroundColor ||
            themed.color !== plain.color ||
            themed.borderTopLeftRadius !== plain.borderTopLeftRadius ||
            themed.paddingTop !== plain.paddingTop ||
            themed.fontSize !== plain.fontSize ||
            themed.fontWeight !== plain.fontWeight ||
            themed.borderTopColor !== plain.borderTopColor ||
            themed.borderTopWidth !== plain.borderTopWidth;

        if (hasThemeButtonStyle) {
            setThemeButtonToken(container, '--b5tools-theme-button-background', themed.backgroundColor);
            setThemeButtonToken(container, '--b5tools-theme-button-color', themed.color);
            setThemeButtonToken(container, '--b5tools-theme-button-border-color', themed.borderTopColor);
            setThemeButtonToken(container, '--b5tools-theme-button-border-style', themed.borderTopStyle);
            setThemeButtonToken(container, '--b5tools-theme-button-border-width', themed.borderTopWidth);
            setThemeButtonToken(container, '--b5tools-theme-button-radius', themed.borderTopLeftRadius);
            setThemeButtonToken(container, '--b5tools-theme-button-padding', themed.paddingTop + ' ' + themed.paddingRight + ' ' + themed.paddingBottom + ' ' + themed.paddingLeft);
            setThemeButtonToken(container, '--b5tools-theme-button-font-size', themed.fontSize);
            setThemeButtonToken(container, '--b5tools-theme-button-font-weight', themed.fontWeight);
        }

        document.body.removeChild(probe);
        document.body.removeChild(baseline);
    }

    function button(label, className, onClick) {
        var control = document.createElement('button');
        control.type = 'button';
        control.className = className;
        control.textContent = label;
        control.addEventListener('click', onClick);
        return control;
    }

    function svgIcon(name) {
        var vector = settings.personalityCharacters && settings.personalityCharacters[name];
        if (vector) {
            var character = document.createElement('template');
            character.innerHTML = vector;
            return character.content.firstElementChild;
        }
        var paths = {
            waypoints: '<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',
            telescope: '<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/>',
            blocks: '<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/>',
            anchor: '<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>',
            zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
            refresh: '<path d="M3 2v6h6"/><path d="M21 12A9 9 0 0 0 6 5.3L3 8"/><path d="M21 22v-6h-6"/><path d="M3 12a9 9 0 0 0 15 6.7l3-2.7"/><circle cx="12" cy="12" r="1"/>',
            compass: '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>',
            diameter: '<circle cx="19" cy="19" r="2"/><circle cx="5" cy="5" r="2"/><path d="M6.48 3.66a10 10 0 0 1 13.86 13.86"/><path d="m6.41 6.41 11.18 11.18"/><path d="M3.66 6.48a10 10 0 0 0 13.86 13.86"/>'
        };

        var path = paths[name];
        if (!path) {
            return null;
        }

        var template = document.createElement('template');
        template.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + path + '</svg>';
        return template.content.firstChild;
    }

    function uiIcon(name) {
        var paths = {
            lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.6A6 6 0 1 0 7.5 11.4C8.3 12.3 8.8 13 9 14"/><path d="M9 18h6"/><path d="M10 22h4"/><path d="M10 14h4v4h-4z"/>',
            eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
            quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2h3c0 4-2 6-5 6v5z"/><path d="M14 21c3 0 7-1 7-8V5c0-1.1-.9-2-2-2h-3c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2h3c0 4-2 6-5 6v5z"/>',
            share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4"/><path d="m8.6 13.5 6.8 4"/>',
            image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
            pdf: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 15h8"/><path d="M8 18h5"/>'
        };
        var path = paths[name];
        if (!path) {
            return null;
        }

        var template = document.createElement('template');
        template.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + path + '</svg>';
        return template.content.firstChild;
    }

    function renderError(container, message, retry, retryLabel, hint) {
        clear(container);

        var publicMessage = Object.keys(visitorErrors).some(function (code) { return visitorErrors[code] === message; });
        var localMessage = message === __('The result could not be displayed.', 'b5-persona') || message === __('Result history is not active for this site right now.', 'b5-persona');
        if (!publicMessage && !localMessage) { message = visitorErrors.assessment_unavailable; publicMessage = true; }
        // Configuration may fail before createState applies the shortcode's
        // display settings. Recovery controls still use the selected styling.
        if (!container.hasAttribute('data-b5tools-theme')) {
            var theme = container.getAttribute('data-theme') || 'clean';
            container.setAttribute('data-b5tools-theme', theme === 'dark' || theme === 'compact' ? 'clean' : theme);
            container.setAttribute('data-b5tools-style-source', container.getAttribute('data-style-source') || 'b5tools');
            container.setAttribute('data-b5tools-scheme', container.getAttribute('data-scheme') || (theme === 'dark' ? 'dark' : 'light'));
            container.setAttribute('data-b5tools-density', container.getAttribute('data-density') || (theme === 'compact' ? 'compact' : 'comfortable'));
        }
        var error = document.createElement('div');
        error.className = 'b5tools-error';
        error.setAttribute('role', 'alert');
        error.appendChild(textElement('p', 'b5tools-error__message', message));
        if (hint) { error.appendChild(textElement('p', 'b5tools-error__hint', hint)); }
        if (retry || publicMessage) {
            applyThemeButtonTokens(container, container.getAttribute('data-style-source'));
            var actions = document.createElement('div');
            actions.className = 'b5tools-actions';
            var recovery = button(retryLabel || __('Try again', 'b5-persona'), 'b5tools-submit', function () {
                if (message === visitorErrors.session_expired) { window.location.reload(); return; }
                recovery.disabled = true;
                if (retry) { retry(); }
                else if (container.getAttribute('data-b5tools-view') === 'saved-result') { initSavedResult(container); }
                else { init(container); }
            });
            if (message === visitorErrors.session_expired) { recovery.textContent = __('Reload page', 'b5-persona'); }
            actions.appendChild(recovery);
            error.appendChild(actions);
        }
        container.appendChild(error);
    }

    function renderBranding(parent, branding) {
        if (!settings.credit || settings.credit.enabled !== true || !branding) {
            return;
        }

        var wrap = document.createElement('p');
        wrap.className = 'b5tools-branding';

        if (branding.poweredBy) {
            wrap.appendChild(document.createTextNode(sprintf(
                /* translators: %s: service name. */
                __('Powered by %s', 'b5-persona'),
                branding.poweredBy
            )));
        }

        var creditUrl = branding.cta ? safeHttpUrl(branding.cta.url) : '';
        if (creditUrl && branding.cta.text) {
            var separator = document.createTextNode(' ');
            var link = document.createElement('a');
            link.href = creditUrl;
            // Normalize the current and older default copy, including cached Arabic
            // responses. Preserve any custom CTA supplied by the service.
            var defaultCtaTexts = [
                'Get your full professional profile',
                'احصل على ملفك الشخصي المهني الكامل',
                'Get your full personality profile',
                'احصل على ملفك الشخصي الكامل'
            ];
            link.textContent = defaultCtaTexts.indexOf(branding.cta.text) !== -1
                ? __('Get your full personality profile', 'b5-persona')
                : branding.cta.text;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            wrap.appendChild(separator);
            wrap.appendChild(link);
        }

        parent.appendChild(wrap);
    }

    function assessmentData(payload) {
        var data = payload && payload.data ? payload.data : null;
        return {
            items: data && Array.isArray(data.items) ? data.items : [],
            likert: data && Array.isArray(data.likert) && data.likert.length ? data.likert : fallbackLikert,
            branding: payload ? payload.branding : null
        };
    }

    function readVisitorId() {
        var key = 'b5tools:visitor';
        if (!storageAvailable()) {
            return uid();
        }

        var existing = window.localStorage.getItem(key);
        if (existing) {
            return existing;
        }

        var next = uid();
        window.localStorage.setItem(key, next);
        return next;
    }

    function createState(container, configPayload, itemsPayload) {
        var apiData = assessmentData(itemsPayload);
        var config = configPayload && configPayload.config ? configPayload.config : {};
        var apiKeyPrefix = config.apiKey && config.apiKey.prefix ? config.apiKey.prefix : 'unknown';
        var instanceId = container.getAttribute('data-instance-id') || uid();
        var mode = container.getAttribute('data-mode') || (config.display && config.display.defaultMode) || 'paged-radio';
        var theme = container.getAttribute('data-theme') || (config.display && config.display.defaultTheme) || 'clean';
        var styleSource = container.getAttribute('data-style-source') || (config.display && config.display.defaultStyleSource) || 'b5tools';
        var scheme = container.getAttribute('data-scheme') || (config.display && config.display.defaultScheme) || '';
        var density = container.getAttribute('data-density') || (config.display && config.display.defaultDensity) || '';
        var localizedConversion = settings.conversion && typeof settings.conversion === 'object'
            ? settings.conversion
            : {};
        var elementCtas = safeJsonParse(container.getAttribute('data-result-ctas'));
        var elementConversionEnabled = container.getAttribute('data-conversion-enabled') === '1';
        var elementProductsEnabled = container.getAttribute('data-products-enabled') !== '0';
        var conversion = {
            enabled: elementConversionEnabled || Boolean(localizedConversion.enabled),
            ctas: elementCtas && typeof elementCtas === 'object'
                ? elementCtas
                : (localizedConversion.ctas && typeof localizedConversion.ctas === 'object' ? localizedConversion.ctas : {}),
            products: elementProductsEnabled && localizedConversion.products && typeof localizedConversion.products === 'object'
                ? localizedConversion.products
                : {}
        };
        var leadCapture = settings.leadCapture && typeof settings.leadCapture === 'object'
            ? Object.assign({}, settings.leadCapture)
            : {};
        Object.keys(leadCapture.defaultCopy || {}).forEach(function (key) {
            leadCapture[key] = __(leadCapture.defaultCopy[key], 'b5-persona');
        });
        var savedResult = {
            loginUrl: settings.savedResult ? settings.savedResult.loginUrl : '',
            loginTitle: __('Log in to view your result', 'b5-persona'),
            loginMessage: __('This result is saved to your WordPress account.', 'b5-persona'),
            loginLabel: __('Log in', 'b5-persona'),
            disabledTitle: __('Your result is not available yet', 'b5-persona'),
            disabledMessage: __('Result history is not active for this site right now.', 'b5-persona'),
            emptyTitle: __('No saved result yet', 'b5-persona'),
            emptyMessage: __('Take the assessment while logged in, then return here to view your result.', 'b5-persona'),
            emptyLabel: __('Take the assessment', 'b5-persona')
        };
        var analytics = settings.analytics && typeof settings.analytics === 'object'
            ? settings.analytics
            : {};
        var sharing = settings.sharing && typeof settings.sharing === 'object'
            ? settings.sharing
            : {};
        var typeGuide = settings.typeGuide && typeof settings.typeGuide === 'object'
            ? settings.typeGuide
            : {};

        // Legacy themes fold into the theme/scheme/density split.
        if (theme === 'dark') {
            scheme = scheme || 'dark';
            theme = 'clean';
        }
        if (theme === 'compact') {
            density = density || 'compact';
            theme = 'clean';
        }
        scheme = scheme || 'light';
        density = density || 'comfortable';
        if (styleSource !== 'wp-theme') {
            styleSource = 'b5tools';
        }

        container.setAttribute('data-b5tools-theme', theme);
        container.setAttribute('data-b5tools-style-source', styleSource);
        container.setAttribute('data-b5tools-scheme', scheme);
        container.setAttribute('data-b5tools-density', density);
        applyThemeButtonTokens(container, styleSource);

        var storageKey = ['b5tools', window.location.host, apiKeyPrefix, instanceId].join(':');
        if (locale === 'ar') { storageKey += ':ar'; }
        var now = Date.now();

        return {
            container: container,
            locale: locale,
            config: config,
            items: apiData.items,
            likert: apiData.likert,
            branding: itemsPayload ? itemsPayload.branding : null,
            answers: {},
            currentPage: 0,
            attemptId: uid(),
            startedAt: null,
            createdAt: now,
            resultPayload: null,
            mode: mode,
            theme: theme,
            styleSource: styleSource,
            instanceId: instanceId,
            storageKey: storageKey,
            visitorId: readVisitorId(),
            isLoggedIn: Boolean(settings.isLoggedIn),
            telemetryEnabled: Boolean(config.features && config.features.telemetry),
            persistenceEnabled: Boolean(settings.persistenceEnabled) && storageAvailable(),
            registeredResultsEnabled: Boolean(settings.isLoggedIn) &&
                Boolean(settings.registeredResultsEnabled) &&
                Boolean(config.features && config.features.registeredUserPersistence),
            registeredResultBehavior: settings.registeredResultBehavior || 'show',
            conversion: conversion,
            analytics: analytics,
            sharing: {
                enabled: Boolean(sharing.enabled),
                siteName: typeof sharing.siteName === 'string' ? sharing.siteName : '',
                siteUrl: typeof sharing.siteUrl === 'string' ? sharing.siteUrl : '',
                assessmentUrl: container.getAttribute('data-empty-url') || window.location.href
            },
            typeGuide: {
                enabled: Boolean(typeGuide.enabled),
                baseUrl: typeof typeGuide.baseUrl === 'string' ? typeGuide.baseUrl : ''
            },
            leadCapture: leadCapture,
            savedResult: savedResult,
            savedResultOnly: container.getAttribute('data-b5tools-view') === 'saved-result',
            savedResultView: container.getAttribute('data-saved-result-view') || 'latest'
        };
    }

    function saveState(state) {
        if (!state.persistenceEnabled) {
            return;
        }

        window.localStorage.setItem(state.storageKey, JSON.stringify({
            attemptId: state.attemptId,
            answers: state.answers,
            currentPage: state.currentPage,
            startedAt: state.startedAt,
            createdAt: state.createdAt,
            resultPayload: state.resultPayload,
            completedAt: state.resultPayload ? Date.now() : null
        }));
    }

    function loadSavedState(state) {
        if (!state.persistenceEnabled) {
            return null;
        }

        var saved = safeJsonParse(window.localStorage.getItem(state.storageKey));
        if (!saved || typeof saved !== 'object') {
            return null;
        }

        return saved;
    }

    function clearSavedState(state) {
        if (state.persistenceEnabled) {
            window.localStorage.removeItem(state.storageKey);
        }
    }

    function trackEvent(state, eventName, meta) {
        if (!state.telemetryEnabled) {
            return;
        }

        var data = Object.assign({
            event: eventName,
            pageUrl: window.location.href,
            instanceId: state.instanceId,
            attemptId: state.attemptId,
            visitorId: state.visitorId,
            mode: state.mode,
            theme: state.theme
        }, meta || {});

        post('b5tools_event', data).catch(function () {
            // Telemetry must never block the visitor flow.
        });
    }

    function answeredCount(state) {
        return state.items.filter(function (item) {
            return typeof state.answers[item.id] === 'number';
        }).length;
    }

    function questionsPerPage(state) {
        return state.mode === 'slider' ? 1 : DEFAULT_QUESTIONS_PER_PAGE;
    }

    function pageCount(state) {
        return Math.max(1, Math.ceil(state.items.length / questionsPerPage(state)));
    }

    function currentItems(state) {
        var perPage = questionsPerPage(state);
        var start = state.currentPage * perPage;
        return state.items.slice(start, start + perPage);
    }

    function currentPageComplete(state) {
        return currentItems(state).every(function (item) {
            return typeof state.answers[item.id] === 'number';
        });
    }

    function isComplete(state) {
        return answeredCount(state) === state.items.length;
    }

    function durationSeconds(state) {
        if (!state.startedAt) {
            return 0;
        }

        return Math.max(0, Math.round((Date.now() - state.startedAt) / 1000));
    }

    function buildPayloadAnswers(state) {
        return state.items.map(function (item) {
            return {
                itemId: item.id,
                score: state.answers[item.id]
            };
        });
    }

    function likertLabel(state, score) {
        var match = state.likert.find(function (option) {
            return Number(option.score) === Number(score);
        });

        return match ? match.label : String(score);
    }

    function commitAnswer(state, item, score) {
        if (!state.startedAt) {
            state.startedAt = Date.now();
            trackEvent(state, 'assessment_started');
        }

        state.answers[item.id] = Number(score);
        state.resultPayload = null;
        saveState(state);
    }

    function likertIndexForScore(options, score) {
        if (extensions.likertIndexForScore) return extensions.likertIndexForScore.apply(null, arguments);
        return null;
    }

    function sliderPositionPercent(index, count) {
        if (extensions.sliderPositionPercent) return extensions.sliderPositionPercent.apply(null, arguments);
        return null;
    }

    function renderSliderControl(state, item) {
        if (extensions.renderSliderControl) return extensions.renderSliderControl.apply(null, arguments);
        return null;
    }

    function restoreFromSaved(state, saved) {
        state.attemptId = saved.attemptId || uid();
        state.answers = saved.answers && typeof saved.answers === 'object' ? saved.answers : {};
        state.currentPage = typeof saved.currentPage === 'number' ? saved.currentPage : 0;
        state.startedAt = saved.startedAt || null;
        state.createdAt = saved.createdAt || Date.now();
        state.resultPayload = saved.resultPayload || null;
    }

    function renderResumePrompt(state, saved) {
        var container = state.container;
        clear(container);

        var prompt = document.createElement('div');
        prompt.className = 'b5tools-resume';

        var title = document.createElement('h2');
        title.textContent = __('Resume your assessment?', 'b5-persona');
        prompt.appendChild(title);

        var copy = document.createElement('p');
        copy.textContent = __('This browser has an unfinished B5Tools assessment.', 'b5-persona');
        prompt.appendChild(copy);

        var actions = document.createElement('div');
        actions.className = 'b5tools-actions';
        actions.appendChild(button(__('Resume', 'b5-persona'), 'b5tools-submit', function () {
            restoreFromSaved(state, saved);
            trackEvent(state, 'resume_accepted', {
                answeredCount: answeredCount(state),
                pageIndex: state.currentPage,
                pageCount: pageCount(state)
            });
            renderForm(state);
        }));
        actions.appendChild(button(__('Start over', 'b5-persona'), 'b5tools-secondary', function () {
            resetAssessment(state, saved.attemptId || null);
        }));
        prompt.appendChild(actions);

        container.appendChild(prompt);
        trackEvent(state, 'resume_prompt_viewed');
    }

    function renderRegisteredResultPrompt(state, registeredResult) {
        if (extensions.renderRegisteredResultPrompt) return extensions.renderRegisteredResultPrompt.apply(null, arguments);
        return null;
    }

    var B5TOOLS_CHECK_SVG = '<svg class="b5tools-progress-check" viewBox="0 0 24 24" fill="none" '
        + 'stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" '
        + 'aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';

    function renderProgress(state, parent) {
        var progress = document.createElement('div');
        progress.className = 'b5tools-progress b5tools-progress--' + state.mode;

        var count = answeredCount(state);
        var page = state.currentPage + 1;
        var totalPages = pageCount(state);
        var totalItems = state.items.length;
        var percentage = totalItems ? Math.round((count / totalItems) * 100) : 0;
        var reduce = prefersReducedMotion();
        var prev = state.progressPrev;
        var valueText = sprintf(
            /* translators: 1: answered question count, 2: total question count. */
            __('%1$d of %2$d questions answered', 'b5-persona'),
            count,
            totalItems
        );

        var meta = document.createElement('div');
        meta.className = 'b5tools-progress-meta';
        meta.appendChild(textElement('span', 'b5tools-progress-count', sprintf(
            /* translators: 1: answered question count, 2: total question count. */
            __('%1$d of %2$d answered', 'b5-persona'),
            count,
            totalItems
        )));
        meta.appendChild(textElement('span', 'b5tools-progress-step-label', state.mode === 'slider'
            ? sprintf(
                /* translators: 1: current question number, 2: total question count. */
                __('Question %1$d / %2$d', 'b5-persona'),
                page,
                totalItems
            )
            : sprintf(
                /* translators: 1: current page number, 2: total page count. */
                __('Page %1$d / %2$d', 'b5-persona'),
                page,
                totalPages
            )));
        progress.appendChild(meta);

        if (state.mode === 'slider') {
            var track = document.createElement('div');
            track.className = 'b5tools-progress-track';
            track.setAttribute('role', 'progressbar');
            track.setAttribute('aria-valuemin', '0');
            track.setAttribute('aria-valuemax', String(totalItems));
            track.setAttribute('aria-valuenow', String(count));
            track.setAttribute('aria-valuetext', valueText);

            var startPct = (!reduce && prev) ? prev.pct : percentage;

            var fill = document.createElement('span');
            fill.className = 'b5tools-progress-fill';
            fill.style.width = startPct + '%';
            track.appendChild(fill);

            for (var tickIndex = 1; tickIndex < totalItems; tickIndex += 1) {
                var tick = document.createElement('i');
                tick.className = 'b5tools-progress-tick' + (tickIndex <= count ? ' is-lit' : '');
                tick.setAttribute('aria-hidden', 'true');
                tick.style.insetInlineStart = ((tickIndex / totalItems) * 100) + '%';
                track.appendChild(tick);
            }

            var dot = document.createElement('span');
            dot.className = 'b5tools-progress-dot';
            dot.setAttribute('aria-hidden', 'true');
            dot.style.insetInlineStart = startPct + '%';
            track.appendChild(dot);
            progress.appendChild(track);

            if (!reduce && prev && startPct !== percentage) {
                requestAnimationFrame(function () {
                    fill.style.width = percentage + '%';
                    dot.style.insetInlineStart = percentage + '%';
                });
            }
        } else {
            var steps = document.createElement('div');
            steps.className = 'b5tools-progress-steps';
            steps.setAttribute('role', 'progressbar');
            steps.setAttribute('aria-valuemin', '0');
            steps.setAttribute('aria-valuemax', String(totalItems));
            steps.setAttribute('aria-valuenow', String(count));
            steps.setAttribute('aria-valuetext', valueText);

            var ratio = totalItems ? (count / totalItems) : 0;
            var prevRatio = (!reduce && prev && totalItems) ? (prev.count / totalItems) : ratio;

            var connector = document.createElement('span');
            connector.className = 'b5tools-progress-connector';
            connector.setAttribute('aria-hidden', 'true');
            connector.style.width = 'calc((100% - 24px) * ' + prevRatio + ')';
            steps.appendChild(connector);

            var advanced = prev ? (state.currentPage > (prev.page - 1)) : false;
            var newlyDone = state.currentPage - 1;
            var pageSize = questionsPerPage(state);

            function nodePosition(nodeRatio) {
                var percentagePosition = nodeRatio * 100;
                var pixelOffset = 12 - (24 * nodeRatio);
                var operator = pixelOffset < 0 ? ' - ' : ' + ';
                return 'calc(' + percentagePosition + '%' + operator + Math.abs(pixelOffset) + 'px)';
            }

            for (var nodeIndex = 0; nodeIndex < totalPages; nodeIndex += 1) {
                var node = document.createElement('span');
                node.className = 'b5tools-progress-node';
                var pageStart = Math.min(nodeIndex * pageSize, totalItems);
                var nodeRatio = totalItems ? (pageStart / totalItems) : 0;
                node.style.insetInlineStart = nodePosition(nodeRatio);
                if (nodeIndex < state.currentPage) {
                    node.classList.add('is-done');
                    node.innerHTML = B5TOOLS_CHECK_SVG;
                    if (!reduce && advanced && nodeIndex === newlyDone) {
                        node.classList.add('is-drawing');
                    }
                } else if (nodeIndex === state.currentPage) {
                    node.classList.add('is-current');
                    node.textContent = String(nodeIndex + 1);
                } else {
                    node.textContent = String(nodeIndex + 1);
                }
                steps.appendChild(node);
            }

            var completionNode = document.createElement('span');
            completionNode.className = 'b5tools-progress-node b5tools-progress-node--completion';
            completionNode.style.insetInlineStart = nodePosition(1);
            completionNode.setAttribute('aria-hidden', 'true');
            if (isComplete(state)) {
                completionNode.classList.add('is-done');
                completionNode.innerHTML = B5TOOLS_CHECK_SVG;
            }
            steps.appendChild(completionNode);
            progress.appendChild(steps);

            if (!reduce && prev && prevRatio !== ratio) {
                requestAnimationFrame(function () {
                    connector.style.width = 'calc((100% - 24px) * ' + ratio + ')';
                });
            }
        }

        state.progressPrev = { pct: percentage, page: page, count: count };
        parent.appendChild(progress);
    }

    function renderForm(state) {
        var container = state.container;
        clear(container);

        if (!state.items.length) {
            renderError(container, __('B5Tools returned an unexpected items response.', 'b5-persona'));
            return;
        }

        container.setAttribute('data-b5tools-theme', state.theme);
        container.setAttribute('data-b5tools-style-source', state.styleSource);
        var form = document.createElement('form');
        form.className = 'b5tools-form b5tools-form--' + state.mode;

        var heading = document.createElement('div');
        heading.className = 'b5tools-header';
        var title = document.createElement('h2');
        title.textContent = __('Personality assessment', 'b5-persona');
        var subtitle = document.createElement('p');
        subtitle.textContent = __('Choose the option that best describes you right now.', 'b5-persona');
        heading.appendChild(title);
        heading.appendChild(subtitle);
        container.appendChild(heading);

        var list = document.createElement('div');
        list.className = 'b5tools-question-list';

        currentItems(state).forEach(function (item, index) {
            var absoluteIndex = state.currentPage * questionsPerPage(state) + index;
            var field = document.createElement('fieldset');
            field.className = 'b5tools-item';

            var legend = document.createElement('legend');
            legend.textContent = (absoluteIndex + 1) + '. ' + item.text;
            field.appendChild(legend);

            if (state.mode === 'slider') {
                field.appendChild(renderSliderControl(state, item));
            } else {
                var options = document.createElement('div');
                options.className = 'b5tools-options';

                state.likert.forEach(function (option) {
                    var label = document.createElement('label');
                    label.className = 'b5tools-option';

                    var input = document.createElement('input');
                    input.type = 'radio';
                    input.name = 'answer-' + item.id;
                    input.value = option.score;
                    input.checked = state.answers[item.id] === option.score;

                    var marker = document.createElement('span');
                    marker.className = 'b5tools-option-marker';
                    marker.setAttribute('aria-hidden', 'true');

                    var text = document.createElement('span');
                    text.className = 'b5tools-option-text';
                    text.textContent = option.label;

                    input.addEventListener('change', function () {
                        commitAnswer(state, item, input.value);
                        renderForm(state);
                    });

                    label.appendChild(input);
                    label.appendChild(marker);
                    label.appendChild(text);
                    options.appendChild(label);
                });

                field.appendChild(options);
            }
            list.appendChild(field);
        });

        form.appendChild(list);

        var footer = document.createElement('div');
        footer.className = 'b5tools-footer';

        var previous = button(__('Previous', 'b5-persona'), 'b5tools-secondary', function () {
            state.currentPage = Math.max(0, state.currentPage - 1);
            saveState(state);
            renderForm(state);
        });
        previous.disabled = state.currentPage === 0;
        footer.appendChild(previous);

        var actions = document.createElement('div');
        actions.className = 'b5tools-actions';
        actions.appendChild(button(__('Reset', 'b5-persona'), 'b5tools-text-button', function () {
            resetAssessment(state);
        }));

        if (state.currentPage < pageCount(state) - 1) {
            var next = button(__('Next', 'b5-persona'), 'b5tools-submit', function () {
                trackEvent(state, 'page_completed', {
                    pageIndex: state.currentPage,
                    pageCount: pageCount(state),
                    answeredCount: answeredCount(state)
                });
                state.currentPage += 1;
                saveState(state);
                renderForm(state);
            });
            next.disabled = !currentPageComplete(state);
            actions.appendChild(next);
        } else {
            var submitLabel = __('See result', 'b5-persona');
            var submit = button(submitLabel, 'b5tools-submit', function () {
                submit.disabled = true;
                submit.textContent = __('Scoring...', 'b5-persona');

                post('b5tools_score', {
                    locale: state.container.getAttribute('data-locale') || 'en',
                    answers: JSON.stringify(buildPayloadAnswers(state))
                }).then(function (scorePayload) {
                    state.resultPayload = scorePayload;
                    saveState(state);
                    var archetypeId = scorePayload && scorePayload.result && scorePayload.result.primary
                        ? scorePayload.result.primary.id
                        : undefined;
                    trackEvent(state, 'assessment_completed', {
                        pageIndex: state.currentPage,
                        pageCount: pageCount(state),
                        answeredCount: answeredCount(state),
                        durationSeconds: durationSeconds(state),
                        archetypeId: archetypeId
                    });
                    reportCompletedResult(state, scorePayload).then(function (completion) {
                        if (completion && completion.saved) {
                            scorePayload.savedToAccount = true;
                        }
                        renderResultOrLeadGate(state, scorePayload, false);
                    });
                }).catch(function (error) {
                    submit.disabled = false;
                    submit.textContent = submitLabel;
                    renderError(container, error.message, function () { renderForm(state); }, __('Return to answers', 'b5-persona'), __('Your answers are still here.', 'b5-persona'));
                });
            });
            submit.disabled = !isComplete(state);
            actions.appendChild(submit);
        }

        footer.appendChild(actions);
        form.appendChild(footer);

        renderBranding(form, state.branding);
        renderProgress(state, container);
        container.appendChild(form);
    }

    function textElement(tagName, className, text) {
        if (!text) {
            return null;
        }

        var element = document.createElement(tagName);
        if (className) {
            element.className = className;
        }
        element.textContent = text;
        return element;
    }

    function resultPresentation(state) {
        var presentation = state.config && state.config.resultPresentation;
        return presentation && typeof presentation === 'object' ? presentation : {};
    }

    function resultLabels(state) {
        var labels = resultPresentation(state).labels;
        return labels && typeof labels === 'object' ? labels : {};
    }

    function resultActions(state) {
        var actions = resultPresentation(state).actions;
        return actions && typeof actions === 'object' ? actions : {};
    }

    function resultArchetypeCopy(state, archetypeId) {
        var archetypes = resultPresentation(state).archetypes;
        if (!archetypes || typeof archetypes !== 'object') {
            return {};
        }

        var copy = archetypes[archetypeId];
        return copy && typeof copy === 'object' ? copy : {};
    }

    function resultTraitProfile(state) {
        if (extensions.resultTraitProfile) return extensions.resultTraitProfile.apply(null, arguments);
        return null;
    }

    function clamp01(value) {
        var number = Number(value);
        if (!Number.isFinite(number)) {
            return null;
        }
        return Math.max(0, Math.min(1, number));
    }

    function traitProfileData(state, result) {
        if (extensions.traitProfileData) return extensions.traitProfileData.apply(null, arguments);
        return null;
    }

    function secondaryResult(result) {
        if (extensions.secondaryResult) return extensions.secondaryResult.apply(null, arguments);
        return null;
    }

    function leadResultPayload(state, result) {
        if (extensions.leadResultPayload) return extensions.leadResultPayload.apply(null, arguments);
        return null;
    }

    function normalizedArchetypeId(value) {
        if (extensions.normalizedArchetypeId) return extensions.normalizedArchetypeId.apply(null, arguments);
        return null;
    }

    function resultCta(state, result, surface) {
        if (extensions.resultCta) return extensions.resultCta.apply(null, arguments);
        return null;
    }

    function resultProductRecommendations(state, result) {
        if (extensions.resultProductRecommendations) return extensions.resultProductRecommendations.apply(null, arguments);
        return null;
    }

    function resultBenchmark(state, result) {
        if (extensions.resultBenchmark) return extensions.resultBenchmark.apply(null, arguments);
        return null;
    }

    function resultNeedsRefresh(state, result) {
        if (extensions.resultNeedsRefresh) return extensions.resultNeedsRefresh.apply(null, arguments);
        return false;
    }

    function renderResultRefreshPrompt(state) {
        if (extensions.renderResultRefreshPrompt) return extensions.renderResultRefreshPrompt.apply(null, arguments);
        return null;
    }

    function formatTemplate(template, values) {
        return Object.keys(values).reduce(function (current, key) {
            return current.replace('{' + key + '}', String(values[key]));
        }, template);
    }

    function appendFacet(parent, label, value, modifier, iconName) {
        if (extensions.appendFacet) return extensions.appendFacet.apply(null, arguments);
        return null;
    }

    function appendTraitSpectrum(parent, item) {
        if (extensions.appendTraitSpectrum) return extensions.appendTraitSpectrum.apply(null, arguments);
        return null;
    }

    function normalizePdfText(value) {
        if (extensions.normalizePdfText) return extensions.normalizePdfText.apply(null, arguments);
        return null;
    }

    function escapePdfText(value) {
        if (extensions.escapePdfText) return extensions.escapePdfText.apply(null, arguments);
        return null;
    }

    function escapePdfUri(value) {
        if (extensions.escapePdfUri) return extensions.escapePdfUri.apply(null, arguments);
        return null;
    }

    function estimatePdfTextWidth(value, size) {
        if (extensions.estimatePdfTextWidth) return extensions.estimatePdfTextWidth.apply(null, arguments);
        return null;
    }

    function wrapPdfText(value, maxWidth, size, maxLines) {
        if (extensions.wrapPdfText) return extensions.wrapPdfText.apply(null, arguments);
        return null;
    }

    function hexToRgb(hex, fallback) {
        if (extensions.hexToRgb) return extensions.hexToRgb.apply(null, arguments);
        return null;
    }

    function mixRgb(a, b, amount) {
        if (extensions.mixRgb) return extensions.mixRgb.apply(null, arguments);
        return null;
    }

    function pdfColor(rgb, stroke) {
        if (extensions.pdfColor) return extensions.pdfColor.apply(null, arguments);
        return null;
    }

    function pdfNumber(value) {
        if (extensions.pdfNumber) return extensions.pdfNumber.apply(null, arguments);
        return null;
    }

    function createResultPdfBlob(data, design) {
        if (extensions.createResultPdfBlob) return extensions.createResultPdfBlob.apply(null, arguments);
        return null;
    }

    function downloadBlob(blob, filename) {
        var url = window.URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(function () {
            window.URL.revokeObjectURL(url);
        }, 1000);
    }

    function shareCardColor(value) {
        return /^#[0-9a-f]{6}$/i.test(String(value || '')) ? String(value) : '#24466f';
    }

    function shareCardRgb(hex) {
        return {
            r: parseInt(hex.slice(1, 3), 16),
            g: parseInt(hex.slice(3, 5), 16),
            b: parseInt(hex.slice(5, 7), 16)
        };
    }

    function shareCardRgba(rgb, alpha) {
        return 'rgba(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ', ' + alpha + ')';
    }

    function shareCardTextColor(rgb) {
        var luminance = (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
        return luminance > 0.62 ? '#171a24' : '#ffffff';
    }

    function shareCardLines(context, value, maxWidth, maxLines) {
        var words = String(value || '').trim().replace(/\s+/g, ' ').split(' ').filter(Boolean);
        var lines = [];
        var line = '';

        words.forEach(function (word) {
            var candidate = line ? line + ' ' + word : word;
            if (line && context.measureText(candidate).width > maxWidth) {
                lines.push(line);
                line = word;
            } else {
                line = candidate;
            }
        });
        if (line) {
            lines.push(line);
        }
        lines = lines.map(function (currentLine) {
            if (context.measureText(currentLine).width <= maxWidth) {
                return currentLine;
            }
            var shortened = currentLine;
            while (shortened && context.measureText(shortened + '…').width > maxWidth) {
                shortened = shortened.slice(0, -1).trim();
            }
            return shortened + '…';
        });
        if (lines.length > maxLines) {
            lines = lines.slice(0, maxLines);
            while (lines[maxLines - 1] && context.measureText(lines[maxLines - 1] + '…').width > maxWidth) {
                lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1).trim();
            }
            lines[maxLines - 1] += '…';
        }
        return lines;
    }

    function drawShareCardLines(context, lines, centerX, top, lineHeight) {
        lines.forEach(function (line, index) {
            context.fillText(line, centerX, top + index * lineHeight);
        });
    }

    function characterShareCardBlob(state, result, copy) {
        var vector = svgIcon(copy && copy.icon);
        if (!vector) return Promise.resolve(null);
        var imageUrl = window.URL.createObjectURL(new Blob([
            new XMLSerializer().serializeToString(vector)
        ], { type: 'image/svg+xml;charset=utf-8' }));
        var image = new Image();
        var imageReady = new Promise(function (resolve, reject) {
            image.onload = resolve;
            image.onerror = reject;
            image.src = imageUrl;
        });
        var arabic = state.locale === 'ar';
        var titleFace = arabic ? '"B5 Arabic", Tahoma, sans-serif' : 'Georgia, serif';
        var bodyFace = arabic ? '"B5 Arabic", Tahoma, sans-serif' : 'Georgia, serif';
        var fontsReady = document.fonts
            ? Promise.all([document.fonts.load('700 144px ' + titleFace), document.fonts.load('400 44px ' + bodyFace)])
            : Promise.resolve();

        return Promise.all([imageReady, fontsReady]).then(function () {
            var canvas = document.createElement('canvas');
            canvas.width = 1080;
            canvas.height = 1350;
            var context = canvas.getContext('2d');
            if (!context) return null;
            var accent = shareCardRgb(shareCardColor(copy && copy.accent));
            function tint(base, amount) {
                return 'rgb(' + ['r', 'g', 'b'].map(function (channel, index) {
                    return Math.round(base[index] * (1 - amount) + accent[channel] * amount);
                }).join(',') + ')';
            }
            var background = tint([18, 21, 29], 0.22);
            var stage = tint([249, 246, 239], 0.065);
            var secondary = tint([249, 246, 239], 0.16);
            context.fillStyle = background;
            context.fillRect(0, 0, 1080, 1350);
            context.direction = arabic ? 'rtl' : 'ltr';
            context.textAlign = arabic ? 'right' : 'left';
            context.textBaseline = 'alphabetic';

            var label = String(result.primary.label || '');
            var titleSize = arabic ? 132 : 144;
            context.font = '700 ' + titleSize + 'px ' + titleFace;
            while (context.measureText(label).width > 952 && titleSize > 72) {
                titleSize -= 2;
                context.font = '700 ' + titleSize + 'px ' + titleFace;
            }
            context.fillStyle = '#f9f6ef';
            context.fillText(label, arabic ? 1016 : 64, 184);
            context.font = '400 44px ' + bodyFace;
            context.fillStyle = secondary;
            drawShareCardLines(context, shareCardLines(context, result.primary.description || '', 952, 2), arabic ? 1016 : 64, arabic ? 294 : 282, arabic ? 56 : 60);

            // A generous portrait field lets the original vector do the work.
            // Its colors and faceted geometry are preserved at export resolution.
            context.fillStyle = stage;
            context.beginPath();
            context.moveTo(80, 386);
            context.lineTo(1000, 386);
            context.quadraticCurveTo(1016, 386, 1016, 402);
            context.lineTo(1016, 1158);
            context.quadraticCurveTo(1016, 1174, 1000, 1174);
            context.lineTo(80, 1174);
            context.quadraticCurveTo(64, 1174, 64, 1158);
            context.lineTo(64, 402);
            context.quadraticCurveTo(64, 386, 80, 386);
            context.closePath();
            context.fill();
            context.drawImage(image, 124, 368, 832, 832);

            context.fillStyle = '#f9f6ef';
            context.font = '700 32px ' + bodyFace;
            context.fillText(__('My personality type', 'b5-persona'), arabic ? 1016 : 64, 1260);
            context.direction = 'ltr';
            context.textAlign = arabic ? 'left' : 'right';
            var siteName = state.sharing.siteName || 'B5Tools';
            var arabicSiteName = /[\u0600-\u06ff]/.test(siteName);
            context.direction = arabicSiteName ? 'rtl' : 'ltr';
            context.font = '400 26px ' + (arabicSiteName ? '"B5 Arabic", Tahoma, sans-serif' : 'Georgia, serif');
            drawShareCardLines(context, shareCardLines(context, siteName, 560, 1), arabic ? 64 : 1016, 1257, 32);
            var siteHost = '';
            try { siteHost = new URL(state.sharing.siteUrl).host.replace(/^www\./, ''); } catch (error) {}
            context.fillStyle = secondary;
            context.direction = 'ltr';
            context.font = '400 22px Georgia, serif';
            drawShareCardLines(context, shareCardLines(context, siteHost, 560, 1), arabic ? 64 : 1016, 1300, 28);
            return new Promise(function (resolve) { canvas.toBlob(resolve, 'image/png'); });
        }).catch(function () {
            return null;
        }).finally(function () {
            window.URL.revokeObjectURL(imageUrl);
        });
    }

    function dataUrlBlob(dataUrl) {
        try {
            var parts = dataUrl.split(',');
            var bytes = window.atob(parts[1] || '');
            var output = new Uint8Array(bytes.length);
            for (var index = 0; index < bytes.length; index += 1) {
                output[index] = bytes.charCodeAt(index);
            }
            return new Blob([output], { type: 'image/png' });
        } catch (error) {
            return null;
        }
    }

    function shareCardBlob(state, result, copy) {
        try {
            var canvas = document.createElement('canvas');
            var context = canvas.getContext('2d');
            if (!context) {
                return null;
            }

            var width = 1200;
            var height = 630;
            var centerX = width / 2;
            var accent = shareCardColor(copy.accent);
            var accentRgb = shareCardRgb(accent);
            var ink = '#171a24';
            var muted = '#626978';
            var paper = '#faf8f3';
            var resultLabel = result.primary.label || __('Your result', 'b5-persona');
            var description = result.primary.description || copy.headline || '';
            var siteName = state.sharing.siteName || __('Personality assessment', 'b5-persona');
            var siteHost = '';
            try {
                siteHost = new URL(state.sharing.siteUrl).host.replace(/^www\./, '');
            } catch (error) {
                siteHost = '';
            }

            canvas.width = width;
            canvas.height = height;
            context.fillStyle = paper;
            context.fillRect(0, 0, width, height);
            context.fillStyle = accent;
            context.fillRect(0, 0, width, 14);

            context.strokeStyle = shareCardRgba(accentRgb, 0.11);
            context.lineWidth = 2;
            [118, 178, 238].forEach(function (radius) {
                context.beginPath();
                context.arc(width + 8, 112, radius, 0, Math.PI * 2);
                context.stroke();
            });
            [92, 146].forEach(function (radius) {
                context.beginPath();
                context.arc(-12, height + 6, radius, 0, Math.PI * 2);
                context.stroke();
            });

            context.textAlign = 'center';
            context.direction = locale === 'ar' ? 'rtl' : 'ltr';
            context.textBaseline = 'alphabetic';
            context.fillStyle = ink;
            context.font = '700 24px ' + (locale === 'ar' ? '"B5 Arabic", Tahoma, sans-serif' : 'system-ui, sans-serif');
            drawShareCardLines(context, shareCardLines(context, siteName, 840, 1), centerX, 66, 30);

            context.fillStyle = accent;
            context.beginPath();
            context.arc(centerX, 157, 62, 0, Math.PI * 2);
            context.fill();
            context.strokeStyle = shareCardRgba(accentRgb, 0.2);
            context.lineWidth = 12;
            context.beginPath();
            context.arc(centerX, 157, 76, 0, Math.PI * 2);
            context.stroke();
            context.fillStyle = shareCardTextColor(accentRgb);
            context.font = '700 58px ' + (locale === 'ar' ? '"B5 Arabic", Tahoma, sans-serif' : 'Georgia, serif');
            context.fillText(resultLabel.charAt(0).toUpperCase(), centerX, 177);

            context.fillStyle = accent;
            context.font = '800 17px ' + (locale === 'ar' ? '"B5 Arabic", Tahoma, sans-serif' : 'system-ui, sans-serif');
            context.fillText(String(__('My personality type', 'b5-persona')).toLocaleUpperCase(), centerX, 265);

            context.fillStyle = ink;
            context.font = '700 72px ' + (locale === 'ar' ? '"B5 Arabic", Tahoma, sans-serif' : 'Georgia, serif');
            var titleLines = shareCardLines(context, resultLabel, 960, 2);
            drawShareCardLines(context, titleLines, centerX, 342, 76);

            var descriptionTop = titleLines.length > 1 ? 454 : 404;
            context.fillStyle = muted;
            context.font = '400 27px ' + (locale === 'ar' ? '"B5 Arabic", Tahoma, sans-serif' : 'system-ui, sans-serif');
            var descriptionLines = shareCardLines(context, description, 870, 3);
            drawShareCardLines(context, descriptionLines, centerX, descriptionTop, 38);

            context.strokeStyle = '#ded9cf';
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(120, 550);
            context.lineTo(width - 120, 550);
            context.stroke();
            context.fillStyle = muted;
            context.font = '600 18px ' + (locale === 'ar' ? '"B5 Arabic", Tahoma, sans-serif' : 'system-ui, sans-serif');
            context.fillText(
                siteHost
                    ? sprintf(__('Take the assessment at %s', 'b5-persona'), siteHost)
                    : __('B5Tools personality type result', 'b5-persona'),
                centerX,
                590
            );

            return dataUrlBlob(canvas.toDataURL('image/png'));
        } catch (error) {
            return null;
        }
    }

    function shareResultFileName(result) {
        var slug = String(result.primary.id || result.primary.label || 'result')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || 'result';
        return 'b5tools-' + slug + '-share.png';
    }

    function resultShareSummary(state, result) {
        var label = result.primary.label || __('Your result', 'b5-persona');
        var description = result.primary.description || '';
        var assessmentUrl = '';
        try {
            var url = new URL(state.sharing.assessmentUrl || window.location.href, window.location.href);
            url.search = '';
            url.hash = '';
            assessmentUrl = url.toString();
        } catch (error) {
            assessmentUrl = '';
        }
        var summary = description
            ? sprintf(__('My personality type is %1$s — %2$s', 'b5-persona'), label, description)
            : sprintf(__('My personality type is %s.', 'b5-persona'), label);
        if (assessmentUrl) {
            summary += '\n' + sprintf(__('Take the assessment: %s', 'b5-persona'), assessmentUrl);
        }
        return summary;
    }

    function legacyCopyShareText(value) {
        var activeElement = document.activeElement;
        var textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', 'readonly');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        var copied = false;
        try {
            copied = document.execCommand('copy');
        } catch (error) {
            copied = false;
        }
        textarea.remove();
        if (activeElement && typeof activeElement.focus === 'function') {
            activeElement.focus();
        }
        return Promise.resolve(copied);
    }

    function copyShareText(value) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            return navigator.clipboard.writeText(value)
                .then(function () { return true; })
                .catch(function () { return legacyCopyShareText(value); });
        }
        return legacyCopyShareText(value);
    }

    function resultIconButton(label, iconName, onClick) {
        var control = document.createElement('button');
        var icon = uiIcon(iconName);
        control.type = 'button';
        control.className = 'b5tools-result-icon-action';
        control.setAttribute('aria-label', label);
        control.setAttribute('data-tooltip', label);
        if (icon) {
            control.appendChild(icon);
        }
        control.addEventListener('click', onClick);
        return control;
    }

    function appendResultSharing(tools, feedback, state, result, copy) {
        if (!state.sharing.enabled) {
            return;
        }

        var imagePending = Boolean(settings.personalityCharacters && settings.personalityCharacters[copy.icon]);
        var cardBlob = imagePending ? null : shareCardBlob(state, result, copy);
        var fileName = shareResultFileName(result);
        var summary = resultShareSummary(state, result);

        var shareControl = resultIconButton(__('Share result', 'b5-persona'), 'share', function () {
            var title = sprintf(__('My result: %s', 'b5-persona'), result.primary.label || __('Personality type', 'b5-persona'));
            var payload = { title: title, text: summary };
            if (cardBlob && window.File && typeof navigator.canShare === 'function') {
                var file = new window.File([cardBlob], fileName, { type: 'image/png' });
                try {
                    if (navigator.canShare({ files: [file] })) {
                        payload.files = [file];
                    }
                } catch (error) {
                    // Text sharing remains available when file sharing is unsupported.
                }
            }

            if (typeof navigator.share === 'function') {
                navigator.share(payload).then(function () {
                    feedback.textContent = __('Shared.', 'b5-persona');
                }).catch(function (error) {
                    if (error && error.name === 'AbortError') {
                        return;
                    }
                    copyShareText(summary).then(function (copied) {
                        feedback.textContent = copied
                            ? __('Result summary copied.', 'b5-persona')
                            : __('Sharing is not available in this browser.', 'b5-persona');
                    });
                });
                return;
            }

            copyShareText(summary).then(function (copied) {
                feedback.textContent = copied
                    ? __('Result summary copied.', 'b5-persona')
                    : __('Sharing is not available in this browser.', 'b5-persona');
            });
        });
        tools.appendChild(shareControl);

        var downloadControl;
        if (cardBlob || imagePending) {
            downloadControl = resultIconButton(__('Download image', 'b5-persona'), 'image', function () {
                if (!cardBlob) return;
                downloadBlob(cardBlob, fileName);
                feedback.textContent = __('Result card downloaded.', 'b5-persona');
            });
            tools.appendChild(downloadControl);
        }
        if (imagePending) {
            shareControl.disabled = true;
            downloadControl.disabled = true;
            characterShareCardBlob(state, result, copy).then(function (blob) {
                if (!tools.isConnected) return;
                cardBlob = blob;
                shareControl.disabled = false;
                downloadControl.disabled = !blob;
                if (!blob) feedback.textContent = __('The image could not be prepared. Refresh the page to try again.', 'b5-persona');
            });
        }
    }

    function downloadResultPdf(state, result, copy, labels, fromSaved) {
        if (extensions.downloadResultPdf) return extensions.downloadResultPdf.apply(null, arguments);
        return null;
    }

    function printResult(container) {
        if (extensions.printResult) return extensions.printResult.apply(null, arguments);
        return null;
    }

    function saveRegisteredResult(state, payload) {
        if (extensions.saveRegisteredResult) return extensions.saveRegisteredResult.apply(null, arguments);
        return Promise.resolve({saved:false});
    }

    function reportCompletedResult(state, payload) {
        if (!payload || !payload.result) {
            return Promise.resolve({ completed: false });
        }

        return post('b5tools_complete_result', {
            payload: JSON.stringify({ result: payload.result }),
            pageUrl: window.location.href,
            instanceId: state.instanceId,
            visitorId: state.visitorId,
            durationSeconds: durationSeconds(state),
            resultVariant: resultPresentation(state).variant || 'basic'
        }).catch(function () {
            return { completed: false };
        });
    }

    function loadRegisteredResult(state, includeHistory) {
        if (extensions.loadRegisteredResult) return extensions.loadRegisteredResult.apply(null, arguments);
        return Promise.resolve(null);
    }

    function resetAssessment(state, resetAttemptId) {
        if (resetAttemptId) {
            state.attemptId = resetAttemptId;
        }

        trackEvent(state, 'assessment_reset');

        state.answers = {};
        state.currentPage = 0;
        state.startedAt = null;
        state.resultPayload = null;
        state.attemptId = uid();
        state.createdAt = Date.now();
        clearSavedState(state);
        renderForm(state);
    }

    function appendResultCta(parent, state, result) {
        if (extensions.appendResultCta) return extensions.appendResultCta.apply(null, arguments);
        return null;
    }

    function appendProductRecommendations(parent, state, result) {
        if (extensions.appendProductRecommendations) return extensions.appendProductRecommendations.apply(null, arguments);
        return null;
    }

    function benchmarkPatternLabel(benchmark) {
        if (extensions.benchmarkPatternLabel) return extensions.benchmarkPatternLabel.apply(null, arguments);
        return null;
    }

    function benchmarkCountText(benchmark) {
        if (extensions.benchmarkCountText) return extensions.benchmarkCountText.apply(null, arguments);
        return null;
    }

    function appendResultBenchmark(parent, state, result) {
        if (extensions.appendResultBenchmark) return extensions.appendResultBenchmark.apply(null, arguments);
        return null;
    }

    function safeHttpUrl(value) {
        if (typeof value !== 'string' || !value.trim()) {
            return '';
        }

        try {
            var url = new URL(value, window.location.href);
            return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : '';
        } catch (error) {
            return '';
        }
    }

    function typeGuideUrl(state, copy) {
        var baseUrl = safeHttpUrl(state.typeGuide && state.typeGuide.baseUrl);
        var slug = copy && typeof copy.guideSlug === 'string' ? copy.guideSlug : '';
        if (baseUrl && slug) {
            var localUrl = new URL(baseUrl);
            localUrl.searchParams.set('b5tools_type', slug);
            return localUrl.toString();
        }

        return safeHttpUrl(copy && copy.guideUrl);
    }

    function appendTypeGuideLink(parent, state, result, copy) {
        if (!state.typeGuide || !state.typeGuide.enabled) {
            return;
        }

        var url = typeGuideUrl(state, copy);
        if (!url) {
            return;
        }

        var typeLabel = result && result.primary && result.primary.label
            ? result.primary.label
            : __('personality type', 'b5-persona');
        var label = sprintf(
            /* translators: %s: personality type name. */
            __('Explore the %s guide', 'b5-persona'),
            typeLabel
        );
        var guide = document.createElement('div');
        guide.className = 'b5tools-result-guide b5tools-result-reveal';

        var link = document.createElement('a');
        link.className = 'b5tools-result-guide-link';
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute(
            'aria-label',
            sprintf(
                /* translators: %s: guide link label. */
                __('%s (opens in a new tab)', 'b5-persona'),
                label
            )
        );
        link.appendChild(textElement('span', '', label));
        link.appendChild(textElement('span', 'b5tools-result-guide-arrow', '↗'));
        link.lastChild.setAttribute('aria-hidden', 'true');

        guide.appendChild(link);
        parent.appendChild(guide);
    }

    function leadCaptureKey(state, result) {
        if (extensions.leadCaptureKey) return extensions.leadCaptureKey.apply(null, arguments);
        return null;
    }

    function leadAlreadyCaptured(state, result) {
        if (extensions.leadAlreadyCaptured) return extensions.leadAlreadyCaptured.apply(null, arguments);
        return null;
    }

    function markLeadCaptured(state, result) {
        if (extensions.markLeadCaptured) return extensions.markLeadCaptured.apply(null, arguments);
        return null;
    }

    function leadCaptureEnabledFor(state, payload, mode) {
        if (extensions.leadCaptureEnabledFor) return extensions.leadCaptureEnabledFor.apply(null, arguments);
        return null;
    }

    function leadCaptureText(config, key) {
        if (extensions.leadCaptureText) return extensions.leadCaptureText.apply(null, arguments);
        return null;
    }

    function leadCaptureCustomFields(config) {
        if (extensions.leadCaptureCustomFields) return extensions.leadCaptureCustomFields.apply(null, arguments);
        return null;
    }

    function appendLeadCustomFields(container, config) {
        if (extensions.appendLeadCustomFields) return extensions.appendLeadCustomFields.apply(null, arguments);
        return null;
    }

    function leadCustomFieldValues(controls, status) {
        if (extensions.leadCustomFieldValues) return extensions.leadCustomFieldValues.apply(null, arguments);
        return null;
    }

    function createLeadCaptureSection(state, payload, options) {
        if (extensions.createLeadCaptureSection) return extensions.createLeadCaptureSection.apply(null, arguments);
        return null;
    }

    function appendLeadCapture(parent, state, payload) {
        if (extensions.appendLeadCapture) return extensions.appendLeadCapture.apply(null, arguments);
        return null;
    }

    function renderLeadCaptureGate(state, payload, fromSaved) {
        if (extensions.renderLeadCaptureGate) return extensions.renderLeadCaptureGate.apply(null, arguments);
        return null;
    }

    function renderResultOrLeadGate(state, payload, fromSaved) {
        if (extensions.renderResultOrLeadGate) return extensions.renderResultOrLeadGate.apply(null, arguments);
        return renderResult(state, payload, fromSaved);
    }

    function renderBasicResult(state, payload, fromSaved) {
        var result = payload && payload.result;
        clear(state.container);
        if (!result || !result.primary) { renderError(state.container, __('The result could not be displayed.', 'b5-persona')); return; }
        var copy = resultArchetypeCopy(state, result.primary.id);
        result = Object.assign({}, result, { primary: Object.assign({}, result.primary, { label: copy.label || result.primary.label, description: copy.description || result.primary.description }) });
        var wrap = document.createElement('div'); wrap.className = 'b5tools-result b5tools-result--basic';
        wrap.style.setProperty('--b5tools-result-accent', copy.accent || 'var(--b5tools-accent)');
        var hero = document.createElement('section'); hero.className = 'b5tools-result-hero';
        var medallion = document.createElement('span'); medallion.className = 'b5tools-result-medallion'; medallion.setAttribute('aria-hidden','true');
        var icon = svgIcon(copy.icon); if(icon) medallion.appendChild(icon); hero.appendChild(medallion);
        var heroCopy = document.createElement('div'); heroCopy.className='b5tools-result-hero-copy';
        heroCopy.appendChild(textElement('p','b5tools-result-eyebrow',resultLabels(state).resultEyebrow || __('Your result','b5-persona')));
        heroCopy.appendChild(textElement('h2','b5tools-result-name',result.primary.label));
        heroCopy.appendChild(textElement('p','b5tools-result-tagline',result.primary.description)); hero.appendChild(heroCopy); wrap.appendChild(hero);
        if(result.primary.workStyle && result.primary.workStyle !== result.primary.description) {
            var lead = document.createElement('div'); lead.className = 'b5tools-result-lead';
            lead.appendChild(textElement('p','b5tools-result-headline',result.primary.workStyle)); wrap.appendChild(lead);
        }
        appendTypeGuideLink(wrap,state,result,copy);
        var actions=document.createElement('div'); actions.className='b5tools-result-actions';
        var primary=document.createElement('div'); primary.className='b5tools-result-actions-primary';
        primary.appendChild(button(resultLabels(state).retake || __('Retake','b5-persona'),'b5tools-result-retake',function(){resetAssessment(state);var heading=state.container.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus();}}));
        if(state.persistenceEnabled) primary.appendChild(textElement('span','b5tools-result-save-status is-local',__('Saved on this device','b5-persona')));
        actions.appendChild(primary); var tools=document.createElement('div');tools.className='b5tools-result-action-tools';
        var feedback=textElement('p','b5tools-result-action-feedback',''); feedback=document.createElement('p');feedback.className='b5tools-result-action-feedback';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
        appendResultSharing(tools,feedback,state,result,copy);if(tools.children.length){actions.appendChild(tools);actions.appendChild(feedback);}wrap.appendChild(actions);
        renderBranding(wrap,payload.branding);state.container.appendChild(wrap);trackEvent(state,'result_viewed',{archetypeId:result.primary.id,durationSeconds:durationSeconds(state)});
    }

    function renderResult(state, payload, fromSaved) {
        if (extensions.renderResult) return extensions.renderResult.apply(null, arguments);
        return renderBasicResult(state, payload, fromSaved);
    }

    function savedResultHistory(payload) {
        if (extensions.savedResultHistory) return extensions.savedResultHistory.apply(null, arguments);
        return null;
    }

    function savedResultItemLabel(state, item) {
        if (extensions.savedResultItemLabel) return extensions.savedResultItemLabel.apply(null, arguments);
        return null;
    }

    function savedResultItemDate(item) {
        if (extensions.savedResultItemDate) return extensions.savedResultItemDate.apply(null, arguments);
        return null;
    }

    function savedResultItemMeta(item) {
        if (extensions.savedResultItemMeta) return extensions.savedResultItemMeta.apply(null, arguments);
        return null;
    }

    function savedResultTraits(item) {
        if (extensions.savedResultTraits) return extensions.savedResultTraits.apply(null, arguments);
        return null;
    }

    function savedResultAccent(state, item) {
        if (extensions.savedResultAccent) return extensions.savedResultAccent.apply(null, arguments);
        return null;
    }

    function savedResultMovement(state, history) {
        if (extensions.savedResultMovement) return extensions.savedResultMovement.apply(null, arguments);
        return null;
    }

    function renderSavedResultHistory(state, payload, standalone) {
        if (extensions.renderSavedResultHistory) return extensions.renderSavedResultHistory.apply(null, arguments);
        return null;
    }

    function renderSavedResultState(state, type) {
        if (extensions.renderSavedResultState) return extensions.renderSavedResultState.apply(null, arguments);
        return null;
    }

    function initSavedResult(container) {
        if (extensions.initSavedResult) return extensions.initSavedResult.apply(null, arguments);
        return renderError(container, __('Result history is not active for this site right now.', 'b5-persona'));
    }

    function init(container) {
        clear(container);
        var loading = textElement('div', 'b5tools-loading', __('Loading assessment...', 'b5-persona'));
        loading.setAttribute('role', 'status');
        container.appendChild(loading);
        Promise.all([
            post('b5tools_config', { locale: locale }),
            post('b5tools_items', { locale: container.getAttribute('data-locale') || 'en' })
        ]).then(function (responses) {
            var state = createState(container, responses[0], responses[1]);
            var saved = loadSavedState(state);

            trackEvent(state, 'assessment_viewed');

            if (saved && saved.resultPayload) {
                restoreFromSaved(state, saved);
                renderResultOrLeadGate(state, state.resultPayload, true);
                return;
            }

            if (saved && saved.answers && Object.keys(saved.answers).length > 0) {
                renderResumePrompt(state, saved);
                return;
            }

            if (state.registeredResultBehavior === 'fresh') {
                renderForm(state);
                return;
            }

            return loadRegisteredResult(state).then(function (registeredResult) {
                if (registeredResult && registeredResult.result) {
                    if (state.registeredResultBehavior === 'prompt') {
                        renderRegisteredResultPrompt(state, registeredResult);
                        return;
                    }

                    renderResult(state, { result: registeredResult.result, branding: state.branding, savedToAccount: true }, true);
                    return;
                }

                renderForm(state);
            });
        }).catch(function (error) {
            renderError(container, error.message);
        });
    }

        if (container.getAttribute('data-b5tools-view') === 'saved-result') {
            readyFonts().then(function () { initSavedResult(container); });
        } else {
            readyFonts().then(function () { init(container); });
        }

        function readyFonts() {
            return locale === 'ar' && document.fonts
                ? Promise.all([document.fonts.load('400 16px "B5 Arabic"'), document.fonts.load('700 16px "B5 Arabic"')]).catch(function () {})
                : Promise.resolve();
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        var settings = window.B5ToolsWP || {};
        if (!settings.ajaxUrl || !settings.nonce) {
            return;
        }

        document.querySelectorAll('.b5tools-assessment').forEach(runInstance);
    });
})();
