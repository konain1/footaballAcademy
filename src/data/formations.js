export const formations = [
  {
    id: '4-4-2',
    name: '4-4-2',
    description: 'The classic formation with two banks of four and two strikers',
    difficulty: 'Beginner',
    bestFor: ['Balanced play', 'Defensive stability', 'Counter-attacking'],
    playerRoles: {
      'Goalkeeper': 'Commands the penalty area, organizes defense, distributes the ball',
      'Right Back': 'Defends the right flank, provides width in attack, overlaps with winger',
      'Right Center Back': 'Central defender, marks opposing strikers, builds play from back',
      'Left Center Back': 'Central defender, aerial presence, leadership in defense',
      'Left Back': 'Defends the left flank, provides width in attack, overlaps with winger',
      'Right Midfielder': 'Wide midfielder, tracks back defensively, delivers crosses',
      'Right Center Midfielder': 'Box-to-box midfielder, links defense and attack',
      'Left Center Midfielder': 'Creative midfielder, dictates tempo, provides through balls',
      'Left Midfielder': 'Wide midfielder, tracks back defensively, delivers crosses',
      'Right Striker': 'Target striker, holds up play, aerial threat, clinical finishing',
      'Left Striker': 'Mobile striker, runs channels, creates space, clinical finishing'
    },
    traits: {
      'Playing Style': 'Balanced, structured, disciplined',
      'Defensive Shape': 'Two banks of four, compact, organized',
      'Attacking Approach': 'Wide play, crosses, counter-attacks',
      'Key Strengths': 'Defensive solidity, simplicity, team unity',
      'Tactical Flexibility': 'Limited, predictable patterns',
      'Player Requirements': 'Work rate, discipline, basic tactical understanding'
    },
    positions: [
      { x: 50, y: 5, role: 'Goalkeeper', number: 1 },
      { x: 15, y: 25, role: 'Right Back', number: 2 },
      { x: 35, y: 25, role: 'Right Center Back', number: 5 },
      { x: 65, y: 25, role: 'Left Center Back', number: 6 },
      { x: 85, y: 25, role: 'Left Back', number: 3 },
      { x: 20, y: 50, role: 'Right Midfielder', number: 7 },
      { x: 40, y: 50, role: 'Right Center Midfielder', number: 8 },
      { x: 60, y: 50, role: 'Left Center Midfielder', number: 10 },
      { x: 80, y: 50, role: 'Left Midfielder', number: 11 },
      { x: 35, y: 75, role: 'Right Striker', number: 9 },
      { x: 65, y: 75, role: 'Left Striker', number: 11 },
    ],
    advantages: [
      'Simple to understand and implement',
      'Provides good defensive cover with two banks of four',
      'Two strikers create attacking options',
      'Easy to maintain shape and discipline',
      'Good for counter-attacking football',
      'Suitable for teams with limited tactical knowledge'
    ],
    disadvantages: [
      'Can be predictable and easy to defend against',
      'Limited creativity in midfield',
      'Strikers can become isolated',
      'Vulnerable to teams playing through the middle',
      'May struggle against formations with extra midfielders',
      'Limited flexibility in attack'
    ]
  },
  {
    id: '4-3-3',
    name: '4-3-3',
    description: 'Modern attacking formation with three forwards and three midfielders',
    difficulty: 'Intermediate',
    bestFor: ['Possession football', 'High pressing', 'Wide attacking play'],
    playerRoles: {
      'Goalkeeper': 'Sweeper-keeper, distributes quickly, commands high line',
      'Right Back': 'Attacking full-back, overlaps winger, provides width',
      'Right Center Back': 'Ball-playing defender, builds from back, covers wide areas',
      'Left Center Back': 'Aerial specialist, covers central areas, leadership',
      'Left Back': 'Attacking full-back, overlaps winger, provides width',
      'Defensive Midfielder': 'Anchor man, breaks up play, distributes from deep',
      'Central Midfielder': 'Box-to-box midfielder, links play, covers ground',
      'Central Midfielder': 'Creative playmaker, dictates tempo, provides key passes',
      'Right Winger': 'Inverted winger, cuts inside, creates chances, tracks back',
      'Center Forward': 'False 9, drops deep, links play, clinical finishing',
      'Left Winger': 'Inverted winger, cuts inside, creates chances, tracks back'
    },
    traits: {
      'Playing Style': 'Possession-based, high pressing, fluid',
      'Defensive Shape': 'High line, pressing, compact midfield',
      'Attacking Approach': 'Wide play, inverted wingers, false 9',
      'Key Strengths': 'Possession control, pressing, creativity',
      'Tactical Flexibility': 'High, adaptable, modern',
      'Player Requirements': 'Technical ability, fitness, tactical intelligence'
    },
    positions: [
      { x: 50, y: 5, role: 'Goalkeeper', number: 1 },
      { x: 15, y: 25, role: 'Right Back', number: 2 },
      { x: 35, y: 25, role: 'Right Center Back', number: 4 },
      { x: 65, y: 25, role: 'Left Center Back', number: 5 },
      { x: 85, y: 25, role: 'Left Back', number: 3 },
      { x: 30, y: 45, role: 'Defensive Midfielder', number: 6 },
      { x: 50, y: 45, role: 'Central Midfielder', number: 8 },
      { x: 70, y: 45, role: 'Central Midfielder', number: 10 },
      { x: 15, y: 75, role: 'Right Winger', number: 7 },
      { x: 50, y: 75, role: 'Center Forward', number: 9 },
      { x: 85, y: 75, role: 'Left Winger', number: 11 },
    ],
    advantages: [
      'Excellent for possession-based football',
      'Provides width in attack with wingers',
      'High pressing capability',
      'Flexible midfield options',
      'Good for teams with technical players',
      'Creates numerical superiority in midfield'
    ],
    disadvantages: [
      'Requires high fitness levels',
      'Vulnerable to counter-attacks',
      'Wingers can be isolated defensively',
      'Requires disciplined full-backs',
      'Can be exposed if midfield loses possession',
      'Demanding on individual player quality'
    ]
  },
  {
    id: '3-5-2',
    name: '3-5-2',
    description: 'Formation with three center-backs and five midfielders',
    difficulty: 'Advanced',
    bestFor: ['Possession control', 'Midfield dominance', 'Flexible attacking'],
    playerRoles: {
      'Goalkeeper': 'Sweeper-keeper, distributes quickly, commands high line',
      'Right Center Back': 'Wide center-back, covers channels, builds play',
      'Center Back': 'Central defender, organizes defense, aerial presence',
      'Left Center Back': 'Wide center-back, covers channels, builds play',
      'Right Wing Back': 'Attacking wing-back, provides width, tracks back',
      'Right Midfielder': 'Central midfielder, covers ground, links play',
      'Central Midfielder': 'Deep-lying playmaker, dictates tempo, distributes',
      'Left Midfielder': 'Central midfielder, covers ground, links play',
      'Left Wing Back': 'Attacking wing-back, provides width, tracks back',
      'Right Striker': 'Target striker, holds up play, aerial threat',
      'Left Striker': 'Mobile striker, runs channels, creates space'
    },
    traits: {
      'Playing Style': 'Possession-heavy, midfield dominance, flexible',
      'Defensive Shape': 'Three at back, wing-backs, compact',
      'Attacking Approach': 'Wing-backs, overloads, creative midfield',
      'Key Strengths': 'Midfield control, width, tactical flexibility',
      'Tactical Flexibility': 'Very high, adaptable, complex',
      'Player Requirements': 'High fitness, tactical intelligence, technical ability'
    },
    positions: [
      { x: 50, y: 5, role: 'Goalkeeper', number: 1 },
      { x: 25, y: 25, role: 'Right Center Back', number: 2 },
      { x: 50, y: 25, role: 'Center Back', number: 4 },
      { x: 75, y: 25, role: 'Left Center Back', number: 5 },
      { x: 10, y: 50, role: 'Right Wing Back', number: 3 },
      { x: 30, y: 50, role: 'Right Midfielder', number: 6 },
      { x: 50, y: 50, role: 'Central Midfielder', number: 8 },
      { x: 70, y: 50, role: 'Left Midfielder', number: 10 },
      { x: 90, y: 50, role: 'Left Wing Back', number: 7 },
      { x: 35, y: 75, role: 'Right Striker', number: 9 },
      { x: 65, y: 75, role: 'Left Striker', number: 11 },
    ],
    advantages: [
      'Dominates midfield with five players',
      'Wing-backs provide width and attacking options',
      'Three center-backs provide defensive solidity',
      'Excellent for possession football',
      'Flexible in attack and defense',
      'Creates overloads in midfield'
    ],
    disadvantages: [
      'Requires very fit wing-backs',
      'Complex to implement correctly',
      'Vulnerable to quick counter-attacks',
      'Requires high tactical discipline',
      'Can be exposed if wing-backs are caught out',
      'Demanding on player intelligence'
    ]
  },
  {
    id: '4-2-3-1',
    name: '4-2-3-1',
    description: 'Balanced formation with two holding midfielders and an attacking midfielder',
    difficulty: 'Intermediate',
    bestFor: ['Balanced play', 'Creative midfield', 'Defensive stability'],
    playerRoles: {
      'Goalkeeper': 'Commands penalty area, distributes ball, organizes defense',
      'Right Back': 'Defends flank, provides width, overlaps with winger',
      'Right Center Back': 'Central defender, marks strikers, builds play',
      'Left Center Back': 'Central defender, aerial presence, leadership',
      'Left Back': 'Defends flank, provides width, overlaps with winger',
      'Defensive Midfielder': 'Anchor man, breaks up play, shields defense',
      'Defensive Midfielder': 'Box-to-box midfielder, covers ground, links play',
      'Right Winger': 'Wide attacker, provides width, tracks back defensively',
      'Attacking Midfielder': 'Number 10, creates chances, unlocks defenses',
      'Left Winger': 'Wide attacker, provides width, tracks back defensively',
      'Striker': 'Target man, holds up play, clinical finishing, aerial threat'
    },
    traits: {
      'Playing Style': 'Balanced, structured, creative',
      'Defensive Shape': 'Two holding midfielders, compact, organized',
      'Attacking Approach': 'Number 10 creativity, wide play, target man',
      'Key Strengths': 'Balance, creativity, defensive stability',
      'Tactical Flexibility': 'Moderate, adaptable, structured',
      'Player Requirements': 'Technical ability, tactical understanding, creativity'
    },
    positions: [
      { x: 50, y: 5, role: 'Goalkeeper', number: 1 },
      { x: 15, y: 25, role: 'Right Back', number: 2 },
      { x: 35, y: 25, role: 'Right Center Back', number: 4 },
      { x: 65, y: 25, role: 'Left Center Back', number: 5 },
      { x: 85, y: 25, role: 'Left Back', number: 3 },
      { x: 35, y: 40, role: 'Defensive Midfielder', number: 6 },
      { x: 65, y: 40, role: 'Defensive Midfielder', number: 8 },
      { x: 15, y: 60, role: 'Right Winger', number: 7 },
      { x: 50, y: 60, role: 'Attacking Midfielder', number: 10 },
      { x: 85, y: 60, role: 'Left Winger', number: 11 },
      { x: 50, y: 80, role: 'Striker', number: 9 },
    ],
    advantages: [
      'Excellent balance between attack and defense',
      'Two holding midfielders provide defensive cover',
      'Creative attacking midfielder can unlock defenses',
      'Good for possession-based football',
      'Flexible in transition',
      'Suitable for most playing styles'
    ],
    disadvantages: [
      'Striker can become isolated',
      'Requires quality in key positions',
      'Can be predictable in attack',
      'Wingers need to track back defensively',
      'May struggle against high pressing teams',
      'Requires good understanding between players'
    ]
  },
  {
    id: '5-3-2',
    name: '5-3-2',
    description: 'Defensive formation with five defenders and three midfielders',
    difficulty: 'Intermediate',
    bestFor: ['Defensive solidity', 'Counter-attacking', 'Set pieces'],
    playerRoles: {
      'Goalkeeper': 'Shot-stopper, commands penalty area, distributes quickly',
      'Right Wing Back': 'Defensive wing-back, provides width, tracks back',
      'Right Center Back': 'Central defender, covers channels, aerial presence',
      'Center Back': 'Central defender, organizes defense, leadership',
      'Left Center Back': 'Central defender, covers channels, aerial presence',
      'Left Wing Back': 'Defensive wing-back, provides width, tracks back',
      'Right Midfielder': 'Central midfielder, covers ground, links play',
      'Central Midfielder': 'Box-to-box midfielder, covers ground, links play',
      'Left Midfielder': 'Central midfielder, covers ground, links play',
      'Right Striker': 'Target striker, holds up play, aerial threat',
      'Left Striker': 'Mobile striker, runs channels, creates space'
    },
    traits: {
      'Playing Style': 'Defensive, counter-attacking, structured',
      'Defensive Shape': 'Five at back, compact, organized',
      'Attacking Approach': 'Counter-attacks, set pieces, wing-backs',
      'Key Strengths': 'Defensive solidity, counter-attacking, set pieces',
      'Tactical Flexibility': 'Limited, defensive focus, rigid',
      'Player Requirements': 'Defensive discipline, work rate, aerial ability'
    },
    positions: [
      { x: 50, y: 5, role: 'Goalkeeper', number: 1 },
      { x: 10, y: 25, role: 'Right Wing Back', number: 2 },
      { x: 30, y: 25, role: 'Right Center Back', number: 3 },
      { x: 50, y: 25, role: 'Center Back', number: 4 },
      { x: 70, y: 25, role: 'Left Center Back', number: 5 },
      { x: 90, y: 25, role: 'Left Wing Back', number: 6 },
      { x: 25, y: 50, role: 'Right Midfielder', number: 7 },
      { x: 50, y: 50, role: 'Central Midfielder', number: 8 },
      { x: 75, y: 50, role: 'Left Midfielder', number: 10 },
      { x: 35, y: 75, role: 'Right Striker', number: 9 },
      { x: 65, y: 75, role: 'Left Striker', number: 11 },
    ],
    advantages: [
      'Very solid defensively',
      'Excellent for counter-attacking',
      'Strong in set-piece situations',
      'Wing-backs provide attacking width',
      'Difficult to break down',
      'Good for teams with limited attacking options'
    ],
    disadvantages: [
      'Limited attacking options',
      'Can be too defensive',
      'Requires very fit wing-backs',
      'Strikers can become isolated',
      'Limited creativity in midfield',
      'May struggle to break down deep defenses'
    ]
  },
  {
    id: '4-1-4-1',
    name: '4-1-4-1',
    description: 'Formation with a single holding midfielder and four attacking midfielders',
    difficulty: 'Advanced',
    bestFor: ['Possession football', 'High pressing', 'Technical play'],
    playerRoles: {
      'Goalkeeper': 'Sweeper-keeper, distributes quickly, commands high line',
      'Right Back': 'Attacking full-back, overlaps midfielder, provides width',
      'Right Center Back': 'Ball-playing defender, builds from back, covers wide areas',
      'Left Center Back': 'Aerial specialist, covers central areas, leadership',
      'Left Back': 'Attacking full-back, overlaps midfielder, provides width',
      'Defensive Midfielder': 'Anchor man, breaks up play, distributes from deep',
      'Right Midfielder': 'Wide midfielder, provides width, tracks back defensively',
      'Right Center Midfielder': 'Box-to-box midfielder, covers ground, links play',
      'Left Center Midfielder': 'Box-to-box midfielder, covers ground, links play',
      'Left Midfielder': 'Wide midfielder, provides width, tracks back defensively',
      'Striker': 'Lone striker, holds up play, clinical finishing, aerial threat'
    },
    traits: {
      'Playing Style': 'High pressing, possession-based, technical',
      'Defensive Shape': 'High line, pressing, compact midfield',
      'Attacking Approach': 'High pressing, midfield overloads, technical play',
      'Key Strengths': 'Pressing, possession, midfield control',
      'Tactical Flexibility': 'High, adaptable, demanding',
      'Player Requirements': 'High fitness, technical ability, tactical intelligence'
    },
    positions: [
      { x: 50, y: 5, role: 'Goalkeeper', number: 1 },
      { x: 15, y: 25, role: 'Right Back', number: 2 },
      { x: 35, y: 25, role: 'Right Center Back', number: 4 },
      { x: 65, y: 25, role: 'Left Center Back', number: 5 },
      { x: 85, y: 25, role: 'Left Back', number: 3 },
      { x: 50, y: 40, role: 'Defensive Midfielder', number: 6 },
      { x: 15, y: 60, role: 'Right Midfielder', number: 7 },
      { x: 35, y: 60, role: 'Right Center Midfielder', number: 8 },
      { x: 65, y: 60, role: 'Left Center Midfielder', number: 10 },
      { x: 85, y: 60, role: 'Left Midfielder', number: 11 },
      { x: 50, y: 80, role: 'Striker', number: 9 },
    ],
    advantages: [
      'Excellent for high pressing',
      'Creates numerical superiority in midfield',
      'Flexible attacking options',
      'Good for possession-based football',
      'Can overwhelm opponents in midfield',
      'Suitable for technical teams'
    ],
    disadvantages: [
      'Requires very high fitness levels',
      'Vulnerable to counter-attacks',
      'Striker can become isolated',
      'Requires excellent tactical discipline',
      'Demanding on individual quality',
      'Can be exposed if pressing fails'
    ]
  }
];