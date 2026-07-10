export const FIFA_STADIUMS = [
  {
    id: 'metlife-nynj',
    name: 'New York / New Jersey Stadium (MetLife)',
    city: 'East Rutherford, NJ / New York',
    capacity: 82500,
    role: 'FIFA World Cup 2026™ Final Host Venue',
    currentMatch: {
      id: 'FWC-104',
      stage: 'Quarterfinal - Match 104',
      homeTeam: { name: 'United States', code: 'USA', flag: '🇺🇸', rank: 11 },
      awayTeam: { name: 'Brazil', code: 'BRA', flag: '🇧🇷', rank: 5 },
      kickoffTime: '20:00 EST (In 42 mins)',
      attendanceForecast: 82410,
      weather: '78°F / Clear / Low Humidity',
      securityLevel: 'High (Level 4 - International Protocol)'
    },
    zones: [
      {
        id: 'gate-a',
        name: 'Gate A - Pepsi Plaza Entry',
        type: 'Gate',
        level: 'Ground Level 0',
        density: 64,
        flowRatePerMin: 320,
        status: 'Optimal',
        waitMins: 4,
        coordinates: { x: 50, y: 15 },
        recommendation: 'Main entry optimal. Express turnstiles 1-12 active.'
      },
      {
        id: 'gate-b',
        name: 'Gate B - North Concourse Entry',
        type: 'Gate',
        level: 'Ground Level 0',
        density: 88,
        flowRatePerMin: 180,
        status: 'Bottleneck Risk',
        waitMins: 14,
        coordinates: { x: 85, y: 50 },
        recommendation: 'AI Alert: Redirect incoming Metro passengers to Gate C via Concourse Skywalk.'
      },
      {
        id: 'gate-c',
        name: 'Gate C - Verizon East Turnstiles',
        type: 'Gate',
        level: 'Ground Level 0',
        density: 41,
        flowRatePerMin: 410,
        status: 'Optimal',
        waitMins: 2,
        coordinates: { x: 50, y: 85 },
        recommendation: 'High capacity available. Fast-track lane open.'
      },
      {
        id: 'gate-d',
        name: 'Gate D - West ADA & VIP Portal',
        type: 'Gate',
        level: 'Ground Level 0',
        density: 35,
        flowRatePerMin: 150,
        status: 'Optimal',
        waitMins: 1,
        coordinates: { x: 15, y: 50 },
        recommendation: 'Dedicated sensory & wheelchair accessibility lane active.'
      },
      {
        id: 'concourse-100',
        name: 'Lower Concourse 100 Ring',
        type: 'Concourse',
        level: 'Level 1',
        density: 74,
        flowRatePerMin: 540,
        status: 'Moderate',
        waitMins: 6,
        coordinates: { x: 50, y: 35 },
        recommendation: 'Concessions Bay 112 peak demand; AI dynamic digital menus shifting to express items.'
      },
      {
        id: 'metro-hub',
        name: 'Meadowlands Rail Station & Green Shuttle Hub',
        type: 'Transit',
        level: 'Exterior South',
        density: 62,
        flowRatePerMin: 680,
        status: 'Optimal',
        waitMins: 5,
        coordinates: { x: 50, y: 95 },
        recommendation: 'Next NJ Transit express train arriving in 6 mins. Eco-Token scan active.'
      },
      {
        id: 'sensory-room-1',
        name: 'FIFA Sensory Calm Pod & Accessibility Lounge North',
        type: 'Accessibility',
        level: 'Level 2',
        density: 28,
        flowRatePerMin: 15,
        status: 'Quiet Zone Available',
        waitMins: 0,
        coordinates: { x: 30, y: 25 },
        recommendation: 'Acoustic dampening active (38 dB). Trained sensory volunteers on standby.'
      }
    ],
    sustainabilityMetrics: {
      greenTransitShare: 68.4,
      solarPowerContribution: 44.2,
      compostRecyclingRate: 91.8,
      waterRecyclingLiters: 184000
    }
  },
  {
    id: 'estadio-azteca',
    name: 'Estadio Azteca (Mexico City)',
    city: 'Mexico City, Mexico',
    capacity: 87523,
    role: 'FIFA World Cup 2026™ Historic Opening Match Host',
    currentMatch: {
      id: 'FWC-001',
      stage: 'Group Stage - Match 1 (Opening Match)',
      homeTeam: { name: 'Mexico', code: 'MEX', flag: '🇲🇽', rank: 14 },
      awayTeam: { name: 'Germany', code: 'GER', flag: '🇩🇪', rank: 8 },
      kickoffTime: '18:00 CST (Live Match Simulation)',
      attendanceForecast: 87523,
      weather: '72°F / Mostly Sunny / Altitude 2,240m',
      securityLevel: 'High (Opening Ceremony Protocol)'
    },
    zones: [
      {
        id: 'gate-1',
        name: 'Explanada Principal Tlalpan Gate',
        type: 'Gate',
        level: 'Ground Level',
        density: 81,
        flowRatePerMin: 450,
        status: 'Heavy Flow',
        waitMins: 11,
        coordinates: { x: 50, y: 15 },
        recommendation: 'AI Automated Signage active in Spanish/English directing to Lateral Gates.'
      },
      {
        id: 'gate-insurgentes',
        name: 'Acceso Sur Insurgentes Gate',
        type: 'Gate',
        level: 'Ground Level',
        density: 46,
        flowRatePerMin: 390,
        status: 'Optimal',
        waitMins: 3,
        coordinates: { x: 80, y: 70 },
        recommendation: 'Underutilized entry path. High speed turnstiles active.'
      },
      {
        id: 'palcos-ring',
        name: 'Anillo de Palcos & VIP Accessibility Ring',
        type: 'Concourse',
        level: 'Level 3',
        density: 39,
        flowRatePerMin: 210,
        status: 'Optimal',
        waitMins: 2,
        coordinates: { x: 50, y: 50 },
        recommendation: 'All elevators operational. Step-free route clear.'
      }
    ],
    sustainabilityMetrics: {
      greenTransitShare: 74.2,
      solarPowerContribution: 51.0,
      compostRecyclingRate: 88.5,
      waterRecyclingLiters: 210000
    }
  },
  {
    id: 'sofi-stadium',
    name: 'Los Angeles Stadium (SoFi Stadium)',
    city: 'Inglewood, Los Angeles, CA',
    capacity: 70240,
    role: 'FIFA World Cup 2026™ Semifinal & Group Host',
    currentMatch: {
      id: 'FWC-082',
      stage: 'Round of 16 - Match 82',
      homeTeam: { name: 'Argentina', code: 'ARG', flag: '🇦🇷', rank: 1 },
      awayTeam: { name: 'Japan', code: 'JPN', flag: '🇯🇵', rank: 17 },
      kickoffTime: '19:30 PST (Warmup Phase)',
      attendanceForecast: 70150,
      weather: '71°F / Coastal Breeze / Indoor Canopy',
      securityLevel: 'Standard Enhanced'
    },
    zones: [
      {
        id: 'infinity-screen-hub',
        name: 'American Airlines Plaza Entry',
        type: 'Gate',
        level: 'Level 1',
        density: 55,
        flowRatePerMin: 480,
        status: 'Optimal',
        waitMins: 4,
        coordinates: { x: 50, y: 20 },
        recommendation: 'Smooth flow.'
      },
      {
        id: 'shuttle-transit',
        name: 'LA Metro K-Line Automated Green Shuttle Terminal',
        type: 'Transit',
        level: 'West Entry',
        density: 69,
        flowRatePerMin: 510,
        status: 'Moderate',
        waitMins: 6,
        coordinates: { x: 20, y: 50 },
        recommendation: 'Zero-emission shuttle convoys arriving every 90 seconds.'
      }
    ],
    sustainabilityMetrics: {
      greenTransitShare: 65.8,
      solarPowerContribution: 62.4,
      compostRecyclingRate: 94.1,
      waterRecyclingLiters: 195000
    }
  }
];

