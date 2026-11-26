<?php
if (!defined('WP_UNINSTALL_PLUGIN')) exit;
// Preserve shared settings and records on uninstall. Disabling/removing Pro or
// reinstalling Free must remain reversible; Free is the sole schema owner.
