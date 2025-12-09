// Metadata Panel Module
// Handles metadata display and formatting for different modes

/**
 * Get mode color
 */
function getModeColor(mode) {
  const colors = {
    direct: '#1a1a1a',
    indirect: '#3d4a3a',
    relational: '#1e3a5f',
    interior: '#3d2a4a'
  };
  return colors[mode] || '#1a1a1a';
}

/**
 * Format date for display
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Capitalize first letter
 */
function capitalizeFirst(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

/**
 * Render Direct Mode scores
 */
function renderDirectScores(image) {
  let html = '<div class="panel-scores">';
  html += `<p>Authenticity: ${image.scores.authenticity}/10</p>`;
  html += `<p>Performance: ${image.scores.performance}/10</p>`;
  html += `<p>Space Occupied: ${image.scores.space_occupied}/10</p>`;
  html += `<p>Vulnerability: ${image.scores.vulnerability}/10</p>`;
  html += '</div>';

  if (image.gaze) {
    html += `<p class="panel-gaze">Gaze: ${image.gaze}</p>`;
  }

  return html;
}

/**
 * Render Indirect Mode scores
 */
function renderIndirectScores(image) {
  let html = '<div class="panel-scores">';
  html += `<p>Presence: ${image.scores.presence}/10</p>`;
  html += `<p>Ritual Significance: ${image.scores.ritual_significance}/10</p>`;
  html += `<p>Visual Compliance: ${image.scores.visual_compliance}/10</p>`;
  html += '</div>';

  return html;
}

/**
 * Render Relational Mode annotations
 */
function renderRelationalAnnotations(image) {
  let html = '<div class="panel-annotations">';
  html += `<p><strong>Relation:</strong> ${image.annotations.relation}</p>`;
  html += `<p><strong>Proximity:</strong> ${image.annotations.proximity}</p>`;
  html += `<p><strong>Activation:</strong> ${image.annotations.activation}</p>`;
  html += `<p><strong>Mode:</strong> ${image.annotations.interaction_mode}</p>`;
  html += '</div>';

  return html;
}

/**
 * Render Interior Mode classification
 */
function renderInteriorClassification(image) {
  let html = '<div class="panel-classification">';
  html += `<p><strong>Vulnerability:</strong> ${image.classification.vulnerability}</p>`;
  html += `<p><strong>Intent:</strong> ${image.classification.intent}</p>`;
  html += `<p><strong>Legibility:</strong> ${image.classification.legibility}</p>`;
  html += '</div>';

  return html;
}

/**
 * Update metadata panel with image data
 */
function updateMetadataPanel(image) {
  const panel = document.getElementById('metadata-panel');
  const modeColor = getModeColor(image.mode);

  // Update panel text color
  panel.style.color = modeColor;

  // Build basic content
  let content = `
    <h3 class="panel-title">${image.title}</h3>
    <p class="panel-date">${formatDate(image.date)}</p>
    <p class="panel-mode">${capitalizeFirst(image.mode)}</p>
    <div class="panel-divider"></div>
  `;

  // Add mode-specific content
  switch(image.mode) {
    case 'direct':
      content += renderDirectScores(image);
      break;
    case 'indirect':
      content += renderIndirectScores(image);
      break;
    case 'relational':
      content += renderRelationalAnnotations(image);
      break;
    case 'interior':
      content += renderInteriorClassification(image);
      break;
  }

  // Add notes (all modes)
  if (image.notes) {
    content += `<p class="panel-notes">${image.notes}</p>`;
  }

  // Add contradictions (primarily direct mode)
  if (image.contradictions && image.contradictions.length > 0) {
    content += `
      <div class="panel-contradictions">
        <p class="contradictions-label">Contradictions:</p>
        <ul>
          ${image.contradictions.map(c => `<li>${c}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  panel.innerHTML = content;
}
