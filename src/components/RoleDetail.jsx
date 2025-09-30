import React from 'react';
import './PlayerDetail.css';

function RoleDetail({ role, onClose }) {
  if (!role) return null;

  return (
    <div className="role-modal" role="dialog" aria-modal="true">
      <div className="role-modal-card">
        <header className="role-modal-header">
          <div className="role-header-left">
            <div className="role-icon" style={{ background: `linear-gradient(135deg, ${role.color}, rgba(255,255,255,0.12))` }}>
              <span className="role-emoji">{role.icon}</span>
            </div>
            <div className="role-header-text">
              <h2 className="role-name">{role.name}</h2>
              <span className="role-type">Player Role</span>
            </div>
          </div>
          <button className="role-close" onClick={onClose} aria-label="Close">
            <span>×</span>
          </button>
        </header>

        <div className="role-content">
          <div className="role-description">
            <p>{role.description}</p>
          </div>
          
          <div className="role-attributes">
            <div className="attribute">
              <span className="attribute-label">Position Group</span>
              <span className="attribute-value" style={{ color: role.color }}>
                {role.name.includes('Forward') || role.name.includes('Striker') ? 'Attack' :
                 role.name.includes('Midfielder') || role.name.includes('Playmaker') ? 'Midfield' :
                 role.name.includes('Back') || role.name.includes('Sweeper') ? 'Defense' : 
                 'Goalkeeper'}
              </span>
            </div>
            
            <div className="attribute">
              <span className="attribute-label">Playing Style</span>
              <span className="attribute-value">Professional</span>
            </div>
          </div>

          <div className="role-tips">
            <h3>Key Characteristics</h3>
            <ul>
              <li>Positioning excellence</li>
              <li>Tactical awareness</li>
              <li>Technical proficiency</li>
            </ul>
          </div>

          <div className="role-actions">
            <button className="role-button primary" onClick={onClose}>
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleDetail;