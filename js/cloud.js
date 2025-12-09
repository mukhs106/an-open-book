// Cloud Layout and Animation Module
// Handles 3D positioning and drift animation for image tiles

let animationFrame;
let startTime = Date.now();

/**
 * Seeded random number generator for reproducible positions
 */
function seededRandom(seed) {
  return function() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

/**
 * Generate position within cloud bounds
 */
function generatePosition(bounds, seed) {
  const random = seededRandom(seed);

  return {
    x: bounds.minX + random() * (bounds.maxX - bounds.minX),
    y: bounds.minY + random() * (bounds.maxY - bounds.minY),
    z: bounds.minZ + random() * (bounds.maxZ - bounds.minZ)
  };
}

/**
 * Get image dimensions based on aspect ratio
 */
function getImageDimensions(aspectRatio, baseHeight = 200) {
  const ratios = {
    '1:1': { width: baseHeight, height: baseHeight },
    '2:3': { width: baseHeight * (2/3), height: baseHeight },
    '9:16': { width: baseHeight * (9/16), height: baseHeight }
  };

  return ratios[aspectRatio] || ratios['2:3'];
}

/**
 * Create image tile DOM element
 */
function createImageTile(imageData, position) {
  const container = document.getElementById('cloud-container');

  // Create tile wrapper
  const tile = document.createElement('div');
  tile.className = 'image-tile';
  tile.dataset.id = imageData.id;
  tile.dataset.mode = imageData.mode;
  tile.dataset.baseX = position.x;
  tile.dataset.baseY = position.y;
  tile.dataset.baseZ = position.z;

  // Create image element
  const img = document.createElement('img');
  img.src = imageData.src;
  img.alt = `${imageData.title} - ${imageData.mode} mode`;

  // Create label
  const label = document.createElement('div');
  label.className = 'image-label';

  const modeIndicator = document.createElement('div');
  modeIndicator.className = `mode-indicator ${imageData.mode}`;

  const titleText = document.createElement('span');
  titleText.textContent = imageData.title;

  label.appendChild(modeIndicator);
  label.appendChild(titleText);

  // Assemble tile
  tile.appendChild(img);
  tile.appendChild(label);

  // Set initial position
  tile.style.transform = `translate3d(${position.x}px, ${position.y}px, ${position.z}px)`;
  tile.style.willChange = 'transform';

  container.appendChild(tile);
}

/**
 * Initialize cloud layout
 */
function initializeCloud() {
  const container = document.getElementById('cloud-container');
  const bounds = container.getBoundingClientRect();

  // Define cloud bounds with padding
  const cloudBounds = {
    minX: bounds.width * 0.05,
    maxX: bounds.width * 0.75,
    minY: bounds.height * 0.1,
    maxY: bounds.height * 0.8,
    minZ: -60,
    maxZ: 60
  };

  // Create tiles for each image
  archiveData.forEach((image, index) => {
    const position = generatePosition(cloudBounds, index * 1000);
    createImageTile(image, position);
  });

  // Start drift animation
  startDriftAnimation();
}

/**
 * Calculate drift offset for smooth sinusoidal movement
 */
function calculateDrift(time, seed) {
  const x = Math.sin((time + seed) / 8000) * 3;
  const y = Math.cos((time + seed) / 12000) * 2;
  return { x, y };
}

/**
 * Start continuous drift animation
 */
function startDriftAnimation() {
  function animate() {
    const elapsed = Date.now() - startTime;

    document.querySelectorAll('.image-tile').forEach((tile, index) => {
      // Skip if expanded (let CSS handle it)
      if (tile.classList.contains('expanded')) {
        animationFrame = requestAnimationFrame(animate);
        return;
      }

      const baseX = parseFloat(tile.dataset.baseX);
      const baseY = parseFloat(tile.dataset.baseY);
      const baseZ = parseFloat(tile.dataset.baseZ);

      // Calculate drift offset with unique seed per tile
      const seed = index * 1000;
      const drift = calculateDrift(elapsed, seed);

      // Apply transform with drift
      const currentTransform = `translate3d(${baseX + drift.x}px, ${baseY + drift.y}px, ${baseZ}px)`;

      // Only update if not hovering (preserve hover transform)
      if (!tile.matches(':hover')) {
        tile.style.transform = currentTransform;
      }
    });

    animationFrame = requestAnimationFrame(animate);
  }

  animate();
}

/**
 * Stop drift animation
 */
function stopDriftAnimation() {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
  }
}

/**
 * Handle window resize
 */
function handleResize() {
  const container = document.getElementById('cloud-container');
  const bounds = container.getBoundingClientRect();

  const cloudBounds = {
    minX: bounds.width * 0.05,
    maxX: bounds.width * 0.75,
    minY: bounds.height * 0.1,
    maxY: bounds.height * 0.8,
    minZ: -60,
    maxZ: 60
  };

  // Recalculate positions proportionally
  document.querySelectorAll('.image-tile').forEach((tile, index) => {
    const newPosition = generatePosition(cloudBounds, index * 1000);

    tile.dataset.baseX = newPosition.x;
    tile.dataset.baseY = newPosition.y;
    tile.dataset.baseZ = newPosition.z;
  });
}

// Debounce resize handler
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(handleResize, 250);
});

// Handle reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  stopDriftAnimation();
}
