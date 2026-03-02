# How to Add Your Profile Image

## Steps:

1. **Save your professional photo** (the one you shared in chat) to your computer

2. **Rename it to:** `profile.jpg`

3. **Copy it to this location:**

   ```
   portfolio-blog/public/assets/profile.jpg
   ```

4. **The image will automatically appear** on your portfolio website with:
   - Circular frame with blue glow effect
   - Hover animation
   - Responsive sizing (280px on desktop, 200px on mobile)

## Alternative: If you prefer PNG format

1. Save as `profile.png` instead
2. Copy to `portfolio-blog/public/assets/profile.png`
3. Update line 40 in `src/App.vue`:
   ```html
   <img
     src="/assets/profile.png"
     alt="Jane Ann Elson - UI Developer"
     class="profile-image"
   />
   ```

## Current Status

The code is already configured to use `/assets/profile.jpg`. Just add your image file and it will work!

## Image Specifications

- **Format:** JPG, PNG, or WebP
- **Recommended size:** 500x500px or larger (square)
- **Aspect ratio:** 1:1 (square) works best
- **File size:** Keep under 500KB for fast loading

The image will be automatically:

- Cropped to circular shape
- Styled with blue border and glow effects
- Optimized for retina displays
