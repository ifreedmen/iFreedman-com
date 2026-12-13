<?php
/**
 * Plugin Name: iFreedmen Creative Bridge
 * Description: Review-stage static creative studio embed for a locally installed WordPress site, including Nexter theme.
 * Version: 0.2.0
 * Requires at least: 6.2
 * Requires PHP: 7.4
 * License: Internal review; product source and legal status to be verified
 */
if (!defined('ABSPATH')) { exit; }

/** A shortcode to embed original offline creative preview within a WordPress/Nexter page. */
add_shortcode('ifreedmen_creative', function($atts = array()) {
    $atts = shortcode_atts(array('height' => '980'), $atts, 'ifreedmen_creative');
    $height = absint($atts['height']);
    $height = max(450, min($height, 1800));
    $src = plugins_url('site/index.html', __FILE__);
    return '<div class="ifreedmen-creative-frame"><iframe title="iFreedmen creative headquarters concept" loading="lazy"'
        . ' src="' . esc_url($src) . '" width="100%" height="' . esc_attr($height) . '"'
        . ' sandbox="allow-scripts allow-downloads" referrerpolicy="no-referrer"'
        . ' style="display:block;max-width:100%;border:0;background:#081c1b" ></iframe>'
        . '<p style="font-size:.85rem">Creative concepts and research prototypes—not certified commercial software.</p></div>';
});

/** Embed a single original synthetic product interface preview within any page. */
add_shortcode('ifreedmen_product_concept', function($atts = array()) {
    $atts = shortcode_atts(array('brand' => '00-ifreedmen'), $atts, 'ifreedmen_product_concept');
    $brand = sanitize_key($atts['brand']);
    $allowed = array(
        '00-ifreedmen', '01-seminerd', '02-boltbolt-tech', '03-voltron-noir',
        '04-the-independent-freedman', '05-ifire', '06-deepai-logistics',
        '07-40-acres-a-backhoe', '08-funding-forward', '09-blacque-tech'
    );
    if (!in_array($brand, $allowed, true)) { return ''; }
    $src = plugins_url('site/media/product-concepts/' . $brand . '.svg', __FILE__);
    return '<figure class="ifreedmen-concept"><img alt="Synthetic product interface concept: ' . esc_attr($brand)
        . '" src="' . esc_url($src) . '" loading="lazy" style="width:100%;height:auto" />'
        . '<figcaption>Original visual concept. Synthetic data. No live system connection.</figcaption></figure>';
});
