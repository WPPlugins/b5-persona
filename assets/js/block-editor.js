(function (blocks, element, blockEditor, components, i18n) {
    var capabilities = window.B5ToolsBlockCapabilities || {};
    var conversionEnabled = Boolean(capabilities.conversionEnabled);
    var proEnabled = Boolean(capabilities.proEnabled);
    var el = element.createElement;
    var __ = i18n.__;
    var InspectorControls = blockEditor.InspectorControls;
    var PanelBody = components.PanelBody;
    var SelectControl = components.SelectControl;
    var TextControl = components.TextControl;
    var ToggleControl = components.ToggleControl;
    var logoFlagPath = 'M0,10.84v-6.47C0,1.96,1.96,0,4.37,0h19.04v4.61c0,2.42-1.96,4.37-4.37,4.37H5.73c-.83,0-1.66.11-2.46.33-1.01.27-1.87.92-2.46,1.78h0c-.25.36-.81.19-.81-.25Z';
    var logoBodyPath = 'M11.11,13.33l-1.91.62c-2.32.96-5.01,1.12-7.48.19,0,0-.01,0-.02,0-.82-.31-1.69.28-1.69,1.15v13.41c.02,1.01-.01,10.83,10.78,15.39,8.37,3.54,18.31-1.68,20.95-10.46,3.83-12.74-8.07-24.29-20.62-20.3ZM21.13,35.37c-3.53,2.66-12.23,2.24-13.4-6.51v-.14c.02-1.49,0-1.86.24-2.65,1.82-5.83,10.18-7.42,14.25-2.95,3.32,3.64,2.85,9.29-1.1,12.25Z';
    function b5toolsIcon() {
        return el(
            'svg',
            {
                className: 'b5tools-block-icon',
                viewBox: '0 0 32.45 45.21',
                xmlns: 'http://www.w3.org/2000/svg',
                'aria-hidden': true,
                focusable: false,
            },
            el('path', { fill: '#dd0006', d: logoFlagPath }),
            el('path', { fill: '#101418', d: logoBodyPath })
        );
    }

    var modeOptions = [
        { label: __('Paged radio', 'b5-persona'), value: 'paged-radio' },
        { label: __('Slider', 'b5-persona'), value: 'slider' },
    ];

    var themeOptions = [
        { label: __('Clean', 'b5-persona'), value: 'clean' },
        { label: __('Compact', 'b5-persona'), value: 'compact' },
        { label: __('Dark', 'b5-persona'), value: 'dark' },
        { label: __('Editorial', 'b5-persona'), value: 'editorial' },
    ];

    var styleSourceOptions = [
        { label: __('B5Tools styling', 'b5-persona'), value: 'b5tools' },
        { label: __('Use WordPress theme styling', 'b5-persona'), value: 'wp-theme' },
    ];

    var schemeOptions = [
        { label: __('Light', 'b5-persona'), value: 'light' },
        { label: __('Dark', 'b5-persona'), value: 'dark' },
    ];

    var densityOptions = [
        { label: __('Comfortable', 'b5-persona'), value: 'comfortable' },
        { label: __('Compact', 'b5-persona'), value: 'compact' },
    ];

    var savedResultViewOptions = [
        { label: __('Latest saved result', 'b5-persona'), value: 'latest' },
        { label: __('Saved result dashboard', 'b5-persona'), value: 'dashboard' },
        { label: __('Result history', 'b5-persona'), value: 'history' },
    ];

    modeOptions = modeOptions.filter(option => (capabilities.modes || ['paged-radio']).includes(option.value));
    themeOptions = themeOptions.filter(option => (capabilities.themes || ['clean']).includes(option.value));
    densityOptions = densityOptions.filter(option => (capabilities.densities || ['comfortable']).includes(option.value));
    function shortcodePreview(attributes) {
        var productAttr = attributes.showProducts === false ? ' show_products="0"' : '';
        productAttr += attributes.locale === 'ar' || attributes.locale === 'en' ? ' locale="' + attributes.locale + '"' : '';

        if (attributes.kind === 'saved_result') {
            return '[b5tools_saved_result view="' + (attributes.savedResultView || 'latest') + '"' + productAttr + ']';
        }

        if (attributes.overrideDisplay) {
            return '[b5tools_assessment override_display="1"' + productAttr + ']';
        }

        return '[b5tools_assessment' + productAttr + ']';
    }

    blocks.registerBlockType('b5tools/assessment', {
        apiVersion: 2,
        title: __('B5Tools Assessment', 'b5-persona'),
        description: __('Embed a B5Tools assessment or saved result view.', 'b5-persona'),
        icon: b5toolsIcon(),
        category: 'widgets',
        keywords: [
            __('assessment', 'b5-persona'),
            __('quiz', 'b5-persona'),
            __('results', 'b5-persona'),
        ],
        attributes: {
            kind: {
                type: 'string',
                default: 'assessment',
            },
            savedResultView: {
                type: 'string',
                default: 'latest',
            },
            instance: {
                type: 'string',
                default: 'default',
            },
            locale: {
                type: 'string',
                default: '',
            },
            overrideDisplay: {
                type: 'boolean',
                default: false,
            },
            showProducts: {
                type: 'boolean',
                default: true,
            },
            mode: {
                type: 'string',
                default: 'paged-radio',
            },
            theme: {
                type: 'string',
                default: 'clean',
            },
            styleSource: {
                type: 'string',
                default: 'b5tools',
            },
            scheme: {
                type: 'string',
                default: 'light',
            },
            density: {
                type: 'string',
                default: 'comfortable',
            },
            assessmentUrl: {
                type: 'string',
                default: '',
            },
        },
        example: {
            attributes: {
                kind: 'assessment',
                showProducts: true,
            },
        },
        supports: {
            html: false,
        },
        edit: function (props) {
            var attributes = props.attributes;
            var setAttributes = props.setAttributes;
            var isSavedResult = attributes.kind === 'saved_result';
            var title = isSavedResult ? __('B5Tools saved result', 'b5-persona') : __('B5Tools assessment', 'b5-persona');
            var description = isSavedResult
                ? __('Renders the selected saved-result view for logged-in users.', 'b5-persona')
                : __('Renders the assessment using your B5Tools plugin settings.', 'b5-persona');
            var displaySummary = attributes.overrideDisplay
                ? __('Custom display settings', 'b5-persona')
                : __('Uses site-wide display settings', 'b5-persona');

            return el(
                element.Fragment,
                {},
                el(
                    InspectorControls,
                    {},
                    el(
                        PanelBody,
                        { title: __('B5Tools block', 'b5-persona'), initialOpen: true },
                        el(SelectControl, {
                            label: __('Type', 'b5-persona'),
                            value: attributes.kind,
                            options: [
                                { label: __('Assessment', 'b5-persona'), value: 'assessment' },
                                ...(proEnabled ? [{ label: __('Saved result', 'b5-persona'), value: 'saved_result' }] : []),
                            ],
                            onChange: function (value) {
                                setAttributes({ kind: value });
                            },
                        }),
                        proEnabled && isSavedResult &&
                            el(SelectControl, {
                                label: __('Saved result view', 'b5-persona'),
                                value: attributes.savedResultView,
                                options: savedResultViewOptions,
                                onChange: function (value) {
                                    setAttributes({ savedResultView: value });
                                },
                            }),
                        proEnabled && isSavedResult &&
                            el(TextControl, {
                                label: __('Assessment page URL', 'b5-persona'),
                                help: __('Optional link used when a logged-in user has no saved result yet.', 'b5-persona'),
                                value: attributes.assessmentUrl,
                                onChange: function (value) {
                                    setAttributes({ assessmentUrl: value });
                                },
                            })
                    ),
                    conversionEnabled && el(
                        PanelBody,
                        { title: __('Result options', 'b5-persona'), initialOpen: true },
                        el(ToggleControl, {
                            label: __('Show WooCommerce product recommendations', 'b5-persona'),
                            help: __('Uses the product mappings configured in B5 Persona settings.', 'b5-persona'),
                            checked: attributes.showProducts !== false,
                            onChange: function (value) {
                                setAttributes({ showProducts: !!value });
                            },
                        })
                    ),
                    el(
                        PanelBody,
                        { title: __('Display override', 'b5-persona'), initialOpen: false },
                        el(ToggleControl, {
                            label: __('Override site-wide display settings', 'b5-persona'),
                            checked: !!attributes.overrideDisplay,
                            onChange: function (value) {
                                setAttributes({ overrideDisplay: !!value });
                            },
                        }),
                        attributes.overrideDisplay &&
                            !isSavedResult &&
                            el(SelectControl, {
                                label: __('Mode', 'b5-persona'),
                                value: attributes.mode,
                                options: modeOptions,
                                onChange: function (value) {
                                    setAttributes({ mode: value });
                                },
                            }),
                        attributes.overrideDisplay &&
                            el(SelectControl, {
                                label: __('Theme', 'b5-persona'),
                                value: attributes.theme,
                                options: themeOptions,
                                onChange: function (value) {
                                    setAttributes({ theme: value });
                                },
                            }),
                        attributes.overrideDisplay &&
                            el(SelectControl, {
                                label: __('Style source', 'b5-persona'),
                                value: attributes.styleSource,
                                options: styleSourceOptions,
                                onChange: function (value) {
                                    setAttributes({ styleSource: value });
                                },
                            }),
                        attributes.overrideDisplay &&
                            el(SelectControl, {
                                label: __('Scheme', 'b5-persona'),
                                value: attributes.scheme,
                                options: schemeOptions,
                                disabled: attributes.styleSource === 'wp-theme',
                                help: attributes.styleSource === 'wp-theme'
                                    ? __('Color scheme follows the active WordPress theme.', 'b5-persona')
                                    : __('Choose light or dark B5Tools surfaces.', 'b5-persona'),
                                onChange: function (value) {
                                    setAttributes({ scheme: value });
                                },
                            }),
                        attributes.overrideDisplay &&
                            el(SelectControl, {
                                label: __('Density', 'b5-persona'),
                                value: attributes.density,
                                options: densityOptions,
                                onChange: function (value) {
                                    setAttributes({ density: value });
                                },
                            })
                    ),
                    el(
                        PanelBody,
                        { title: __('Advanced', 'b5-persona'), initialOpen: false },
                        el(TextControl, {
                            label: __('Assessment ID', 'b5-persona'),
                            help: __('Leave as default unless this embed needs separate progress, saved results, leads, or analytics.', 'b5-persona'),
                            value: attributes.instance,
                            onChange: function (value) {
                                setAttributes({ instance: value });
                            },
                        }),
                        el(SelectControl, {
                            label: __('Locale', 'b5-persona'),
                            value: attributes.locale,
                            options: [
                                { value: '', label: __('Site language', 'b5-persona') },
                                { value: 'en', label: __('English', 'b5-persona') },
                                { value: 'ar', label: __('Arabic', 'b5-persona') }
                            ],
                            onChange: function (value) {
                                setAttributes({ locale: value });
                            },
                        })
                    )
                ),
                el(
                    'div',
                    { className: 'b5tools-block-preview' },
                    el(
                        'div',
                        { className: 'b5tools-block-preview__head' },
                        el('span', { className: 'b5tools-block-preview__mark' }, b5toolsIcon()),
                        el('div', {}, el('div', { className: 'b5tools-block-preview__eyebrow' }, __('B5Tools', 'b5-persona')), el('div', { className: 'b5tools-block-preview__title' }, title))
                    ),
                    el('p', { className: 'b5tools-block-preview__description' }, description),
                    el(
                        'div',
                        { className: 'b5tools-block-preview__meta' },
                        el('code', {}, shortcodePreview(attributes)),
                        el('span', {}, displaySummary),
                        conversionEnabled && el('span', {}, attributes.showProducts !== false ? __('Products on', 'b5-persona') : __('Products off', 'b5-persona'))
                    )
                )
            );
        },
        save: function () {
            return null;
        },
    });

    blocks.registerBlockType('b5tools/personality-types', {
        apiVersion: 2,
        title: __('B5Tools Personality Types', 'b5-persona'),
        description: __('Publish the complete B5Tools personality type guide library.', 'b5-persona'),
        icon: b5toolsIcon(),
        category: 'widgets',
        attributes: { locale: { type: 'string', default: '' } },
        keywords: [
            __('personality types', 'b5-persona'),
            __('guides', 'b5-persona'),
            __('Big Five', 'b5-persona'),
        ],
        supports: {
            html: false,
        },
        edit: function (props) {
            return el(
                element.Fragment, {},
                el(InspectorControls, {}, el(PanelBody, { title: __('Locale', 'b5-persona') },
                    el(SelectControl, {
                        label: __('Locale', 'b5-persona'), value: props.attributes.locale,
                        options: [
                            { value: '', label: __('Site language', 'b5-persona') },
                            { value: 'en', label: __('English', 'b5-persona') },
                            { value: 'ar', label: __('Arabic', 'b5-persona') }
                        ],
                        onChange: function (value) { props.setAttributes({ locale: value }); }
                    })
                )),
                el(
                'div',
                { className: 'b5tools-block-preview' },
                el(
                    'div',
                    { className: 'b5tools-block-preview__head' },
                    el('span', { className: 'b5tools-block-preview__mark' }, b5toolsIcon()),
                    el(
                        'div',
                        {},
                        el('div', { className: 'b5tools-block-preview__eyebrow' }, __('B5Tools guide library', 'b5-persona')),
                        el('div', { className: 'b5tools-block-preview__title' }, __('Personality types', 'b5-persona'))
                    )
                ),
                el(
                    'p',
                    { className: 'b5tools-block-preview__description' },
                    __('Eight type guides will appear here using the active WordPress theme. Visitors can open and share each guide without leaving your site.', 'b5-persona')
                ),
                el(
                    'div',
                    { className: 'b5tools-block-preview__meta' },
                    el('code', {}, '[b5tools_personality_types]'),
                    el('span', {}, __('Theme-aware', 'b5-persona'))
                )
                )
            );
        },
        save: function () {
            return null;
        },
    });
})(window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n);
