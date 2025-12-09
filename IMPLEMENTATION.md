# Implementation Guide

This document provides detailed implementation notes and guidance for the An Open Book digital archive interface.

## Architecture Overview

The application is built with a modular JavaScript architecture:

1. **data.js** - Central data store with image metadata
2. **cloud.js** - 3D positioning and drift animation engine
3. **interactions.js** - Event handling and user interactions
4. **metadata.js** - Panel rendering and formatting
5. **main.js** - Application initialization and coordination

## Core Concepts

### 3D Transform System

Images are positioned in 3D space using CSS `translate3d()`:

```javascript
tile.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
```

**Z-depth range**: -60px to +60px
- Negative Z values push images "back"
- Positive Z values bring images "forward"
- Creates subtle layering and depth perception

### Drift Animation

The drift uses sinusoidal functions for smooth, organic movement:

```javascript
const x = Math.sin((time + seed) / 8000) * 3;
const y = Math.cos((time + seed) / 12000) * 2;
```

**Key parameters**:
- `/8000` and `/12000` - Controls speed (higher = slower)
- `* 3` and `* 2` - Controls range in pixels
- `seed` - Unique offset per image creates varied motion

### Seeded Random Positioning

Uses a pseudo-random generator for reproducible layouts:

```javascript
function seededRandom(seed) {
  return function() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}
```

This ensures the cloud layout is consistent across page loads.

## Data Structure Details

### Mode-Specific Schemas

**Direct Mode** (self as subject):
```javascript
{
  mode: "direct",
  scores: {
    authenticity: 0-10,    // How genuine vs. performed
    performance: 0-10,     // Level of conscious presentation
    space_occupied: 0-10,  // Presence in frame
    vulnerability: 0-10    // Emotional openness
  },
  gaze: "camera|away|obscured|absent",
  contradictions: ["Optional contradictions"]
}
```

**Indirect Mode** (objects and traces):
```javascript
{
  mode: "indirect",
  scores: {
    presence: 0-10,              // How strongly self is implied
    ritual_significance: 0-10,   // Importance in daily life
    visual_compliance: 0-10      // Alignment with brand guidelines
  }
}
```

**Relational Mode** (others as mirrors):
```javascript
{
  mode: "relational",
  annotations: {
    relation: String,         // Who they are (without naming)
    proximity: String,        // Emotional/physical closeness
    activation: String,       // What they reveal about self
    interaction_mode: String  // "performed" | "spontaneous"
  }
}
```

**Interior Mode** (written artifacts):
```javascript
{
  mode: "interior",
  classification: {
    vulnerability: "surface|partial|deep",
    intent: "for self|for record|for someone else",
    legibility: "clear|fragmentary|private language"
  }
}
```

## Interaction Flow

### 1. Image Selection

```
User clicks image
  ↓
Previous image de-expanded (if any)
  ↓
Clicked image scales to 1.25x
  ↓
Z-index raised to 100
  ↓
Metadata panel updates with image data
  ↓
Panel color changes to mode color
```

### 2. Filtering

```
User clicks filter button
  ↓
Check if already active
  ↓
  YES: Deactivate filter, restore all opacities
  NO: Activate filter, fade non-matching images to 0.25
  ↓
Layout preserved (no reflow)
  ↓
Button shows active state (filled background)
```

### 3. Outside Click

```
User clicks cloud background
  ↓
Collapse any expanded image
  ↓
Reset metadata panel to default
  ↓
Restore default panel color
```

## Styling Details

### Transform Hierarchy

Images use multiple transform states:

1. **Base position**: `translate3d(x, y, z)`
2. **Drift offset**: Added to base position during animation
3. **Hover**: `scale(1.02) translateZ(10px)` with `!important`
4. **Expanded**: `scale(1.25)` with `!important`

The `!important` on hover/expanded prevents drift animation from overriding.

### Opacity States

- **Default**: `opacity: 1`
- **Filtered out**: `opacity: 0.25` via `.faded` class
- **Transitions**: `opacity 0.3s ease`

### Z-Index Layers

