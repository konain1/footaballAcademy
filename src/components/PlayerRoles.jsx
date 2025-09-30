// ...existing code...
import React, { useState } from 'react';
import './PlayerRoles.css';
import RoleDetail from './RoleDetail';

const roles = [
  { icon: '🧤', name: 'Goalkeeper', description: 'Last line of defence — shot stopping, commanding area and quick distribution to start attacks.', color: '#06b6d4' },

  { icon: '🛡️', name: 'Ball-Playing Centre Back', description: 'Comfortable on the ball, progresses play from the back with accurate passes and positioning.', color: '#059669' },
  { icon: '🧱', name: 'Centre Back', description: 'Solid defender who maintains line, wins aerial duels and clears danger under pressure.', color: '#0f766e' },
  { icon: '🧹', name: 'Sweeper', description: 'Covers space behind the defence, cleans up through-balls and starts counters from deep.', color: '#0ea5a4' },

  { icon: '🦶', name: 'Fullback / Wingback', description: 'Provides width, overlaps wingers and balances defensive duties with attacking support.', color: '#10b981' },

  { icon: '🎯', name: 'False 9', description: 'Drops into midfield to create overloads, link play and drag centre backs out of position.', color: '#ef4444' },
  { icon: '⚡', name: 'Poacher', description: 'Penalty-area finisher — excellent at positioning, reactions and converting chances inside the box.', color: '#f97316' },
  { icon: '🌪️', name: 'Shadow Striker', description: 'Plays off the striker, makes late runs into the box and exploits spaces between lines.', color: '#ef5aa4' },
  { icon: '🏹', name: 'Target Man', description: 'Hold-up forward who wins headers, brings teammates into play and occupies defenders.', color: '#a855f7' },
  { icon: '🏆', name: 'Complete Forward', description: 'Versatile striker who can dribble, hold play, finish and assist — does a bit of everything.', color: '#f43f5e' },

  { icon: '🔌', name: 'Box-to-Box Midfielder', description: 'High stamina midfielder who contributes in defence and attack, linking phases up the pitch.', color: '#7c3aed' },
  { icon: '🎛️', name: 'Deep-Lying Playmaker', description: 'Dictates tempo from deep, recycles possession and plays progressive long/short passes.', color: '#0ea5a4' },
  { icon: '🧭', name: 'Anchorman (Defensive Mid)', description: 'Protects the back line, breaks up play and keeps positional discipline for the team.', color: '#065f46' },
  { icon: '🎩', name: 'Advanced Playmaker', description: 'Creative engine near the attack — crafts chances with vision, through balls and set-piece delivery.', color: '#f59e0b' },
  { icon: '🔒', name: 'Destroyer', description: 'Aggressive ball-winner whose primary job is to tackle, intercept and stop opposition attacks.', color: '#334155' },

  { icon: '🪽', name: 'Inverted Winger', description: 'Cuts inside onto stronger foot to shoot or create, helps overload central areas.', color: '#fb7185' },
  { icon: '🏃‍♂️', name: 'Traditional Winger', description: 'Stretches play wide, beats defenders and delivers crosses into the box.', color: '#06b6d4' }
];

function PlayerRoles() {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <section className="player-roles">
      <div className="pr-header">
        <div>
          <h2 className="pr-title">Player Roles</h2>
          <p className="pr-subtitle">Common specialized roles — descriptions and quick pro tips.</p>
        </div>
        <button className="pr-action">Explore Roles</button>
      </div>

      <div className="pr-grid">
        {roles.map(({ icon, name, description, color }) => (
          <article
            role="button"
            tabIndex={0}
            className="pr-card"
            key={name}
            style={{ borderColor: color, cursor: 'pointer' }}
            onClick={() => setSelectedRole({ icon, name, description, color })}
            onKeyDown={(e) => { if (e.key === 'Enter') setSelectedRole({ icon, name, description, color }); }}
          >
            <div className="pr-left">
              <div
                className="pr-icon"
                style={{ background: `linear-gradient(135deg, ${color}, rgba(255,255,255,0.06))` }}
                aria-hidden
              >
                <span className="pr-emoji">{icon}</span>
              </div>
            </div>

            <div className="pr-body">
              <h3 className="pr-name">{name}</h3>
              <p className="pr-desc">{description}</p>
              <div className="pr-footer">
                <span className="pr-tag">Role</span>
                <span className="pr-tip">Pro tip: communicate & read spaces</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedRole && (
        <RoleDetail
          role={selectedRole}
          onClose={() => setSelectedRole(null)}
        />
      )}
    </section>
  );
}

export default PlayerRoles;
// ...existing code...