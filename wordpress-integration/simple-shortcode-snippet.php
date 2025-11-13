<?php
/**
 * SIMPLE ROOF CALCULATOR SHORTCODE
 *
 * Copy and paste this code into your WordPress theme's functions.php file
 * OR use the Code Snippets plugin
 *
 * Usage: [roof_calculator]
 */

// Simple Roof Calculator Shortcode
function roof_calculator_embed($atts) {
    // Set your deployed app URL here
    $default_url = 'http://localhost:3000'; // CHANGE THIS TO YOUR DEPLOYED URL!

    $atts = shortcode_atts(array(
        'url' => $default_url,
        'height' => '800px',
        'width' => '100%'
    ), $atts);

    return sprintf(
        '<div style="max-width: 1200px; margin: 0 auto; padding: 20px 0;">
            <iframe
                src="%s"
                width="%s"
                height="%s"
                frameborder="0"
                title="Roof Calculator"
                style="border: none; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
            ></iframe>
        </div>',
        esc_url($atts['url']),
        esc_attr($atts['width']),
        esc_attr($atts['height'])
    );
}
add_shortcode('roof_calculator', 'roof_calculator_embed');

// Danish version
add_shortcode('tagberegner', 'roof_calculator_embed');
