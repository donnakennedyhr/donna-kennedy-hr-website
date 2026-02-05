# Logo Upload Guide

## Step 1: Upload Your Logo Files

### Where to Place Files
Upload your logo files to: **`public/logos/`**

### Recommended File Names
- `cipd-logo.png` - CIPD logo
- `emcc-logo.png` - EMCC logo
- `donna-kennedy-logo.png` - Your personal/business logo (optional)

### File Requirements
- **Format**: PNG with transparent background (preferred) or SVG
- **Size**: Keep under 200KB for fast loading
- **Dimensions**: At least 300x300px or larger for clarity
- **Background**: Transparent PNG works best for professional logos

---

## Step 2: How to Use Logos in Your Website

### Option A: Add Logo Section to About Page

The file `src/components/LogoSection.tsx` has been created with CIPD and EMCC logos ready to display.

To add it to your About page:

1. Open `src/pages/AboutPage.tsx`
2. Import the component at the top:
   ```typescript
   import LogoSection from '../components/LogoSection';
   ```
3. Add it anywhere in the page, for example after the "Professional Standards" section:
   ```typescript
   <LogoSection />
   ```

### Option B: Add Logos to Footer

Edit `src/components/Footer.tsx` and add this section before the copyright notice:

```typescript
<div className="border-t border-white/10 pt-8 mt-8">
  <div className="flex items-center justify-center space-x-8">
    <img
      src="/logos/cipd-logo.png"
      alt="CIPD"
      className="h-12 object-contain opacity-70 hover:opacity-100 transition-opacity"
    />
    <img
      src="/logos/emcc-logo.png"
      alt="EMCC"
      className="h-12 object-contain opacity-70 hover:opacity-100 transition-opacity"
    />
  </div>
</div>
```

### Option C: Add Your Personal Logo to Navigation

If you want to replace the text logo in the navigation with your image:

Edit `src/components/Navigation.tsx` and replace the text logo section:

```typescript
<Link to="/" className="flex items-center space-x-2">
  <img
    src="/logos/donna-kennedy-logo.png"
    alt="Donna Kennedy HR"
    className="h-10 object-contain"
  />
</Link>
```

---

## Step 3: Verify Your Logos Display Correctly

After uploading your logo files:

1. The logos will automatically be accessible at `/logos/filename.png`
2. No need to restart the dev server - just refresh your browser
3. Check that logos appear crisp and properly sized

---

## Quick Reference: File Paths

When referencing logos in your code:

```typescript
// For files in public/logos/
src="/logos/cipd-logo.png"
src="/logos/emcc-logo.png"
src="/logos/donna-kennedy-logo.png"
```

The `/` at the start means "from the public folder" - Vite handles this automatically!

---

## Troubleshooting

**Logo not showing?**
- Check the file name matches exactly (case-sensitive!)
- Ensure the file is in `public/logos/` directory
- Try refreshing your browser with Ctrl+Shift+R (hard refresh)

**Logo too big/small?**
- Adjust the height class: `h-12` (change number: h-8, h-16, h-20, etc.)
- Or set specific dimensions: `className="w-48 h-24"`

**Logo looks blurry?**
- Use a higher resolution image (at least 2x the display size)
- Try SVG format for perfect scaling at any size
