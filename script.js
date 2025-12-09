// ===== DEMO DATA =====
const images = [
    {
        id: 1,
        src: 'https://via.placeholder.com/400x600/3d4a3a/ffffff?text=Image+1',
        title: 'Fragment of Memory',
        subheader: 'Translation Study #1',
        description: 'An exploration of indirect translation through visual metaphor. The act of translating memory into image, and image into language.',
        tags: ['indirect', 'memory', 'metaphor'],
        timestamp: '2024.03.12',
        mode: 'indirect',
        aspectRatio: '2:3'
    },
    {
        id: 2,
        src: 'https://via.placeholder.com/400x400/000000/ffffff?text=Image+2',
        title: 'Self Portrait in Mirror',
        subheader: 'Direct Translation',
        description: 'A direct representation of self, unmediated by metaphor or symbol. The subject looks back at the viewer.',
        tags: ['direct', 'portrait', 'gaze'],
        timestamp: '2024.02.28',
        mode: 'direct',
        aspectRatio: '1:1'
    },
    {
        id: 3,
        src: 'https://via.placeholder.com/400x711/5b7fa6/ffffff?text=Image+3',
        title: 'Between Us',
        subheader: 'Relational Study',
        description: 'Identity revealed through relationship. Two figures in conversation, each defining the other through proximity and distance.',
        tags: ['relational', 'dialogue', 'proximity'],
        timestamp: '2024.04.05',
        mode: 'relational',
        aspectRatio: '9:16'
    },
    {
        id: 4,
        src: 'https://via.placeholder.com/400x600/6b5d5a/ffffff?text=Image+4',
        title: 'Experimental Notation',
        subheader: 'Translation as Code',
        description: 'What happens when translation becomes generative? An algorithmic approach to meaning-making across languages.',
        tags: ['experimental', 'code', 'generative'],
        timestamp: '2024.03.20',
        mode: 'experimental',
        aspectRatio: '2:3'
    },
    {
        id: 5,
        src: 'https://via.placeholder.com/400x400/3d4a3a/ffffff?text=Image+5',
        title: 'Object Study',
        subheader: 'Indirect Evidence',
        description: 'A still life that speaks of absence. The objects left behind tell a story without words.',
        tags: ['indirect', 'object', 'absence'],
        timestamp: '2024.01.15',
        mode: 'indirect',
        aspectRatio: '1:1'
    },
    {
        id: 6,
        src: 'https://via.placeholder.com/400x711/5b7fa6/ffffff?text=Image+6',
        title: 'Shared Space',
        subheader: 'Relational Architecture',
        description: 'The space between two people becomes a third presence. Translation as the creation of new territory.',
        tags: ['relational', 'space', 'architecture'],
        timestamp: '2024.04.18',
        mode: 'relational',
        aspectRatio: '9:16'
    }
];

// ===== GLOBAL STATE =====
let currentMode = 'direct';
let tiles = [];

// ===== DOM ELEMENTS =====
const cloudContainer = document.getElementById('cloudContainer');
const metadataPanel = document.getElementById('metadataPanel');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const filterButtons = document.querySelectorAll('.filter-btn');

// ===== CLOUD GENERATION =====
function generateCloud() {
    cloudContainer.innerHTML = '';
    tiles = [];

    const containerWidth = cloudContainer.offsetWidth;
    const containerHeight = cloudContainer.offsetHeight;
    const tileWidth = 180;

    images.forEach((image, index) => {
        // Create tile elements
        const tile = document.createElement('div');
        tile.className = 'image-tile';
        tile.dataset.mode = image.mode;
        tile.dataset.id = image.id;

        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.title;

        const label = document.createElement('div');
        label.className = 'tile-label';

        const marker = document.createElement('span');
        marker.className = `mode-marker ${image.mode}`;

        const titleText = document.createElement('span');
        titleText.textContent = image.title;

        label.appendChild(marker);
        label.appendChild(titleText);
        tile.appendChild(img);
        tile.appendChild(label);

        // Random positioning within safe boundaries
        const padding = 100;
        const x = padding + Math.random() * (containerWidth - tileWidth - padding * 2);
        const y = padding + Math.random() * (containerHeight - 300 - padding * 2);

        // Random Z-depth between -60 and +60
        const z = -60 + Math.random() * 120;

        // Store initial position and animation parameters
        const tileData = {
            element: tile,
            x: x,
            y: y,
            z: z,
            driftX: Math.random() * 2 * Math.PI, // Phase offset for X
            driftY: Math.random() * 2 * Math.PI, // Phase offset for Y
            driftSpeedX: 0.0005 + Math.random() * 0.001, // Slow drift
            driftSpeedY: 0.0005 + Math.random() * 0.001,
            driftAmplitudeX: 1 + Math.random() * 2, // 1-3px
            driftAmplitudeY: 1 + Math.random() * 2,
            data: image
        };

        tiles.push(tileData);

        // Set initial position
        updateTilePosition(tileData);

        // Add click handler
        tile.addEventListener('click', () => openModal(image));

        cloudContainer.appendChild(tile);
    });

    // Apply initial filter
    applyFilter(currentMode);
}

