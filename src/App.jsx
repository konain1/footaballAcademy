import React, { useState } from 'react';
import { formations } from './data/formations';
import FormationSelector from './components/FormationSelector';
import FormationDisplay from './components/FormationDisplay';
import PitchEducation from './components/PitchEducation';
import TacticalConcepts from './components/TacticalConcepts';
import './App.css';
import PlayerRoles from './components/PlayerRoles';
import Contact from './components/Contact';
import About from './components/About';

function App() {
  const [selectedFormation, setSelectedFormation] = useState(null);
  const [currentView, setCurrentView] = useState('home'); // 'home', 'formations', 'education'

  const handleFormationSelect = (formation) => {
    setSelectedFormation(formation);
  };

  const handleBackToSelection = () => {
    setSelectedFormation(null);
  };

  const handleNavigation = (view) => {
    setCurrentView(view);
    setSelectedFormation(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-main">
            <h1 
              className="header-title"
              onClick={() => handleNavigation('home')}
              style={{ cursor: 'pointer' }}
            >
              ⚽ KO9 Football Academy
            </h1>
            
            {/* Navigation */}
            <nav className="header-nav">
              <button
                onClick={() => handleNavigation('home')}
                className={`nav-button ${currentView === 'home' ? 'active' : ''}`}
              >
                🏠 Home
              </button>
              <button
                onClick={() => handleNavigation('formations')}
                className={`nav-button ${currentView === 'formations' ? 'active' : ''}`}
              >
                📊 Formations
              </button>
              <button
                onClick={() => handleNavigation('education')}
                className={`nav-button ${currentView === 'education' ? 'active' : ''}`}
              >
                🎓 Pitch Education
              </button>
            </nav>

            {selectedFormation && currentView === 'formations' && (
              <button
                onClick={handleBackToSelection}
                className="back-button"
              >
                ← Back to Formations
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {currentView === 'home' && (
          <div className="home-section">
            <div className="hero-section">
              <h2 className="hero-title">Welcome to KO9 Football Academy</h2>
              <p className="hero-subtitle">
                Master tactical formations and understand every zone of the pitch
              </p>
              <div className="hero-buttons">
                <button 
                  className="hero-button primary"
                  onClick={() => handleNavigation('formations')}
                >
                  Explore Formations
                </button>
                <button 
                  className="hero-button secondary"
                  onClick={() => handleNavigation('education')}
                >
                  Learn Pitch Zones
                </button>
              </div>
            </div>

            <div className="features-grid">
              <div onClick={() => handleNavigation('formations')} className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Tactical Formations</h3>
                <p>Study professional formations like 4-3-3, 4-4-2, and 3-5-2</p>
              </div>
              <div onClick={() => handleNavigation('education')} className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3 >Pitch Zones</h3>
                <p>Understand Zone 14, half spaces, and all critical areas</p>
              </div>
              <div onClick={() => handleNavigation('tactical')} className="feature-card">
                <div className="feature-icon">🧠</div>
                <h3>Tactical Concepts</h3>
                <p>Learn pressing, overloads, and advanced football tactics</p>
              </div>
              <div onClick={() => handleNavigation('playerroles')} className="feature-card">
                <div className="feature-icon">⚽</div>
                <h3>Player Roles</h3>
                <p>Discover responsibilities for every position on the pitch</p>
              </div>
            </div>
          </div>
        )}

        {currentView === 'formations' && !selectedFormation && (
          <FormationSelector
            formations={formations}
            selectedFormation={selectedFormation}
            onFormationSelect={handleFormationSelect}
          />
        )}

        {currentView === 'formations' && selectedFormation && (
          <FormationDisplay formation={selectedFormation} />
        )}

        {currentView === 'education' && (
          <PitchEducation />
        )}
        {currentView == 'tactical' && (
          <TacticalConcepts />
        )}

        {
          currentView === 'playerroles' && (
            <PlayerRoles />
          )
        }
        {
          currentView ==='contact' && (
            <Contact />
          )
        }
        {
          currentView === 'about' && (
            <About/>
          )
        }
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            KO9 Football Academy - Master the art of tactical formations and elevate your game.
          </p>
          <p className="footer-subtext">
            Professional football training and tactical education
          </p>
          <div className="footer-divider"></div>
          <div className="footer-links">
            <a href="#" className="footer-link" onClick={() => handleNavigation('home')}>Home</a>
            <a href="#" className="footer-link" onClick={() => handleNavigation('formations')}>Formations</a>
            <a href="#" className="footer-link" onClick={() => handleNavigation('education')}>Education</a>
            <a href="#" className="footer-link" onClick={()=>handleNavigation('about')}>About Us</a>
            <a href="#" className="footer-link" onClick={()=>handleNavigation('contact')}>Contact</a>
          </div>
          <div className="footer-copyright">
            © 2025 KO9 Football Academy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;