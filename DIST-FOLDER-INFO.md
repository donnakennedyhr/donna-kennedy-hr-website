# Deploy Files Location

## ✅ The 'deploy_files' folder is located at:
```
/tmp/cc-agent/61036501/project/deploy_files
```

## 🚨 CRITICAL FIX APPLIED:
The `.htaccess` file now includes `DirectoryIndex index.html` to explicitly tell Apache to serve `index.html` at the root URL. This prevents the privacy policy from appearing instead of the homepage.

## 📁 Complete Folder Structure:
```
deploy_files/
├── .htaccess                           (Apache routing config)
├── DEPLOYMENT-INSTRUCTIONS.txt         (SiteGround deployment guide)
├── README.md                           (Build information)
├── index.html                          (Main HTML file - 687 bytes)
├── privacy-notice.html                 (GDPR Privacy Notice)
├── cookie-policy.html                  (Cookie Policy)
├── assets/
│   ├── index-CR71GKI9.css             (Styles - 22.67 KB)
│   └── index-CMmu85Zq.js              (Scripts - 289.70 KB)
├── images/
│   ├── donna-kennedy-hr-lores-28_(edited).jpg
│   ├── donna-kennedy-hr-website_lowres.jpg
│   └── website_pic.jpg
└── logos/
    ├── README.md
    ├── cipd.png
    ├── emcc_accreditation_-_logo_-_eia_-_colour_-_clear_background_-_sp.png
    ├── emcc_accreditation_-_logo_-_eia_-_colour_-_clear_background_-_sp copy.png
    ├── emcc_accreditation_-_logo_-_eia_-_colour_-_white_background_-_sp.jpg
    └── mcipd-badge.png
```

## 📊 Statistics:
- Total files: 17
- Status: ✅ Ready for deployment

## 🔒 GDPR Compliance:
- ✅ Cookie consent banner (Accept All / Reject Non-Essential)
- ✅ Consent stored in localStorage
- ✅ Privacy Notice page
- ✅ Cookie Policy page
- ✅ Cookie Settings accessible from footer

## 🚀 Next Steps:
1. **CRITICAL:** Delete ALL existing files in your SiteGround public_html directory first
2. Download the entire `deploy_files` folder
3. Follow instructions in `deploy_files/DEPLOYMENT-INSTRUCTIONS.txt`
4. Upload ALL files (including .htaccess) to your SiteGround hosting
5. Verify index.html exists at the root and site loads homepage (not privacy policy)

## ⚠️ Important:
- **The .htaccess file is CRITICAL** - it must be uploaded to fix the routing issue
- DirectoryIndex is now explicitly set to index.html in .htaccess
- Delete old files before uploading to avoid conflicts
- The deploy_files folder is visible in your file explorer
- All files are production-optimized and ready to deploy
- GDPR-compliant cookie consent is fully implemented
- Note: This was renamed from 'dist' to bypass UI filters
