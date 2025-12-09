// Archive Data
// Sample image metadata for the identity documentation archive

const archiveData = [
  // ===== DIRECT MODE =====
  {
    id: "img_001",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    title: "Morning light",
    date: "2024-03-15",
    aspect_ratio: "2:3",
    mode: "direct",
    scores: {
      authenticity: 7,
      performance: 4,
      space_occupied: 5,
      vulnerability: 6
    },
    gaze: "away",
    notes: "Unplanned moment. The performed smile is absent.",
    contradictions: ["High authenticity despite compositional control"]
  },
  {
    id: "img_002",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    title: "Afternoon window",
    date: "2024-02-28",
    aspect_ratio: "2:3",
    mode: "direct",
    scores: {
      authenticity: 6,
      performance: 7,
      space_occupied: 6,
      vulnerability: 4
    },
    gaze: "camera",
    notes: "Aware of being seen. Calibrated posture.",
    contradictions: []
  },
  {
    id: "img_003",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    title: "Golden hour",
    date: "2024-01-20",
    aspect_ratio: "1:1",
    mode: "direct",
    scores: {
      authenticity: 5,
      performance: 8,
      space_occupied: 7,
      vulnerability: 3
    },
    gaze: "camera",
    notes: "Presentation mode. The self as brand compliant.",
    contradictions: ["Low vulnerability in intimate lighting"]
  },

  // ===== INDIRECT MODE =====
  {
    id: "img_004",
    src: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400",
    title: "Rings on wooden tray",
    date: "2024-02-20",
    aspect_ratio: "1:1",
    mode: "indirect",
    scores: {
      presence: 8,
      ritual_significance: 9,
      visual_compliance: 7
    },
    notes: "The anchors. What remains when the body is absent."
  },
  {
    id: "img_005",
    src: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=400",
    title: "Morning coffee ritual",
    date: "2024-03-01",
    aspect_ratio: "2:3",
    mode: "indirect",
    scores: {
      presence: 7,
      ritual_significance: 8,
      visual_compliance: 9
    },
    notes: "Daily evidence. The same cup, the same light, the same need."
  },
  {
    id: "img_006",
    src: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
    title: "Workspace at dusk",
    date: "2024-01-15",
    aspect_ratio: "9:16",
    mode: "indirect",
    scores: {
      presence: 9,
      ritual_significance: 6,
      visual_compliance: 8
    },
    notes: "The accumulation tells the story. Papers, pens, forgotten mugs."
  },
  {
    id: "img_007",
    src: "https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=400",
    title: "Unmade bed, Tuesday",
    date: "2023-12-18",
    aspect_ratio: "2:3",
    mode: "indirect",
    scores: {
      presence: 10,
      ritual_significance: 5,
      visual_compliance: 4
    },
    notes: "The unguarded state. What is left behind when performance ends."
  },

  // ===== RELATIONAL MODE =====
  {
    id: "img_008",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400",
    title: "Shared silence",
    date: "2024-01-10",
    aspect_ratio: "2:3",
    mode: "relational",
    annotations: {
      relation: "Closest witness",
      proximity: "Emotionally near, physically distant",
      activation: "Permission to be unperformed",
      interaction_mode: "spontaneous"
    },
    notes: "Identity formed in relation. The mirror that doesn't distort."
  },
  {
    id: "img_009",
    src: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400",
    title: "Laughter captured",
    date: "2024-02-14",
    aspect_ratio: "1:1",
    mode: "relational",
    annotations: {
      relation: "Collaborator",
      proximity: "Professional intimacy",
      activation: "The version that builds things",
      interaction_mode: "performed"
    },
    notes: "Who I become in the presence of creation."
  },
  {
    id: "img_010",
    src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
    title: "Parallel existence",
    date: "2023-11-22",
    aspect_ratio: "2:3",
    mode: "relational",
    annotations: {
      relation: "The observer",
      proximity: "Close enough to document",
      activation: "Accountability through witness",
      interaction_mode: "spontaneous"
    },
    notes: "Someone who sees without requiring performance."
  },

  // ===== INTERIOR MODE =====
  {
    id: "img_011",
    src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400",
    title: "3am thoughts",
    date: "2023-12-05",
    aspect_ratio: "9:16",
    mode: "interior",
    classification: {
      vulnerability: "deep",
      intent: "for self",
      legibility: "fragmentary"
    },
    notes: "What images cannot show. The interior made barely visible."
  },
  {
    id: "img_012",
    src: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=400",
    title: "List of failures",
    date: "2024-01-30",
    aspect_ratio: "2:3",
    mode: "interior",
    classification: {
      vulnerability: "partial",
      intent: "for record",
      legibility: "clear"
    },
    notes: "Documentation as exorcism. Writing to release."
  },
  {
    id: "img_013",
    src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400",
    title: "Morning pages",
    date: "2024-03-05",
    aspect_ratio: "1:1",
    mode: "interior",
    classification: {
      vulnerability: "surface",
      intent: "for self",
      legibility: "clear"
    },
    notes: "The daily practice. Thoughts before performance begins."
  },
  {
    id: "img_014",
    src: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=400",
    title: "Unsent letter",
    date: "2023-10-12",
    aspect_ratio: "2:3",
    mode: "interior",
    classification: {
      vulnerability: "deep",
      intent: "for someone else",
      legibility: "private language"
    },
    notes: "Words written for a reader who will never exist."
  },

  // ===== ADDITIONAL IMAGES FOR CLOUD DENSITY =====
  {
    id: "img_015",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    title: "Soft focus",
    date: "2024-02-08",
    aspect_ratio: "1:1",
    mode: "direct",
    scores: {
      authenticity: 8,
      performance: 3,
      space_occupied: 4,
      vulnerability: 7
    },
    gaze: "obscured",
    notes: "Identity through blur. What is revealed when features fade.",
    contradictions: []
  },
  {
    id: "img_016",
    src: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400",
    title: "Stacked journals",
    date: "2023-09-15",
    aspect_ratio: "2:3",
    mode: "indirect",
    scores: {
      presence: 10,
      ritual_significance: 10,
      visual_compliance: 6
    },
    notes: "Years of interior life, externalized. The archive within the archive."
  },
  {
    id: "img_017",
    src: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400",
    title: "Hands in frame",
    date: "2024-01-25",
    aspect_ratio: "9:16",
    mode: "relational",
    annotations: {
      relation: "The anchor",
      proximity: "Touch distance",
      activation: "Safety to exist unguarded",
      interaction_mode: "spontaneous"
    },
    notes: "Hands say what faces cannot."
  },
  {
    id: "img_018",
    src: "https://images.unsplash.com/photo-1506880135364-e28660dc35fa?w=400",
    title: "Empty chair",
    date: "2023-11-08",
    aspect_ratio: "1:1",
    mode: "indirect",
    scores: {
      presence: 6,
      ritual_significance: 4,
      visual_compliance: 8
    },
    notes: "The space waiting to be occupied. Potential energy."
  },
  {
    id: "img_019",
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400",
    title: "Profile in shadow",
    date: "2024-02-22",
    aspect_ratio: "2:3",
    mode: "direct",
    scores: {
      authenticity: 7,
      performance: 5,
      space_occupied: 6,
      vulnerability: 8
    },
    gaze: "absent",
    notes: "Half-visible. The self as silhouette.",
    contradictions: ["High vulnerability while visually guarded"]
  },
  {
    id: "img_020",
    src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400",
    title: "Scattered papers",
    date: "2024-01-18",
    aspect_ratio: "1:1",
    mode: "interior",
    classification: {
      vulnerability: "partial",
      intent: "for record",
      legibility: "fragmentary"
    },
    notes: "Thoughts mid-formation. The mess before clarity."
  }
];
