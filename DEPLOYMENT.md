# Deployment to GitHub Pages

## Quick Setup

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Local Program Synthesizer"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/local-program-synthesizer.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** tab
   - Scroll to **Pages** section
   - Under **Source**, select `main` branch
   - Select `/ (root)` folder
   - Click **Save**

3. **Access Your App**
   - Wait 1-2 minutes for deployment
   - Visit: `https://YOUR_USERNAME.github.io/local-program-synthesizer/`

## Manual Deployment

### Option 1: GitHub Pages (Recommended)

Follow the Quick Setup above.

### Option 2: Netlify

1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop the entire project folder
3. Your site is live instantly

### Option 3: Vercel

1. Create account at [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy with one click

### Option 4: Local Server

For local testing:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## File Structure for Deployment

Ensure these files are in your repository root:

```
/
├── index.html          (required)
├── js/
│   ├── app.js
│   ├── parser.js
│   ├── generator.js
│   ├── validator.js
│   └── templates.js
├── README.md
└── DEPLOYMENT.md
```

## CDN Dependencies

The app uses these CDN-hosted libraries:
- Pyodide (Python runtime): `https://cdn.jsdelivr.net/pyodide/v0.24.1/full/`
- JSZip: `https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js`

**No internet? **The app won't work offline due to Pyodide dependency. For fully offline operation, you would need to:
1. Download Pyodide locally (~30MB)
2. Download JSZip locally
3. Update script tags in `index.html`

## Troubleshooting

### "Module not found" errors
- Ensure all JS files are in the `js/` folder
- Check that file paths are correct in `index.html`

### Pyodide fails to load
- Check browser console for CORS errors
- Ensure you're accessing via HTTP/HTTPS (not `file://`)
- Clear browser cache and reload

### GitHub Pages not updating
- Go to Settings → Pages
- Check deployment status
- Wait 2-3 minutes after pushing changes
- Clear browser cache

### Cross-Origin errors
- Must be served via HTTP/HTTPS
- Use local server for testing (see Option 4 above)
- Cannot open `index.html` directly in browser

## Custom Domain

To use a custom domain with GitHub Pages:

1. Add a `CNAME` file to repository root:
   ```
   yourdomain.com
   ```

2. Configure DNS with your domain provider:
   - Add A record pointing to GitHub Pages IPs
   - Or add CNAME record pointing to `YOUR_USERNAME.github.io`

3. Enable HTTPS in GitHub Pages settings

## Performance Tips

- GitHub Pages has CDN caching
- First load initializes Pyodide (~3-5 seconds)
- Subsequent operations are fast
- Consider adding loading indicator

## Updating Your Deployment

```bash
# Make changes to files
git add .
git commit -m "Update: description of changes"
git push

# GitHub Pages auto-deploys in 1-2 minutes
```

## Analytics (Optional)

Add Google Analytics to `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_TRACKING_ID');
</script>
```

## Security Headers

For production, consider adding these headers (via Netlify/Vercel):

```
Content-Security-Policy: default-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com; script-src 'self' 'unsafe-eval' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
```

Note: Pyodide requires `'unsafe-eval'` in CSP.

## Support

If deployment fails:
1. Check browser console for errors
2. Verify all files committed to repository
3. Ensure GitHub Pages is enabled
4. Test locally first

---

**Your app is now live and accessible worldwide!** 🚀