export const INITIAL_ANOMALIES = [
  {
    id: 'anom-101',
    stadiumId: 'metlife-nynj',
    zoneId: 'gate-b',
    title: 'Gate B Surge & Pedestrian Density Exceeding Threshold (88%)',
    severity: 'CRITICAL',
    timestamp: 'Just now',
    category: 'Crowd Flow & Bottleneck',
    description: 'Sudden influx from Meadowlands train arrival caused queue wait time to rise from 4 min to 14 min.',
    aiRecommendedAction: {
      summary: 'Dynamic Signage Re-route + Volunteer Deployment',
      steps: [
        'Update overhead LED displays at Meadowlands walkway to redirect 40% of incoming fans to Gate C.',
        'Dispatch Volunteer Team Alpha (8 bilingual EN/ES coordinators) to Gate B plaza.',
        'Open 4 overflow turnstiles at Gate B Fast-Track lane.'
      ],
      impactExpected: 'Reduces Gate B wait time from 14 min down to ~3.5 min within 6 minutes.'
    }
  },
  {
    id: 'anom-102',
    stadiumId: 'metlife-nynj',
    zoneId: 'concourse-100',
    title: 'Concession Bay 112 Beverage Queue Spilling Into Main Walkway',
    severity: 'WARNING',
    timestamp: '4 mins ago',
    category: 'Operational / Concessions',
    description: 'High demand for cold drinks causing 25-person queue intersecting Sector 111 wheelchair path.',
    aiRecommendedAction: {
      summary: 'AI Dynamic Menu Simplification & Express Pickup Activation',
      steps: [
        'Shift Bay 112 digital menus to Express Beverage Only mode.',
        'Push AI mobile app alert to nearby fans recommending Express Bay 118 (80m away, 1 min wait).'
      ],
      impactExpected: 'Clears corridor aisle immediately and maintains wheelchair accessibility.'
    }
  },
  {
    id: 'anom-103',
    stadiumId: 'metlife-nynj',
    zoneId: 'sensory-room-1',
    title: 'Sensory Relief Suite North Reaching 80% Capacity',
    severity: 'INFO',
    timestamp: '9 mins ago',
    category: 'Accessibility & Inclusion',
    description: 'Families with neurodivergent children utilizing quiet space ahead of pre-match pyrotechnics.',
    aiRecommendedAction: {
      summary: 'Activate Secondary Calm Zone 2B',
      steps: [
        'Open South Concourse Sensory Pod 2B and notify assigned accessibility staff.',
        'Broadcast low-sensory step-free corridor guidance to registered accessibility attendees.'
      ],
      impactExpected: 'Ensures 100% availability for sensory relief seekers during ceremony.'
    }
  }
];
