# WordPress Integration Guide - Roof Calculator

This guide explains how to embed the Roof Calculator Next.js app into your WordPress site using an iFrame.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Method 1: WordPress Plugin (Recommended)](#method-1-wordpress-plugin-recommended)
3. [Method 2: Direct iFrame Code](#method-2-direct-iframe-code)
4. [Method 3: Gutenberg Block](#method-3-gutenberg-block)
5. [Deployment Options](#deployment-options)
6. [Troubleshooting](#troubleshooting)

---

## Quick Start

**Before you begin**, you need to deploy your Next.js app to a hosting service. See [Deployment Options](#deployment-options) below.

---

## Method 1: WordPress Plugin (Recommended)

### Installation

1. **Upload the Plugin**
   - Go to your WordPress admin dashboard
   - Navigate to: `Plugins → Add New → Upload Plugin`
   - Upload the file: `roof-calculator-plugin.php`
   - Click "Install Now" then "Activate"

2. **Configure the Plugin** (Optional)
   - Go to `Settings → Roof Calculator`
   - Note the instructions and examples

3. **Update the Default URL**
   - Edit the plugin file (via Plugins → Plugin File Editor)
   - Find line 28: `'url' => 'http://localhost:3000',`
   - Change to your deployed URL: `'url' => 'https://your-app.vercel.app',`
   - Click "Update File"

### Usage

Add the shortcode to any page or post:

```
[roof_calculator]
```

**With custom parameters:**

```
[roof_calculator url="https://your-app.vercel.app" height="900px" width="100%"]
```

**Danish shortcode:**

```
[tagberegner]
```

### Shortcode Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `url` | `http://localhost:3000` | URL of your deployed Next.js app |
| `height` | `800px` | Height of the iframe |
| `width` | `100%` | Width of the iframe |
| `class` | `roof-calculator-iframe` | Custom CSS class |

---

## Method 2: Direct iFrame Code

If you prefer not to use a plugin, you can add the iFrame directly to your WordPress page.

### Using the Classic Editor

1. Create or edit a page
2. Switch to the "Text" or "HTML" editor
3. Paste this code:

```html
<div style="max-width: 1200px; margin: 0 auto; padding: 20px 0;">
    <iframe
        src="https://your-app.vercel.app"
        width="100%"
        height="800px"
        frameborder="0"
        scrolling="auto"
        title="Roof Calculator"
        style="border: none; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);"
        loading="lazy"
    ></iframe>
</div>
```

4. Replace `https://your-app.vercel.app` with your actual URL
5. Save and publish

### Using Gutenberg (Block Editor)

1. Create or edit a page
2. Click the `+` button to add a block
3. Search for "Custom HTML" block
4. Paste the same iFrame code above
5. Replace the URL with your deployed app URL
6. Save and publish

---

## Method 3: Gutenberg Block

Add this code to your theme's `functions.php`:

```php
// Add Custom HTML block with iFrame
function roof_calculator_gutenberg_block() {
    ?>
    <script>
    wp.blocks.registerBlockType('roof-calculator/iframe', {
        title: 'Roof Calculator',
        icon: 'calculator',
        category: 'embed',
        attributes: {
            url: {
                type: 'string',
                default: 'https://your-app.vercel.app'
            }
        },
        edit: function(props) {
            return wp.element.createElement(
                'div',
                { style: { padding: '20px', background: '#f0f0f0', textAlign: 'center' } },
                'Roof Calculator (Preview not available in editor)'
            );
        },
        save: function(props) {
            return wp.element.createElement(
                'iframe',
                {
                    src: props.attributes.url,
                    width: '100%',
                    height: '800px',
                    frameBorder: '0',
                    title: 'Roof Calculator'
                }
            );
        }
    });
    </script>
    <?php
}
add_action('enqueue_block_editor_assets', 'roof_calculator_gutenberg_block');
```

---

## Deployment Options

You need to deploy your Next.js app before embedding it. Here are your options:

### Option 1: Vercel (Easiest)

1. Sign up at [vercel.com](https://vercel.com)
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Deploy:
   ```bash
   cd /path/to/vibecoding
   vercel
   ```
4. Follow the prompts
5. Copy your deployment URL (e.g., `https://your-app.vercel.app`)

### Option 2: Netlify

1. Sign up at [netlify.com](https://netlify.com)
2. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```
3. Deploy:
   ```bash
   cd /path/to/vibecoding
   netlify deploy --prod
   ```
4. Copy your deployment URL

### Option 3: Your Own Server

**Requirements:**
- Node.js 18+ installed
- Process manager (PM2 recommended)

**Steps:**

1. Upload your project to your server via FTP/SSH

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project:
   ```bash
   npm run build
   ```

4. Install PM2:
   ```bash
   npm install -g pm2
   ```

5. Start the app:
   ```bash
   pm2 start npm --name "roof-calculator" -- start
   pm2 save
   pm2 startup
   ```

6. Configure Nginx/Apache to proxy port 3000 to a subdomain

**Nginx example:**
```nginx
server {
    listen 80;
    server_name roof-calculator.yoursite.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 4: WordPress Hosting (if Node.js supported)

Some WordPress hosts support Node.js apps. Check with your hosting provider.

---

## Responsive Design Tips

The calculator is already responsive, but you can enhance the WordPress integration:

```css
/* Add this to your WordPress theme's Custom CSS */
.roof-calculator-wrapper {
    max-width: 1200px;
    margin: 0 auto;
}

@media (max-width: 768px) {
    .roof-calculator-iframe {
        height: 600px !important;
    }
}
```

---

## Security Considerations

1. **HTTPS Required**: Make sure your deployed app uses HTTPS
2. **CORS**: The Next.js app allows embedding by default
3. **API Keys**: BBR credentials are hidden in the API route (server-side)
4. **Content Security Policy**: Add this to WordPress if needed:
   ```php
   header("Content-Security-Policy: frame-ancestors 'self' https://yourwordpresssite.com");
   ```

---

## Troubleshooting

### iFrame is blank or not loading

1. Check the browser console for errors (F12)
2. Verify the URL is correct and app is deployed
3. Check if your hosting supports iFrames
4. Try disabling WordPress caching plugins temporarily

### iFrame shows "Refused to connect"

This means the Next.js app is blocking embedding. Check:
1. Next.js `next.config.js` doesn't have restrictive headers
2. The app is actually running at the URL
3. Try the URL directly in a browser

### Height is too small/large

Adjust the `height` parameter:
```
[roof_calculator height="1000px"]
```

Or use CSS:
```css
.roof-calculator-iframe {
    min-height: 800px;
}
```

### Address autocomplete not working

1. Check browser console for CORS errors
2. Verify DAWA API is accessible (try the URL in browser)
3. Check if a firewall is blocking the Danish API

### BBR data not loading

1. Check API credentials in `app/api/bbr/route.ts`
2. Test the API route directly: `https://your-app.vercel.app/api/bbr?addressId=TEST_ID`
3. Check BBR service status

---

## Advanced: Auto-resize iFrame

To make the iFrame automatically adjust its height based on content:

**1. Add this to your Next.js app (`app/layout.tsx`):**

```typescript
useEffect(() => {
  // Send height to parent window
  const sendHeight = () => {
    const height = document.documentElement.scrollHeight;
    window.parent.postMessage({
      type: 'roof-calculator-resize',
      height: height
    }, '*');
  };

  sendHeight();
  window.addEventListener('resize', sendHeight);

  return () => window.removeEventListener('resize', sendHeight);
}, []);
```

**2. Add this JavaScript to your WordPress page:**

```javascript
<script>
window.addEventListener('message', function(e) {
    if (e.data && e.data.type === 'roof-calculator-resize') {
        const iframe = document.querySelector('.roof-calculator-iframe');
        if (iframe && e.data.height) {
            iframe.style.height = e.data.height + 'px';
        }
    }
});
</script>
```

---

## Support

For issues:
1. Check the [troubleshooting section](#troubleshooting)
2. Review browser console for errors
3. Test the Next.js app URL directly
4. Check WordPress plugin conflicts

---

## Example WordPress Page

Here's a complete example WordPress page using the shortcode:

```html
<!-- wp:heading -->
<h2>Beregn dit tag</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Brug vores tagberegner til at få detaljerede oplysninger om din bygning fra BBR-registret.</p>
<!-- /wp:paragraph -->

<!-- wp:shortcode -->
[roof_calculator url="https://your-app.vercel.app" height="800px"]
<!-- /wp:shortcode -->

<!-- wp:paragraph -->
<p>Har du spørgsmål? Kontakt os på info@yoursite.com</p>
<!-- /wp:paragraph -->
```

---

## Summary Checklist

- [ ] Deploy Next.js app to Vercel/Netlify/your server
- [ ] Get the deployment URL
- [ ] Install WordPress plugin OR add direct iFrame code
- [ ] Update the URL in the plugin/iFrame code
- [ ] Add shortcode to your page: `[roof_calculator]`
- [ ] Test the calculator on your WordPress site
- [ ] Adjust height/width as needed
- [ ] Add custom CSS if desired

---

**You're all set!** Your roof calculator should now be embedded in your WordPress site.
