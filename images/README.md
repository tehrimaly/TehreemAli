# Images folder

## How to add your profile photo

1. Add a photo named `tehreem.jpg` (or `.png`) to this folder
   - Recommended: at least 400×400px, square crop, facing camera
   - The hero shows it in a circle, so a centered face works best

2. In `index.html`, find the `hero-portrait-placeholder` div and replace it with:
   ```html
   <img src="images/tehreem.jpg" alt="Tehreem Ali">
   ```

3. In `index.html`, find the `about-portrait-placeholder` div and replace it with:
   ```html
   <img src="images/tehreem.jpg" alt="Tehreem Ali">
   ```

## How to add project screenshots

For each project in `work.html`, find the comment like:
```html
<!-- To add a real image: <img src="images/hifazat.jpg" ...> -->
```

Name your screenshots:
- `images/hifazat.jpg`
- `images/ddos.jpg`
- `images/langgraph.jpg`
- `images/autolux.jpg`
- `images/aura.jpg`
- `images/gesturecontrol.jpg`

Then uncomment the `<img>` tag and remove the `<svg>` block above it.
