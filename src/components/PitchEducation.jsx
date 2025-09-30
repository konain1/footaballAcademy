import React, { useState } from 'react';
import '../App.css'
import './PitchEducation.css'
const PitchEducation = () => {
  const [selectedZone, setSelectedZone] = useState(null);
  const [activeTab, setActiveTab] = useState('zones');

  const pitchZones = {
    zone14: {
      id: 'zone14',
      name: 'Zone 14',
      position: { x: '50%', y: '25%', width: '20%', height: '15%' },
      description: 'The most dangerous area on the pitch, located centrally just outside the penalty box.',
      importance: 'Critical',
      details: 'Often called the "Golden Zone" where most assists and key passes originate. Players like Kevin De Bruyne and Mesut Özil excel here.',
      tips: [
        'Look for through balls to strikers',
        'Take shots from distance',
        'Create quick one-twos',
        'Draw defenders to create space'
      ]
    },
    halfSpace: {
      id: 'halfSpace',
      name: 'Half Space',
      position: { x: '25%', y: '35%', width: '15%', height: '30%' },
      description: 'The vertical channel between the center and the wing, crucial for modern attacking play.',
      importance: 'High',
      details: 'Allows players to attack diagonally, combine with wingers, and create overloads. Pep Guardiola teams exploit this brilliantly.',
      tips: [
        'Make diagonal runs',
        'Combine with overlapping fullbacks',
        'Cut inside from wide positions',
        'Create numerical advantages'
      ]
    },
    finalThird: {
      id: 'finalThird',
      name: 'Final Third',
      position: { x: '50%', y: '16%', width: '100%', height: '16%' },
      description: 'The attacking third of the pitch closest to the opponent\'s goal.',
      importance: 'Critical',
      details: 'Where games are won. Requires quick decision-making, technical ability, and clinical finishing.',
      tips: [
        'Increase tempo and urgency',
        'Take calculated risks',
        'Move into dangerous positions',
        'Support the ball carrier'
      ]
    },
    middleThird: {
      id: 'middleThird',
      name: 'Middle Third',
      position: { x: '50%', y: '50%', width: '100%', height: '34%' },
      description: 'The central area of the pitch where midfield battles are won.',
      importance: 'High',
      details: 'Control this area to dominate possession and dictate the game tempo. Build-up play starts here.',
      tips: [
        'Maintain possession',
        'Switch play to exploit space',
        'Press intelligently',
        'Position to receive passes'
      ]
    },
    defensiveThird: {
      id: 'defensiveThird',
      name: 'Defensive Third',
      position: { x: '50%', y: '84%', width: '100%', height: '16%' },
      description: 'Your defensive zone, closest to your own goal.',
      importance: 'Critical',
      details: 'Mistakes here lead to goals. Requires composure, communication, and defensive organization.',
      tips: [
        'Stay compact and organized',
        'Clear your lines when needed',
        'Communicate constantly',
        'Don\'t take unnecessary risks'
      ]
    },
    wings: {
      id: 'wings',
      name: 'Wide Areas / Wings',
      position: { x: '5%', y: '50%', width: '10%', height: '50%' },
      description: 'The areas along the touchlines where wingers and fullbacks operate.',
      importance: 'Medium',
      details: 'Used to stretch defenses, deliver crosses, and create 1v1 situations.',
      tips: [
        'Isolate defenders in 1v1s',
        'Deliver quality crosses',
        'Track back defensively',
        'Create width for the team'
      ]
    },
    penaltyBox: {
      id: 'penaltyBox',
      name: 'Penalty Box',
      position: { x: '50%', y: '10%', width: '60%', height: '20%' },
      description: 'The 18-yard box where goalkeepers can handle and fouls result in penalties.',
      importance: 'Critical',
      details: 'The most valuable real estate on the pitch. Goals are scored and prevented here.',
      tips: [
        'Make attacking runs into the box',
        'Attack crosses at the near/far post',
        'Stay alert for rebounds',
        'Defend with discipline'
      ]
    },
    sixYardBox: {
      id: 'sixYardBox',
      name: '6-Yard Box (Goal Area)',
      position: { x: '50%', y: '7%', width: '35%', height: '10%' },
      description: 'The small box directly in front of the goal.',
      importance: 'Critical',
      details: 'Where most goals are scored from. Strikers must be brave and alert here.',
      tips: [
        'Attack the front post',
        'React quickly to loose balls',
        'Be physical and brave',
        'Anticipate goalkeeper errors'
      ]
    }
  };

  const pitchConcepts = [
    {
      title: 'Pressing Zones',
      description: 'Areas where teams apply coordinated pressure to win the ball back.',
      details: 'High press (final third), mid-block (middle third), or low block (defensive third). Timing and coordination are essential.',
      icon: '🔥'
    },
    {
      title: 'Vertical & Horizontal Compactness',
      description: 'Keeping short distances between players vertically and horizontally.',
      details: 'Reduces space for opponents to exploit. Teams should maintain 25-30 yards between lines.',
      icon: '📏'
    },
    {
      title: 'Channels',
      description: 'Vertical lanes dividing the pitch into sections.',
      details: '5 channels: Left wing, left half-space, central, right half-space, right wing. Used for positional organization.',
      icon: '📊'
    },
    {
      title: 'Overloads & Underloads',
      description: 'Creating numerical advantages in specific areas.',
      details: 'Overload one side to create a free player elsewhere. Draw defenders to create space.',
      icon: '➕'
    },
    {
      title: 'Defensive Line',
      description: 'The horizontal line formed by the deepest defenders.',
      details: 'High line = compress space, catch offside. Deep line = protect space behind.',
      icon: '🛡️'
    },
    {
      title: 'Transitional Moments',
      description: 'The 5-10 seconds after possession changes.',
      details: 'Counter-press immediately or drop into shape. Most dangerous moments in football.',
      icon: '⚡'
    }
  ];

  const pitchDimensions = {
    length: '100-110 meters (110-120 yards)',
    width: '64-75 meters (70-80 yards)',
    penaltyArea: '16.5 meters from goal line',
    goalArea: '5.5 meters from goal line',
    centerCircle: '9.15 meter radius',
    penaltySpot: '11 meters from goal',
    cornerArc: '1 meter radius',
    goalSize: '7.32m wide x 2.44m high'
  };

  return (
    <div className="pitch-education">
      <div className="education-header">
        <h1 className="education-title">⚽ Football Pitch Masterclass</h1>
        <p className="education-subtitle">
          Master every zone, concept, and tactical area of the pitch
        </p>
      </div>

      <div className="education-tabs">
        <button
          className={`tab-button ${activeTab === 'zones' ? 'active' : ''}`}
          onClick={() => setActiveTab('zones')}
        >
          🎯 Pitch Zones
        </button>
        <button
          className={`tab-button ${activeTab === 'concepts' ? 'active' : ''}`}
          onClick={() => setActiveTab('concepts')}
        >
          🧠 Tactical Concepts
        </button>
        <button
          className={`tab-button ${activeTab === 'dimensions' ? 'active' : ''}`}
          onClick={() => setActiveTab('dimensions')}
        >
          📐 Pitch Dimensions
        </button>
      </div>

      {activeTab === 'zones' && (
        <div className="zones-section">
          <div className="interactive-pitch-container">
            <h2 className="section-heading">Interactive Pitch Zones</h2>
            <p className="section-description">Click on any zone to learn more</p>
            
            <div className="pitch-wrapper">
              <div className="interactive-pitch">
                {/* Pitch markings */}
                <div className="pitch-marking center-line"></div>
                <div className="pitch-marking center-circle"></div>
                <div className="pitch-marking penalty-area-top"></div>
                <div className="pitch-marking penalty-area-bottom"></div>
                <div className="pitch-marking goal-area-top"></div>
                <div className="pitch-marking goal-area-bottom"></div>

                {/* Interactive zones */}
                {Object.values(pitchZones).map((zone) => (
                  <div
                    key={zone.id}
                    className={`pitch-zone ${selectedZone?.id === zone.id ? 'selected' : ''}`}
                    style={{
                      left: zone.position.x,
                      top: zone.position.y,
                      width: zone.position.width,
                      height: zone.position.height,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => setSelectedZone(zone)}
                  >
                    <span className="zone-label">{zone.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {selectedZone && (
            <div className="zone-details">
              <div className="zone-details-header">
                <h3 className="zone-details-title">{selectedZone.name}</h3>
                <span className={`importance-badge importance-${selectedZone.importance.toLowerCase()}`}>
                  {selectedZone.importance} Importance
                </span>
              </div>
              <p className="zone-details-description">{selectedZone.description}</p>
              <div className="zone-details-content">
                <p className="zone-info">{selectedZone.details}</p>
                <h4 className="tips-title">💡 Key Tips:</h4>
                <ul className="tips-list">
                  {selectedZone.tips.map((tip, index) => (
                    <li key={index} className="tip-item">{tip}</li>
                  ))}
                </ul>
              </div>
              <button 
                className="close-details"
                onClick={() => setSelectedZone(null)}
              >
                Close
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'concepts' && (
        <div className="concepts-section">
          <h2 className="section-heading">Tactical Concepts & Principles</h2>
          <div className="concepts-grid">
            {pitchConcepts.map((concept, index) => (
              <div key={index} className="concept-card">
                <div className="concept-icon">{concept.icon}</div>
                <h3 className="concept-title">{concept.title}</h3>
                <p className="concept-description">{concept.description}</p>
                <p className="concept-details">{concept.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'dimensions' && (
        <div className="dimensions-section">
          <h2 className="section-heading">Official Pitch Dimensions</h2>
          <div className="dimensions-grid">
            <div className="dimension-card">
              <h3>📏 Length</h3>
              <p>{pitchDimensions.length}</p>
            </div>
            <div className="dimension-card">
              <h3>📐 Width</h3>
              <p>{pitchDimensions.width}</p>
            </div>
            <div className="dimension-card">
              <h3>🥅 Goal Size</h3>
              <p>{pitchDimensions.goalSize}</p>
            </div>
            <div className="dimension-card">
              <h3>⚽ Center Circle</h3>
              <p>{pitchDimensions.centerCircle}</p>
            </div>
            <div className="dimension-card">
              <h3>📦 Penalty Area</h3>
              <p>{pitchDimensions.penaltyArea}</p>
            </div>
            <div className="dimension-card">
              <h3>🎯 Penalty Spot</h3>
              <p>{pitchDimensions.penaltySpot}</p>
            </div>
            <div className="dimension-card">
              <h3>📦 Goal Area</h3>
              <p>{pitchDimensions.goalArea}</p>
            </div>
            <div className="dimension-card">
              <h3>🚩 Corner Arc</h3>
              <p>{pitchDimensions.cornerArc}</p>
            </div>
          </div>
          
          <div className="dimensions-info">
            <h3>📋 Additional Information</h3>
            <ul>
              <li>FIFA regulations allow for variation in pitch size</li>
              <li>International matches require: 100-110m x 64-75m</li>
              <li>Premier League standard: 105m x 68m</li>
              <li>Penalty spot distance: 11 meters (12 yards) from goal line</li>
              <li>Technical area extends 1 meter on each side of bench</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default PitchEducation;