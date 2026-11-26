<?php
/** Shared preferences; Pro extends this screen with its own stored-result controls. */
if (!defined('ABSPATH')) exit;
$b5tools_preferences = [
    self::OPTION_BROWSER_PERSISTENCE => [
        __('Remember progress and the last result', 'b5-persona'),
        __('Visitors can return to an unfinished assessment or reopen their last result in the same browser.', 'b5-persona'),
        __('Progress, including unfinished answers, stays in that browser. Turning this off stops reading and saving it; it does not erase data already saved.', 'b5-persona'),
    ],
    self::OPTION_RESULT_SHARING => [
        __('Allow result sharing', 'b5-persona'),
        __('Show a Share action on the result. Visitors choose whether to share an image or copy their result summary.', 'b5-persona'),
        __('Nothing is posted automatically.', 'b5-persona'),
    ],
    self::OPTION_DISPLAY_CREDIT => [
        __('Show a B5Tools credit', 'b5-persona'),
        __('Add the B5Tools service name and an optional profile link below the assessment and result.', 'b5-persona'),
        __('Off by default. Enable this only if you want the credit to appear on your site.', 'b5-persona'),
    ],
];
?>
<header class="b5tools-section-head"><div>
    <h2><?php esc_html_e('Data & Privacy', 'b5-persona'); ?></h2>
    <p><?php esc_html_e('Choose what visitors can keep and share.', 'b5-persona'); ?></p>
</div></header>
<form action="options.php" method="post" class="b5tools-privacy-form">
    <?php settings_fields('b5tools_wp_privacy_settings'); ?>
    <div class="b5tools-preference-list">
        <?php foreach ($b5tools_preferences as $b5tools_key => [$b5tools_label, $b5tools_description, $b5tools_note]) : ?>
            <div class="b5tools-preference-row">
                <div class="b5tools-preference-copy">
                    <label for="<?php echo esc_attr($b5tools_key); ?>"><?php echo esc_html($b5tools_label); ?></label>
                    <p id="<?php echo esc_attr($b5tools_key); ?>-description"><?php echo esc_html($b5tools_description); ?></p>
                    <small id="<?php echo esc_attr($b5tools_key); ?>-note"><?php echo esc_html($b5tools_note); ?></small>
                </div>
                <label class="b5tools-toggle b5tools-preference-control">
                    <input type="hidden" name="<?php echo esc_attr($b5tools_key); ?>" value="0" />
                    <input type="checkbox" id="<?php echo esc_attr($b5tools_key); ?>" name="<?php echo esc_attr($b5tools_key); ?>" value="1" <?php checked((bool) get_option($b5tools_key, $b5tools_key === self::OPTION_DISPLAY_CREDIT ? '0' : '1')); ?> aria-describedby="<?php echo esc_attr($b5tools_key); ?>-description <?php echo esc_attr($b5tools_key); ?>-note" />
                    <span class="b5tools-toggle-track" aria-hidden="true"></span>
                </label>
            </div>
        <?php endforeach; ?>
    </div>
    <div class="b5tools-form-actions"><?php submit_button(__('Save privacy settings', 'b5-persona'), 'primary', 'submit', false); ?></div>
</form>
<section class="b5tools-data-handling" aria-labelledby="b5tools-data-heading">
    <h3 id="b5tools-data-heading"><?php esc_html_e('Where the data goes', 'b5-persona'); ?></h3>
    <dl>
        <div><dt><?php echo wp_kses($this->icon('monitor'), self::svg_allowed_html()); ?><?php esc_html_e('Visitor’s browser', 'b5-persona'); ?></dt><dd><?php esc_html_e('When enabled above, assessment progress and the last result are saved on that device.', 'b5-persona'); ?></dd></div>
        <div><dt><?php echo wp_kses($this->icon('shield'), self::svg_allowed_html()); ?><?php esc_html_e('Your WordPress site', 'b5-persona'); ?></dt><dd><?php esc_html_e('Stores plugin settings, the site connection and activity records used for Insights. Raw answers are not saved in the WordPress database.', 'b5-persona'); ?></dd></div>
        <div><dt><?php echo wp_kses($this->icon('link'), self::svg_allowed_html()); ?><?php esc_html_e('B5Tools service', 'b5-persona'); ?></dt><dd><?php esc_html_e('Receives completed answers to calculate the result. When activity tracking is enabled for the account, activity details such as page URLs and assessment events are also sent for reporting.', 'b5-persona'); ?></dd></div>
    </dl>
</section>
