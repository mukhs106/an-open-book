// Main Initialization Module
// Coordinates initialization of all systems

/**
 * Main initialization function
 */
function init() {
  console.log('Initializing archive interface...');

  // Initialize cloud layout and animation
  initializeCloud();

  // Initialize interaction handlers
  initializeInteractions();

  console.log('Archive interface ready');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM is already ready
  init();
}
