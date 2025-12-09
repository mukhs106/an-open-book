# An Open Book: Digital Archive

A generative, cloud-like 3D archive interface for an identity documentation project. Images from four modes (Direct, Indirect, Relational, Interior) float in a softly shifting volumetric field.

## Overview

The website is an interactive, spatial archive of images documenting different facets of identity—direct, indirect, relational, and imagined. Each image carries metadata and is presented as part of a softly shifting 3D field, enabling viewers to navigate an identity not as a fixed narrative but as a drifting, accumulated presence.

## Features

- **3D Volumetric Cloud Layout**: Images positioned in 3D space using CSS transforms
- **Drift Animation**: Subtle sinusoidal movement creating atmospheric motion
- **Four Modes**: Direct, Indirect, Relational, and Interior documentation
- **Interactive Filtering**: Filter images by mode while preserving spatial layout
- **Metadata Panel**: Dynamic panel displaying mode-specific scores and annotations
- **Responsive Design**: Optimized for desktop and mobile viewing

## The Four Modes

| Mode | Color | Description |
|------|-------|-------------|
| **Direct** | Black (#1a1a1a) | Images where the self appears |
| **Indirect** | Dark Olive Green (#3d4a3a) | Objects, spaces, traces |
| **Relational** | Dark Blue (#1e3a5f) | Others whose presence reveals the self |
| **Interior** | Dark Purple (#3d2a4a) | Notes and written artifacts |

## Project Structure

```
/project-root
│
├── index.html          # Main HTML structure
│
├── /css
│   └── styles.css      # Complete styling
│
├── /js
│   ├── data.js         # Image metadata array
│   ├── cloud.js        # Layout algorithm & drift animation
│   ├── interactions.js # Hover, click, filter logic
│   ├── metadata.js     # Panel update functions
│   └── main.js         # Initialization
│
└── /images             # Image assets
```

## Tech Stack

- **HTML5**: Semantic structure
- **CSS3**: Custom properties, transforms, transitions
- **Vanilla JavaScript**: No framework dependencies
- **Google Fonts**: Instrument Serif typography

## Getting Started

1. **Clone or download this repository**

2. **Add your images** to the `/images` directory

3. **Update image data** in `js/data.js` with your own metadata

4. **Open `index.html`** in a modern web browser

## Customization

### Adding Images

Edit `js/data.js` and add image objects following this structure:

```javascript
{
  id: "img_xxx",
  src: "images/your-image.jpg",
  title: "Image title",
  date: "2024-03-15",
  aspect_ratio: "2:3",  // Options: "1:1", "2:3", "9:16"
  mode: "direct",        // Options: "direct", "indirect", "relational", "interior"
  scores: { ... },       // Mode-specific scoring
  notes: "Descriptive notes"
}
```

### Adjusting Colors

Modify CSS custom properties in `css/styles.css`:

```css
:root {
  --color-direct: #1a1a1a;
  --color-indirect: #3d4a3a;
  --color-relational: #1e3a5f;
  --color-interior: #3d2a4a;
}
```

### Adjusting Animation

Modify drift parameters in `js/cloud.js`:

```javascript
function calculateDrift(time, seed) {
  const x = Math.sin((time + seed) / 8000) * 3;  // Adjust divisor for speed
  const y = Math.cos((time + seed) / 12000) * 2; // Adjust multiplier for range
  return { x, y };
}
```

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Accessibility

- Keyboard navigation supported (Tab, Enter, Escape)
- Screen reader friendly metadata
- Respects `prefers-reduced-motion` setting
- Alt text for all images
- WCAG 2.1 AA compliant color contrast

## Performance

- GPU-accelerated CSS transforms
- RequestAnimationFrame for smooth animation
- Debounced resize handling
- Optimized for up to 200 images

## License

This project is part of "Brand Guidelines for a Self" identity documentation project.

## Credits

Design and concept by [Your Name]
Built with vanilla JavaScript, CSS3, and HTML5
Typography: Instrument Serif by Google Fonts
