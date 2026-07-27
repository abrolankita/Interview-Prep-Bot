/**
 * profiles.js
 * Defines interviewer profiles. Each profile shapes the style,
 * category weighting, and tone of questions generated.
 */

const Profiles = (() => {

  const PROFILES = [
    {
      id: 'ceo',
      name: 'CEO',
      icon: 'business_center',
      color: '#7b1fa2',
      bgColor: '#f3e5f5',
      description: 'Vision, strategy & leadership',
      focus: ['leadership', 'strategy', 'vision', 'culture', 'impact', 'execution', 'stakeholder'],
      questionStyle: 'big-picture',
      categoryWeights: {
        'Leadership & Vision':   0.35,
        'Business Strategy':     0.25,
        'Team & Culture':        0.20,
        'Execution & Results':   0.15,
        'Technical Awareness':   0.05
      },
      difficultyBias: 'hard',
      tone: 'executive',
      badge: 'Executive'
    },
    {
      id: 'tech-lead',
      name: 'Tech Lead',
      icon: 'code',
      color: '#1a73e8',
      bgColor: '#e8f0fe',
      description: 'Architecture, code quality & delivery',
      focus: ['architecture', 'system design', 'code review', 'technical debt', 'mentoring', 'delivery'],
      questionStyle: 'technical-depth',
      categoryWeights: {
        'System Design':         0.30,
        'Technical Skills':      0.30,
        'Code Quality':          0.15,
        'Team Collaboration':    0.15,
        'Problem Solving':       0.10
      },
      difficultyBias: 'hard',
      tone: 'technical',
      badge: 'Technical'
    },
    {
      id: 'hiring-manager',
      name: 'Hiring Manager',
      icon: 'supervisor_account',
      color: '#00897b',
      bgColor: '#e0f2f1',
      description: 'Fit, experience & soft skills',
      focus: ['experience', 'projects', 'teamwork', 'growth', 'motivation', 'fit'],
      questionStyle: 'behavioral',
      categoryWeights: {
        'Behavioral':            0.30,
        'Past Experience':       0.25,
        'Role-Specific Skills':  0.20,
        'Communication':         0.15,
        'Career Goals':          0.10
      },
      difficultyBias: 'medium',
      tone: 'conversational',
      badge: 'Behavioral'
    },
    {
      id: 'senior-engineer',
      name: 'Senior Engineer',
      icon: 'engineering',
      color: '#e65100',
      bgColor: '#fff3e0',
      description: 'Algorithms, DSA & hands-on coding',
      focus: ['algorithms', 'data structures', 'performance', 'debugging', 'testing', 'clean code'],
      questionStyle: 'deep-technical',
      categoryWeights: {
        'Algorithms & DSA':      0.30,
        'Technical Skills':      0.30,
        'System Design':         0.20,
        'Debugging & Testing':   0.10,
        'Best Practices':        0.10
      },
      difficultyBias: 'hard',
      tone: 'precise',
      badge: 'Deep Tech'
    },
    {
      id: 'product-manager',
      name: 'Product Manager',
      icon: 'inventory',
      color: '#c62828',
      bgColor: '#ffebee',
      description: 'Product thinking & customer focus',
      focus: ['product sense', 'user research', 'metrics', 'roadmap', 'prioritization', 'stakeholders'],
      questionStyle: 'product',
      categoryWeights: {
        'Product Strategy':      0.25,
        'User Empathy':          0.25,
        'Data & Metrics':        0.20,
        'Execution':             0.15,
        'Communication':         0.15
      },
      difficultyBias: 'medium',
      tone: 'inquisitive',
      badge: 'Product'
    },
    {
      id: 'hr',
      name: 'HR Recruiter',
      icon: 'people',
      color: '#558b2f',
      bgColor: '#f1f8e9',
      description: 'Culture fit, values & motivation',
      focus: ['motivation', 'values', 'conflict resolution', 'communication', 'growth mindset'],
      questionStyle: 'soft-skills',
      categoryWeights: {
        'Soft Skills':           0.35,
        'Culture Fit':           0.25,
        'Motivation':            0.20,
        'Communication':         0.15,
        'Career Goals':          0.05
      },
      difficultyBias: 'easy',
      tone: 'friendly',
      badge: 'Soft Skills'
    }
  ];

  function getAll() { return PROFILES; }

  function getById(id) { return PROFILES.find(p => p.id === id) || PROFILES[2]; }

  /** Pick a random category for a profile based on its weights */
  function pickCategory(profile) {
    const weights = profile.categoryWeights;
    const keys = Object.keys(weights);
    const rand = Math.random();
    let cumulative = 0;
    for (const key of keys) {
      cumulative += weights[key];
      if (rand <= cumulative) return key;
    }
    return keys[0];
  }

  /** Pick difficulty based on profile bias + some randomness */
  function pickDifficulty(profile) {
    const bias = profile.difficultyBias;
    const rand = Math.random();
    if (bias === 'easy') return rand < 0.6 ? 'Easy' : rand < 0.9 ? 'Medium' : 'Hard';
    if (bias === 'hard') return rand < 0.15 ? 'Easy' : rand < 0.45 ? 'Medium' : 'Hard';
    return rand < 0.2 ? 'Easy' : rand < 0.7 ? 'Medium' : 'Hard';
  }

  return { getAll, getById, pickCategory, pickDifficulty };
})();
