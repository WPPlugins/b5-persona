<?php
// A compact product specimen beside the contextual upgrade action.
if (!defined('ABSPATH')) { exit; }
?>
<aside class="b5tools-pro-context">
    <div class="pro-context-visual" aria-hidden="true"><div>
        <?php if ($context === 'analytics') : ?>
            <strong><?php echo  esc_html__('Top result types', 'b5-persona') ?></strong><div class="pro-context-chart"><?php foreach ([['#475569',35],['#29b8e8',50],['#4f46e5',65],['#16a34a',78],['#d97706',85],['#9333ea',100]] as [$b5tools_color,$b5tools_value]) : ?><i style="--type-color:<?php echo  esc_attr($b5tools_color) ?>;--bar:<?php echo esc_attr((string) $b5tools_value) ?>%"></i><?php endforeach; ?></div>
        <?php elseif ($context === 'privacy') : ?>
            <strong><?php echo  esc_html__('Saved result history', 'b5-persona') ?></strong><div class="pro-context-history"><?php echo  wp_kses($this->icon('clock'), self::svg_allowed_html()) ?><div><strong><?php echo  esc_html__('Explorer', 'b5-persona') ?></strong><small><?php echo  esc_html__('Previous result', 'b5-persona') ?></small></div></div>
        <?php else : ?>
            <strong><?php echo  esc_html__('I often bring energy to social situations.', 'b5-persona') ?></strong><div class="pro-question-track"><i></i></div><small><?php echo  esc_html__('One question at a time', 'b5-persona') ?></small>
        <?php endif; ?>
    </div></div>
    <div><h3><?php echo  esc_html($title) ?></h3><p><?php echo  esc_html($description) ?></p><a class="button button-primary pro-plan-action" href="<?php echo  esc_url($this->pro_url()) ?>"><?php echo  esc_html__('Explore B5Tools Pro', 'b5-persona') ?><?php echo  wp_kses($this->icon('arrow-right'), self::svg_allowed_html()) ?></a></div>
</aside>