```
Navigation bar:     250
Filter bar:         200
Metadata panel:     150
Expanded image:     100
Hovered image:      10
Base images:        auto
Cloud container:    0
```

## Performance Optimizations

### 1. will-change Property

```css
.image-tile {
  will-change: transform;
}
```

Hints to browser that transform will change frequently, enabling GPU acceleration.

### 2. RequestAnimationFrame

Uses browser's native animation timing for 60fps smoothness.

### 3. Debounced Resize

```javascript
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(handleResize, 250);
});
```

Prevents excessive recalculation during window resize.

### 4. Transform Preservation

Checks if image is hovered/expanded before applying drift:

```javascript
if (!tile.matches(':hover') && !tile.classList.contains('expanded')) {
  tile.style.transform = currentTransform;
}
```

## Accessibility Features

### Keyboard Support

- **Tab**: Navigate between filter buttons
- **Enter/Space**: Activate filter button
- **Escape**: Close expanded image and reset panel

### Screen Readers

- All images have descriptive alt text: `"${title} - ${mode} mode"`
- Semantic HTML structure with proper heading hierarchy
- ARIA-friendly panel updates

### Reduced Motion

```javascript
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  stopDriftAnimation();
}
```

Respects user's motion preferences.

## Responsive Breakpoints

### Mobile (≤768px)

- Metadata panel: Full width bottom sheet
- Filter bar: Positioned above panel
- Image height: Reduced to 120px
- Touch-optimized spacing

## Extending the System

### Adding New Modes

1. Add mode color to CSS variables
2. Create mode-specific data schema
3. Add rendering function in `metadata.js`
4. Update filter bar in `index.html`
5. Add mode indicator styling

### Adding Animation Effects

Example - Add rotation to drift:

```javascript
function calculateDrift(time, seed) {
  const x = Math.sin((time + seed) / 8000) * 3;
  const y = Math.cos((time + seed) / 12000) * 2;
  const r = Math.sin((time + seed) / 10000) * 2; // Rotation in degrees
  return { x, y, r };
}
```

Then update transform:

```javascript
tile.style.transform = `
  translate3d(${baseX + drift.x}px, ${baseY + drift.y}px, ${baseZ}px)
  rotateZ(${drift.r}deg)
`;
```

### Custom Metadata Fields

Add to data objects, then render in corresponding function:

```javascript
function renderDirectScores(image) {
  let html = '<div class="panel-scores">';
  // ... existing scores ...
  if (image.custom_field) {
    html += `<p>Custom: ${image.custom_field}</p>`;
  }
  html += '</div>';
  return html;
}
```

## Troubleshooting

### Images Not Appearing

- Check console for JavaScript errors
- Verify `archiveData` is defined before `initializeCloud()` runs
- Confirm image paths are correct in `data.js`

### Animation Stuttering

- Reduce number of images (target <200)
- Simplify drift calculation
- Check if GPU acceleration is enabled
- Verify `will-change: transform` is applied

### Layout Breaking on Resize

- Ensure `handleResize()` is properly debounced
- Check that container bounds are recalculated
- Verify `position: absolute` is maintained on tiles

### Filter Not Working

- Confirm filter buttons have `data-mode` attribute
- Check that image tiles have matching `data-mode` values
- Verify `.faded` class is properly defined in CSS

## Testing Checklist

- [ ] Images load and position correctly
- [ ] Drift animation runs smoothly
- [ ] Click to expand works
- [ ] Click outside collapses
- [ ] Metadata panel updates correctly for all modes
- [ ] All four filters work
- [ ] Filters toggle off when clicked again
- [ ] Hover states function
- [ ] Keyboard navigation works
- [ ] Escape key closes expanded image
- [ ] Mobile responsive layout
- [ ] Reduced motion preference respected
- [ ] Cross-browser compatibility (Chrome, Firefox, Safari, Edge)

## Future Enhancements

Potential additions beyond the current scope:

- Search/text filter functionality
- Date range filtering
- Keyboard navigation between images
- Permalink to specific images
- Export/share functionality
- Fullscreen image view
- Image comparison mode
- Timeline visualization
- Analytics dashboard
