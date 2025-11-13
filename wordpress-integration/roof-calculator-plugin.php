<?php
/**
 * Plugin Name: Roof Calculator (Tagberegner)
 * Plugin URI: https://yoursite.com
 * Description: Embed the Roof Calculator app in your WordPress site using a shortcode
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://yoursite.com
 * License: GPL v2 or later
 * Text Domain: roof-calculator
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Roof Calculator Shortcode
 *
 * Usage: [roof_calculator]
 *
 * Optional parameters:
 * - url: The URL where your Next.js app is deployed (default: http://localhost:3000)
 * - height: The height of the iframe (default: 800px)
 * - width: The width of the iframe (default: 100%)
 *
 * Example: [roof_calculator url="https://your-app.vercel.app" height="900px"]
 */
function roof_calculator_shortcode($atts) {
    // Parse shortcode attributes
    $atts = shortcode_atts(
        array(
            'url' => 'http://localhost:3000', // Change this to your deployed URL
            'height' => '800px',
            'width' => '100%',
            'class' => 'roof-calculator-iframe',
        ),
        $atts,
        'roof_calculator'
    );

    // Sanitize attributes
    $url = esc_url($atts['url']);
    $height = esc_attr($atts['height']);
    $width = esc_attr($atts['width']);
    $class = esc_attr($atts['class']);

    // Build the iframe HTML
    $iframe = sprintf(
        '<div class="roof-calculator-wrapper" style="width: %s; margin: 0 auto;">
            <iframe
                src="%s"
                class="%s"
                width="100%%"
                height="%s"
                frameborder="0"
                scrolling="auto"
                title="Roof Calculator"
                style="border: none; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);"
                loading="lazy"
            ></iframe>
        </div>',
        $width,
        $url,
        $class,
        $height
    );

    return $iframe;
}
add_shortcode('roof_calculator', 'roof_calculator_shortcode');

/**
 * Alternative shortcode with Danish name
 * Usage: [tagberegner]
 */
function tagberegner_shortcode($atts) {
    return roof_calculator_shortcode($atts);
}
add_shortcode('tagberegner', 'tagberegner_shortcode');

/**
 * Enqueue custom styles for the iframe wrapper (optional)
 */
function roof_calculator_enqueue_styles() {
    if (!is_admin()) {
        wp_add_inline_style('wp-block-library', '
            .roof-calculator-wrapper {
                max-width: 1200px;
                padding: 20px 0;
            }

            .roof-calculator-iframe {
                display: block;
                background: #f9fafb;
            }

            @media (max-width: 768px) {
                .roof-calculator-wrapper {
                    padding: 10px;
                }
            }
        ');
    }
}
add_action('wp_enqueue_scripts', 'roof_calculator_enqueue_styles');

/**
 * Add settings page (optional - for future use)
 */
function roof_calculator_settings_menu() {
    add_options_page(
        'Roof Calculator Settings',
        'Roof Calculator',
        'manage_options',
        'roof-calculator',
        'roof_calculator_settings_page'
    );
}
add_action('admin_menu', 'roof_calculator_settings_menu');

function roof_calculator_settings_page() {
    ?>
    <div class="wrap">
        <h1>Roof Calculator Settings</h1>
        <div class="card">
            <h2>How to Use</h2>
            <p>Add the roof calculator to any page or post using the shortcode:</p>
            <code>[roof_calculator]</code>

            <h3>Shortcode Parameters:</h3>
            <ul>
                <li><strong>url</strong>: URL where your Next.js app is deployed (default: http://localhost:3000)</li>
                <li><strong>height</strong>: Height of the iframe (default: 800px)</li>
                <li><strong>width</strong>: Width of the iframe (default: 100%)</li>
            </ul>

            <h3>Examples:</h3>
            <code>[roof_calculator url="https://your-app.vercel.app" height="900px"]</code><br><br>
            <code>[tagberegner]</code> (Danish shortcode)

            <h3>Next Steps:</h3>
            <ol>
                <li>Deploy your Next.js app to Vercel, Netlify, or your hosting</li>
                <li>Update the default URL in the plugin file (line 28)</li>
                <li>Use the shortcode in your pages</li>
            </ol>
        </div>
    </div>
    <style>
        .card { padding: 20px; background: white; margin-top: 20px; }
        code { background: #f0f0f0; padding: 4px 8px; border-radius: 4px; }
    </style>
    <?php
}
