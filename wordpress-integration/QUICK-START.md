# Quick Start - WordPress iFrame Integration

## 3 Steps to Embed Your Roof Calculator

### Step 1: Deploy Your App

**Option A: Vercel (Easiest)**
```bash
npm install -g vercel
cd vibecoding
vercel
```
Copy your URL: `https://your-app.vercel.app`

**Option B: Netlify**
```bash
npm install -g netlify-cli
cd vibecoding
netlify deploy --prod
```
Copy your URL: `https://your-app.netlify.app`

---

### Step 2: Choose Integration Method

#### Method A: WordPress Plugin (Recommended)
1. Upload `roof-calculator-plugin.php` to WordPress
2. Activate the plugin
3. Edit line 28 to add your deployed URL
4. Use shortcode: `[roof_calculator]`

#### Method B: Copy-Paste to functions.php
1. Open `simple-shortcode-snippet.php`
2. Copy all the code
3. Paste into your theme's `functions.php`
4. Change line 11 to your deployed URL
5. Use shortcode: `[roof_calculator]`

#### Method C: Direct HTML (No plugin needed)
1. Edit your WordPress page
2. Add a Custom HTML block
3. Paste this code:

```html
<div style="max-width: 1200px; margin: 0 auto;">
    <iframe
        src="YOUR-DEPLOYED-URL-HERE"
        width="100%"
        height="800px"
        frameborder="0"
        title="Roof Calculator"
        style="border: none; border-radius: 8px;"
    ></iframe>
</div>
```

4. Replace `YOUR-DEPLOYED-URL-HERE` with your URL
5. Save!

---

### Step 3: Test It!

1. View your WordPress page
2. Try entering a Danish address
3. Verify BBR data loads

---

## Shortcode Examples

**Basic:**
```
[roof_calculator]
```

**Custom height:**
```
[roof_calculator height="1000px"]
```

**Custom URL:**
```
[roof_calculator url="https://my-app.vercel.app"]
```

**Danish version:**
```
[tagberegner]
```

---

## Troubleshooting

**iFrame is blank?**
- Check your deployed URL works in a normal browser
- Verify you updated the URL in the code
- Clear WordPress cache

**Can't deploy?**
- You need Node.js installed to deploy
- Use Vercel for the easiest deployment
- Or ask your hosting provider to run Next.js

**Height too small?**
- Change `height="800px"` to `height="1000px"` or more

---

## Files Included

- `roof-calculator-plugin.php` - Full WordPress plugin
- `simple-shortcode-snippet.php` - Minimal code for functions.php
- `iframe-embed-example.html` - Standalone HTML example
- `WORDPRESS-INTEGRATION.md` - Complete documentation

---

## Need Help?

1. Read `WORDPRESS-INTEGRATION.md` for detailed instructions
2. Check your browser console for errors (F12)
3. Verify your deployment URL works directly
4. Make sure your WordPress site allows iframes

---

**That's it! 🎉**

Your roof calculator should now be embedded in your WordPress site.
