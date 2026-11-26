<?php
/**
 * Plugin Name: B5 Persona - Personality Assessments
 * Plugin URI: https://b5tools.ly
 * Description: Embed Big Five-based personality type assessments in WordPress.
 * Version: 0.5.18
 * Author: GLORIAPR LTD
 * Text Domain: b5-persona
 * Domain Path: /languages
 * Requires at least: 6.2
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 */

if (!defined('ABSPATH')) {
    exit;
}

// If another copy of B5Tools already bootstrapped (a duplicate or renamed
// plugin folder that is still active), bail so we do not redeclare the class,
// re-run the bootstrap, or register duplicate hooks/menus.
if (defined('B5TOOLS_WP_VERSION')) {
    return;
}

define('B5TOOLS_WP_VERSION', '0.5.18');
define('B5TOOLS_WP_FILE', __FILE__);
define('B5TOOLS_WP_DIR', plugin_dir_path(__FILE__));
define('B5TOOLS_WP_URL', plugin_dir_url(__FILE__));
define('B5TOOLS_WP_BASENAME', plugin_basename(__FILE__));

require_once B5TOOLS_WP_DIR . 'includes/class-b5tools-wp-plugin.php';

register_activation_hook(__FILE__, ['B5Tools_WP_Plugin', 'activate']);

// Add-ons register at priority 5, after all plugin files have loaded.
// Either ordering in active_plugins is supported.
add_action('plugins_loaded', static function (): void {
    $plugin = B5Tools_WP_Plugin::instance();
    add_action('init', [$plugin, 'maybe_upgrade'], 1);
    do_action('b5tools_wp_loaded', $plugin);
}, 20);
