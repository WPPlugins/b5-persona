<?php
/** Fixed Free layout: information, not an unavailable settings picker. */
if (!defined('ABSPATH')) exit;
$b5tools_preview_locale = $this->visitor_locale();
$b5tools_preview_scheme = $this->style_source() === 'b5tools' ? $this->scheme() : 'light';
$b5tools_preview_base = B5TOOLS_WP_URL . 'assets/img/clean/clean-' . $b5tools_preview_locale . '-';
$b5tools_preview_height = $b5tools_preview_locale === 'ar' ? 975 : 910;
$b5tools_thumbnail_base = $b5tools_preview_base . $b5tools_preview_scheme . '-summary';
?>
<section class="b5tools-assessment-summary">
    <div class="b5tools-assessment-summary-copy">
        <h2><?php esc_html_e('Your assessment', 'b5-persona'); ?></h2>
        <p><?php esc_html_e('Five questions per page, clear answer choices, and an instant personality type result.', 'b5-persona'); ?></p>
        <dl class="b5tools-layout-facts">
            <div><dt><?php esc_html_e('Layout', 'b5-persona'); ?></dt><dd><?php esc_html_e('Clean', 'b5-persona'); ?></dd></div>
            <div><dt><?php esc_html_e('Questions per page', 'b5-persona'); ?></dt><dd>5</dd></div>
        </dl>
        <button type="button" class="button b5tools-clean-preview-action" data-open-clean-preview><?php esc_html_e('Preview Clean layout', 'b5-persona'); ?><?php echo wp_kses($this->icon('eye'), self::svg_allowed_html()); ?></button>
    </div>
    <figure class="b5tools-assessment-sample" data-b5tools-display-preview data-preview-scheme="<?php echo esc_attr($b5tools_preview_scheme); ?>" data-preview-light="<?php echo esc_url($b5tools_preview_base . 'light.jpg'); ?>" data-preview-dark="<?php echo esc_url($b5tools_preview_base . 'dark.jpg'); ?>">
        <button type="button" class="b5tools-clean-thumbnail" data-open-clean-preview aria-label="<?php esc_attr_e('Preview Clean layout', 'b5-persona'); ?>">
            <picture>
            <source media="(max-width: 540px)" srcset="<?php echo esc_url($b5tools_thumbnail_base . '-mobile.jpg'); ?>" data-clean-light="<?php echo esc_url($b5tools_preview_base . 'light-summary-mobile.jpg'); ?>" data-clean-dark="<?php echo esc_url($b5tools_preview_base . 'dark-summary-mobile.jpg'); ?>">
            <img src="<?php echo esc_url($b5tools_thumbnail_base . '.jpg'); ?>" data-clean-light="<?php echo esc_url($b5tools_preview_base . 'light-summary.jpg'); ?>" data-clean-dark="<?php echo esc_url($b5tools_preview_base . 'dark-summary.jpg'); ?>" alt="<?php esc_attr_e('Clean assessment: heading, page progress and answer choices', 'b5-persona'); ?>">
            </picture>
        </button>
        <figcaption><?php esc_html_e('Clean layout · screenshot preview', 'b5-persona'); ?></figcaption>
    </figure>
    <dialog class="b5tools-clean-viewer" aria-labelledby="clean-preview-heading">
        <header><h2 id="clean-preview-heading"><?php esc_html_e('Clean layout preview', 'b5-persona'); ?></h2><button type="button" class="button" data-close-clean-preview><?php esc_html_e('Close preview', 'b5-persona'); ?></button></header>
        <p><?php esc_html_e('First page of the assessment. Your site’s fonts and colors may differ.', 'b5-persona'); ?></p>
        <div class="b5tools-clean-viewport" tabindex="0" role="region" aria-label="<?php esc_attr_e('Assessment screenshot', 'b5-persona'); ?>"><picture>
            <source media="(max-width: 540px)" srcset="<?php echo esc_url($b5tools_preview_base . $b5tools_preview_scheme . '-mobile.jpg'); ?>" data-clean-light="<?php echo esc_url($b5tools_preview_base . 'light-mobile.jpg'); ?>" data-clean-dark="<?php echo esc_url($b5tools_preview_base . 'dark-mobile.jpg'); ?>">
            <img src="<?php echo esc_url($b5tools_preview_base . $b5tools_preview_scheme . '.jpg'); ?>" width="804" height="<?php echo (int) $b5tools_preview_height; ?>" alt="<?php esc_attr_e('First assessment page with five questions, answer choices and navigation', 'b5-persona'); ?>"></picture></div>
    </dialog>
</section>