// ===== TILE POSITION UPDATE =====
function updateTilePosition(tileData) {
    const offsetX = Math.sin(tileData.driftX) * tileData.driftAmplitudeX;
    const offsetY = Math.sin(tileData.driftY) * tileData.driftAmplitudeY;

    const finalX = tileData.x + offsetX;
    const finalY = tileData.y + offsetY;

    tileData.element.style.transform = `translate3d(${finalX}px, ${finalY}px, ${tileData.z}px)`;
    tileData.element.style.zIndex = Math.floor(50 + tileData.z);
}

// ===== DRIFT ANIMATION =====
function animateDrift() {
    tiles.forEach(tileData => {
        // Update drift phase
        tileData.driftX += tileData.driftSpeedX;
        tileData.driftY += tileData.driftSpeedY;

        // Update position
        updateTilePosition(tileData);
    });

    requestAnimationFrame(animateDrift);
}

// ===== FILTERING =====
function applyFilter(mode) {
    currentMode = mode;

    tiles.forEach(tileData => {
        if (tileData.data.mode === mode) {
            tileData.element.classList.remove('dimmed');
        } else {
            tileData.element.classList.add('dimmed');
        }
    });

    // Update metadata panel color
    metadataPanel.className = 'metadata-panel mode-' + mode;
}

// ===== MODAL LOGIC =====
function openModal(imageData) {
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubheader = document.getElementById('modalSubheader');
    const modalDescription = document.getElementById('modalDescription');
    const modalTags = document.getElementById('modalTags');
    const modalTimestamp = document.getElementById('modalTimestamp');

    modalImage.src = imageData.src;
    modalTitle.textContent = imageData.title;
    modalSubheader.textContent = imageData.subheader;
    modalDescription.textContent = imageData.description;
    modalTimestamp.textContent = imageData.timestamp;

    // Populate tags
    modalTags.innerHTML = '';
    imageData.tags.forEach(tag => {
        const li = document.createElement('li');
        li.textContent = tag;
        modalTags.appendChild(li);
    });

    // Show modal
    modalOverlay.classList.add('active');

    // Update metadata panel
    updateMetadataPanel(imageData);
}

function closeModal() {
    modalOverlay.classList.remove('active');
}

// ===== METADATA PANEL UPDATE =====
function updateMetadataPanel(imageData) {
    const title = metadataPanel.querySelector('.metadata-title');
    const subheader = metadataPanel.querySelector('.metadata-subheader');
    const description = metadataPanel.querySelector('.metadata-description');
    const tags = metadataPanel.querySelector('.metadata-tags');
    const timestamp = metadataPanel.querySelector('.metadata-timestamp');

    title.textContent = imageData.title;
    subheader.textContent = imageData.subheader;
    description.textContent = imageData.description;
    timestamp.textContent = imageData.timestamp;

    // Populate tags
    tags.innerHTML = '';
    imageData.tags.forEach(tag => {
        const li = document.createElement('li');
        li.textContent = tag;
        tags.appendChild(li);
    });
}

// ===== EVENT LISTENERS =====
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Apply filter
        const mode = btn.dataset.mode;
        applyFilter(mode);
    });
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===== WINDOW RESIZE =====
window.addEventListener('resize', () => {
    // Recalculate positions on resize
    generateCloud();
});

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    generateCloud();
    animateDrift();
});
