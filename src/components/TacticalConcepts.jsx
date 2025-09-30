
import React from 'react';
import './TacticalConcepts.css';

const concepts = [
  {
    icon: '🧠',
    title: 'Pressing',
    description: 'Pressing is a defensive tactic where players aggressively close down opponents to win back possession quickly.',
  },
  {
    icon: '🔄',
    title: 'Overloads',
    description: 'Overloads create numerical superiority in specific areas of the pitch, allowing teams to progress or defend more effectively.',
  },
  {
    icon: '↔️',
    title: 'Switch of Play',
    description: 'Moving the ball quickly from one side of the pitch to the other to exploit space and disrupt defensive structures.',
  },
  {
    icon: '🧱',
    title: 'Compactness',
    description: 'Keeping players close together to minimize spaces for the opposition, making it harder to penetrate the defense.',
  },
];

function TacticalConcepts() {
  return (
    <section className="tactical-concepts">
      <h2 className="tc-title">Tactical Concepts</h2>
      <div className="tc-grid">
        {concepts.map(({ icon, title, description }) => (
          <div className="tc-card" key={title}>
            <div className="tc-icon">{icon}</div>
            <h3 className="tc-card-title">{title}</h3>
            <p className="tc-card-desc">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TacticalConcepts;
