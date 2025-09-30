import React from 'react';
import './FormationSelector.css'
const FormationSelector = ({ formations, selectedFormation, onFormationSelect }) => {
  return (
    <div className="formation-selector">
      <h2 className="formation-selector-title">
        Master Tactical Formations
      </h2>
      
      <div className="formation-grid">
        {formations.map((formation) => (
          <button
            key={formation.id}
            onClick={() => onFormationSelect(formation)}
            className={`formation-card ${
              selectedFormation?.id === formation.id ? 'formation-card-selected' : ''
            }`}
          >
            <div className="formation-card-content">
              <h3 className="formation-card-name">
                {formation.name}
              </h3>
              <p className="formation-card-description">
                {formation.description}
              </p>
              <div className="formation-card-difficulty">
                <span className={`difficulty-badge difficulty-${formation.difficulty.toLowerCase()}`}>
                  {formation.difficulty}
                </span>
              </div>
              <div className="formation-card-best-for">
                Best for: {formation.bestFor.slice(0, 2).join(', ')}
                {formation.bestFor.length > 2 && '...'}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FormationSelector;
