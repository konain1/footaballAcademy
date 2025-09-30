import React from 'react';
import '../App.css'

const FormationDisplay = ({ formation }) => {
  return (
    <div className="formation-display">
      {/* Formation Title */}
      <div className="formation-header">
        <h2 className="formation-title">{formation.name}</h2>
        <p className="formation-description">{formation.description}</p>
        <div className="formation-difficulty">
          <span className={`difficulty-badge difficulty-${formation.difficulty.toLowerCase()}`}>
            {formation.difficulty}
          </span>
        </div>
      </div>

      {/* Football Pitch */}
      <div className="football-pitch">
        {/* Pitch Lines */}
        <div className="pitch-lines">
          {/* Center Circle */}
          <div className="center-circle"></div>
          
          {/* Center Spot */}
          <div className="center-spot"></div>
          
          {/* Center Line */}
          <div className="center-line"></div>
          
          {/* Penalty Areas */}
          <div className="penalty-area penalty-area-top"></div>
          <div className="penalty-area penalty-area-bottom"></div>
          
          {/* Goal Areas (6-yard boxes) */}
          <div className="goal-area goal-area-top"></div>
          <div className="goal-area goal-area-bottom"></div>
          
          {/* Goals */}
          <div className="goal goal-top"></div>
          <div className="goal goal-bottom"></div>
          
          {/* Penalty Spots */}
          <div className="penalty-spot penalty-spot-top"></div>
          <div className="penalty-spot penalty-spot-bottom"></div>
          
          {/* Corner Arcs */}
          <div className="corner-arc corner-arc-top-left"></div>
          <div className="corner-arc corner-arc-top-right"></div>
          <div className="corner-arc corner-arc-bottom-left"></div>
          <div className="corner-arc corner-arc-bottom-right"></div>
        </div>

        {/* Player Positions */}
        {formation.positions.map((position, index) => (
          <div
            key={index}
            className="player-position"
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
            }}
          >
            <div className="player-circle">
              {position.number}
            </div>
            <div className="player-role">
              {position.role}
            </div>
          </div>
        ))}
      </div>

      {/* Player Roles Section */}
      <div className="player-roles-section">
        <h3 className="section-title player-roles-title">
          <span className="icon">👥</span>
          Player Roles & Responsibilities
        </h3>
        <div className="player-roles-grid">
          {Object.entries(formation.playerRoles).map(([role, description], index) => (
            <div key={index} className="player-role-card">
              <h4 className="role-name">{role}</h4>
              <p className="role-description">{description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Formation Details */}
      <div className="formation-details">
        {/* Advantages */}
        <div className="advantages-section">
          <h3 className="section-title advantages-title">
            <span className="icon">✓</span>
            Advantages
          </h3>
          <ul className="advantages-list">
            {formation.advantages.map((advantage, index) => (
              <li key={index} className="advantage-item">
                <span className="bullet">•</span>
                <span className="text">{advantage}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Disadvantages */}
        <div className="disadvantages-section">
          <h3 className="section-title disadvantages-title">
            <span className="icon">✗</span>
            Disadvantages
          </h3>
          <ul className="disadvantages-list">
            {formation.disadvantages.map((disadvantage, index) => (
              <li key={index} className="disadvantage-item">
                <span className="bullet">•</span>
                <span className="text">{disadvantage}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Formation Traits */}
      <div className="formation-traits-section">
        <h3 className="section-title formation-traits-title">
          <span className="icon">⚙️</span>
          Formation Traits & Characteristics
        </h3>
        <div className="traits-grid">
          {Object.entries(formation.traits).map(([trait, value], index) => (
            <div key={index} className="trait-item">
              <span className="trait-name">{trait}:</span>
              <span className="trait-value">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Best For */}
      <div className="best-for-section">
        <h3 className="section-title best-for-title">
          <span className="icon">📋</span>
          Best For
        </h3>
        <div className="best-for-tags">
          {formation.bestFor.map((item, index) => (
            <span
              key={index}
              className="best-for-tag"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FormationDisplay;
