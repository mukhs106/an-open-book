// Interactions Module
// Handles hover, click, expand, and filter interactions

let currentFilter = null;
let expandedImage = null;

/**
 * Get image data by ID
 */
function getImageData(imageId) {
  return archiveData.find(img => img.id === imageId);
}

/**
 * Expand image and update metadata panel
 */
function expandImage(imageElement) {
  // Remove expanded class from any previously expanded image
  if (expandedImage) {
    expandedImage.classList.remove('expanded');
  }

  // Add expanded class to clicked image
  imageElement.classList.add('expanded');
  expandedImage = imageElement;

  // Get image data and update metadata panel
  const imageData = getImageData(imageElement.dataset.id);
  if (imageData) {
    updateMetadataPanel(imageData);
  }
}

/**
 * Collapse expanded image
 */
function collapseImage() {
  if (expandedImage) {
    expandedImage.classList.remove('expanded');
    expandedImage = null;
  }
}

/**
 * Handle image click
 */
function handleImageClick(event) {
  event.stopPropagation();
  const tile = event.currentTarget;

  // If clicking the already expanded image, do nothing
  if (tile.classList.contains('expanded')) {
    return;
  }

  expandImage(tile);
}

/**
 * Handle click outside images (collapse)
 */
function handleOutsideClick(event) {
  // Check if click is on cloud container (not on an image)
  if (event.target.id === 'cloud-container') {
    collapseImage();
    resetMetadataPanel();
  }
}

/**
 * Handle filter button click
 */
function handleFilterClick(event) {
  const button = event.currentTarget;
  const mode = button.dataset.mode;

  // Toggle filter
  if (currentFilter === mode) {
    // Deactivate filter
    currentFilter = null;
    button.classList.remove('active');
    clearFilter();
  } else {
    // Activate new filter
    currentFilter = mode;

    // Remove active class from all buttons
    document.querySelectorAll('.filter-button').forEach(btn => {
      btn.classList.remove('active');
    });

    // Add active class to clicked button
    button.classList.add('active');

    // Apply filter
    applyFilter(mode);
  }
}

/**
 * Apply filter to images
 */
function applyFilter(mode) {
  document.querySelectorAll('.image-tile').forEach(tile => {
    if (tile.dataset.mode === mode) {
      tile.classList.remove('faded');
    } else {
      tile.classList.add('faded');
    }
  });
}

/**
 * Clear all filters
 */
function clearFilter() {
  document.querySelectorAll('.image-tile').forEach(tile => {
    tile.classList.remove('faded');
  });
}

/**
 * Reset metadata panel to default state
 */
function resetMetadataPanel() {
  const panel = document.getElementById('metadata-panel');
  panel.style.color = '#1a1a1a';

  panel.innerHTML = `
    <h3 class="panel-title">Archive</h3>
    <p class="panel-date">Select an image</p>
    <div class="panel-divider"></div>
    <p class="panel-notes">
      This archive documents identity in four modes: directly (the self as subject),
      indirectly (objects and traces), relationally (others as mirrors), and
      interiorly (notes that reveal what images cannot).
      <br><br>
      Click any image to view its metadata and scores.
    </p>
  `;
}

/**
 * Initialize all interaction event listeners
 */
function initializeInteractions() {
  // Image click handlers
  document.addEventListener('click', (event) => {
    const tile = event.target.closest('.image-tile');
    if (tile) {
      handleImageClick(event);
    }
  });

  // Outside click handler
  document.getElementById('cloud-container').addEventListener('click', handleOutsideClick);

  // Filter button handlers
  document.querySelectorAll('.filter-button').forEach(button => {
    button.addEventListener('click', handleFilterClick);
  });

  // Keyboard accessibility for filter buttons
  document.querySelectorAll('.filter-button').forEach(button => {
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleFilterClick(event);
      }
    });
  });

  // Escape key to collapse expanded image
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      collapseImage();
      resetMetadataPanel();
    }
  });
}
