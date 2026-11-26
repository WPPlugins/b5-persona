<?php
if (!defined('ABSPATH')) exit;
?>
<section class="b5tools-card b5tools-pro-status">
    <header class="b5tools-card-head">
        <span class="b5tools-card-icon" aria-hidden="true"><?php echo wp_kses($this->icon('layers'), self::svg_allowed_html()); ?></span>
        <div>
            <h2><?php esc_html_e('B5Tools Pro', 'b5-persona'); ?></h2>
            <p><?php
                if ($pro_access) {
                    esc_html_e('Your Pro tools are available on this site. Manage your subscription from your B5Tools account.', 'b5-persona');
                } else {
                    esc_html_e('Pro is installed, but access is not confirmed for this site. Free remains available and your Pro settings are kept.', 'b5-persona');
                }
            ?></p>
        </div>
    </header>
    <dl class="b5tools-meta-list">
        <div>
            <dt><?php esc_html_e('Access', 'b5-persona'); ?></dt>
            <dd><?php echo esc_html($pro_access ? __('Pro access active', 'b5-persona') : __('Pro access not confirmed', 'b5-persona')); ?></dd>
        </div>
        <div>
            <dt><?php esc_html_e('B5Tools Pro', 'b5-persona'); ?></dt>
            <dd><bdi><code><?php echo esc_html('v' . B5TOOLS_WP_PRO_VERSION); ?></code></bdi></dd>
        </div>
        <div>
            <dt><?php esc_html_e('B5 Persona', 'b5-persona'); ?></dt>
            <dd><bdi><code><?php echo esc_html('v' . B5TOOLS_WP_VERSION); ?></code></bdi></dd>
        </div>
    </dl>
    <div class="b5tools-account-actions">
        <?php if (!$pro_access) : ?>
            <a class="button button-primary" href="<?php echo esc_url(admin_url('admin.php?page=b5tools-wp&tab=connection')); ?>"><?php esc_html_e('Review connection', 'b5-persona'); ?></a>
        <?php endif; ?>
        <a class="button <?php echo $pro_access ? 'button-primary' : 'button-secondary'; ?>" href="<?php echo esc_url($this->get_api_base_url() . '/dashboard/billing'); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e('Manage subscription', 'b5-persona'); ?></a>
        <a class="button button-secondary" href="<?php echo esc_url(admin_url('plugins.php?s=b5')); ?>"><?php esc_html_e('View installed plugins', 'b5-persona'); ?></a>
    </div>
</section>
