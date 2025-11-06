# Ibtihaj Tea Landing Page - Deployment Guide

## Overview
Your production-ready website has been built and is ready to deploy. The dist folder contains all files needed to run your site on any hosting provider.

## Build Information
- **Build Date**: November 5, 2025
- **Total Size**: 2.7 MB (uncompressed)
- **Compressed Size**: ~2.0 MB (tar.gz or zip)
- **Files Included**:
  - `dist/public/index.html` - Main HTML file
  - `dist/public/assets/index-*.css` - Compiled styles
  - `dist/public/assets/index-*.js` - Compiled JavaScript
  - `dist/public/200g-packaging.png` - Product image
  - `dist/public/500g-packaging.png` - Product image
  - `dist/public/ibtihaj-logo.png` - Brand logo
  - `dist/index.js` - Server entry point

## Deployment Options

### Option 1: Vercel (Recommended for Static Sites)
1. Go to https://vercel.com and sign up
2. Click "New Project"
3. Select "Other" and upload the `dist` folder
4. Configure custom domain in Vercel dashboard
5. Deploy - your site goes live instantly

### Option 2: Netlify
1. Go to https://netlify.com and sign up
2. Click "Add new site" → "Deploy manually"
3. Drag and drop the `dist/public` folder
4. Configure custom domain in Netlify dashboard
5. Your site is live!

### Option 3: AWS S3 + CloudFront
1. Create an S3 bucket
2. Upload contents of `dist/public` folder
3. Enable static website hosting
4. Create CloudFront distribution
5. Point custom domain to CloudFront distribution

### Option 4: Traditional Web Hosting (cPanel/FTP)
1. Extract the dist.zip file
2. Upload contents of `dist/public` folder to your hosting via FTP
3. Point your custom domain to the hosting server
4. Your site is live!

### Option 5: GitHub Pages + Custom Domain
1. Create a GitHub repository
2. Push the `dist/public` folder contents
3. Enable GitHub Pages in repository settings
4. Configure custom domain in GitHub Pages settings
5. Update DNS records for your domain

## Custom Domain Setup

### For Vercel/Netlify:
1. Go to your hosting dashboard
2. Find "Domains" or "Custom Domains" section
3. Add your domain name
4. Follow instructions to update DNS records
5. Usually takes 5-30 minutes to propagate

### For Traditional Hosting:
1. Log in to your domain registrar (GoDaddy, Namecheap, etc.)
2. Go to DNS settings
3. Update A record to point to your hosting IP address
4. Wait for DNS propagation (5 minutes to 48 hours)

### DNS Configuration Example:
```
Type: A
Name: @ (or your domain)
Value: [Your hosting provider's IP address]
TTL: 3600
```

## File Structure Explanation

```
dist/
├── public/                          # Static files to serve
│   ├── index.html                   # Main page
│   ├── assets/
│   │   ├── index-*.css              # Compiled styles
│   │   └── index-*.js               # Compiled JavaScript
│   ├── 200g-packaging.png           # Product image
│   ├── 500g-packaging.png           # Product image
│   └── ibtihaj-logo.png             # Brand logo
└── index.js                         # Server entry point (optional)
```

**Important**: Upload only the contents of `dist/public` folder to your hosting, not the entire dist folder.

## Pre-Deployment Checklist

- [ ] All images are displaying correctly
- [ ] Links work (Messenger, WhatsApp, Phone, Social)
- [ ] Responsive design works on mobile
- [ ] Page loads quickly
- [ ] No console errors in browser dev tools
- [ ] All text is readable and properly formatted
- [ ] Buttons are clickable and functional

## Testing Before Going Live

1. **Local Testing**:
   ```bash
   cd dist/public
   python3 -m http.server 8000
   ```
   Visit http://localhost:8000 in your browser

2. **Mobile Testing**:
   - Test on iPhone and Android devices
   - Check touch interactions
   - Verify responsive layout

3. **Link Testing**:
   - Click Messenger button
   - Test phone call link
   - Verify WhatsApp link
   - Check social media links

## Performance Optimization Tips

1. **Image Optimization**: All images are already optimized
2. **Caching**: Enable browser caching in hosting settings
3. **Compression**: Enable gzip compression on your server
4. **CDN**: Use a CDN service for faster global delivery

## Troubleshooting

### Site shows blank page
- Check browser console for errors (F12)
- Verify all files are uploaded correctly
- Clear browser cache and reload

### Images not loading
- Verify image files are in the same directory as HTML
- Check file permissions (should be readable)
- Verify image paths in HTML are correct

### Links not working
- Test on mobile device
- Check WhatsApp format: wa.me/8801635545377
- Verify phone number format

### Site is slow
- Enable compression on server
- Use a CDN service
- Minimize database queries (if applicable)

## Support & Updates

To make changes to your site:
1. Contact the development team
2. Updates will be rebuilt and redeployed
3. Changes typically go live within hours

## Security Notes

- This is a static site (no backend database)
- No sensitive data is stored
- HTTPS is recommended (most hosting providers offer free SSL)
- Regular backups are recommended

## File Checksums (for verification)

```
ibtihaj-dist.tar.gz: f7410a69a4735eebdab29d55f14971c9
ibtihaj-dist.zip: da75155c7e76a7dd4d9f9ffe29d348e6
```

---

**Ready to deploy? Choose your hosting provider and follow the steps above!**

For questions or support, contact your development team.
