import React from 'react';

const About = () => {
  const features = [
    { icon: '🔍', title: 'Interactive Learning' },
    { icon: '💡', title: 'Expert Insights' },
    { icon: '📊', title: 'Visual Analytics' },
    { icon: '🏆', title: 'Pro Tips' }
  ];

  const cards = [
    {
      icon: '⚽',
      title: 'Our Mission',
      text: 'To make football tactical knowledge accessible to everyone, from beginners to advanced players, through interactive and engaging learning experiences.'
    },
    {
      icon: '🎯',
      title: 'What We Offer',
      text: 'Interactive pitch zones, tactical concepts, real-time analysis, and comprehensive guides to help you understand the beautiful game like never before.'
    },
    {
      icon: '📚',
      title: 'Learn & Grow',
      text: 'Whether you\'re a player, coach, or passionate fan, our platform provides the tools and knowledge to elevate your understanding of football tactics and strategy.'
    }
  ];

  const styles = {
    aboutSection: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '40px 20px'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      background: 'white',
      padding: '50px',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
    },
    hero: {
      textAlign: 'center',
      marginBottom: '50px'
    },
    heroTitle: {
      fontSize: '2.5rem',
      fontWeight: '900',
      background: 'linear-gradient(135deg, #004d98 0%, #a50044 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      margin: '0 0 20px 0'
    },
    heroSubtitle: {
      fontSize: '1.3rem',
      color: '#495057',
      fontWeight: '600',
      margin: '0'
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      marginBottom: '40px'
    },
    card: {
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      padding: '30px',
      borderRadius: '16px',
      borderLeft: '5px solid #edbb00',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    cardIcon: {
      fontSize: '2.5rem',
      marginBottom: '15px',
      display: 'block'
    },
    cardTitle: {
      fontSize: '1.4rem',
      fontWeight: '800',
      color: '#004d98',
      margin: '0 0 15px 0'
    },
    cardText: {
      fontSize: '1.05rem',
      color: '#495057',
      lineHeight: '1.8',
      margin: '0'
    },
    mission: {
      background: 'linear-gradient(135deg, #004d98 0%, #a50044 100%)',
      padding: '40px',
      borderRadius: '16px',
      textAlign: 'center',
      color: 'white',
      marginBottom: '40px'
    },
    missionTitle: {
      fontSize: '2rem',
      fontWeight: '800',
      margin: '0 0 20px 0'
    },
    missionText: {
      fontSize: '1.15rem',
      lineHeight: '1.8',
      margin: '0',
      fontWeight: '500'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '40px'
    },
    featureItem: {
      background: 'white',
      padding: '25px',
      borderRadius: '12px',
      border: '2px solid #e9ecef',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    featureIcon: {
      fontSize: '2rem',
      marginBottom: '10px',
      display: 'block'
    },
    featureTitle: {
      fontSize: '1.1rem',
      fontWeight: '700',
      color: '#1f2937',
      margin: '0'
    },
    differentiators: {
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      padding: '40px',
      borderRadius: '16px',
      borderLeft: '8px solid #a50044'
    },
    diffTitle: {
      fontSize: '2rem',
      fontWeight: '800',
      color: '#1f2937',
      margin: '0 0 30px 0',
      textAlign: 'center'
    },
    diffGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '25px'
    },
    diffItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '15px'
    },
    diffIcon: {
      fontSize: '2rem',
      flexShrink: '0'
    },
    diffItemTitle: {
      fontSize: '1.1rem',
      fontWeight: '700',
      color: '#004d98',
      margin: '0 0 8px 0'
    },
    diffItemText: {
      fontSize: '0.95rem',
      color: '#495057',
      margin: '0',
      lineHeight: '1.5'
    }
  };

  const [hoveredCard, setHoveredCard] = React.useState(null);
  const [hoveredFeature, setHoveredFeature] = React.useState(null);

  const getCardStyle = (index) => ({
    ...styles.card,
    transform: hoveredCard === index ? 'translateY(-5px)' : 'translateY(0)',
    boxShadow: hoveredCard === index ? '0 8px 20px rgba(0, 77, 152, 0.15)' : 'none',
    borderLeftColor: hoveredCard === index ? '#004d98' : '#edbb00'
  });

  const getFeatureStyle = (index) => ({
    ...styles.featureItem,
    transform: hoveredFeature === index ? 'scale(1.05)' : 'scale(1)',
    boxShadow: hoveredFeature === index ? '0 5px 15px rgba(237, 187, 0, 0.2)' : 'none',
    borderColor: hoveredFeature === index ? '#edbb00' : '#e9ecef'
  });

  return (
    <div style={styles.aboutSection}>
      <div style={styles.container}>
        {/* Hero Section */}
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>About Pitch Perfect</h1>
          <p style={styles.heroSubtitle}>Your Ultimate Football Education Platform</p>
        </div>
        
        {/* Content Cards */}
        <div style={styles.contentGrid}>
          {cards.map((card, index) => (
            <div 
              key={index} 
              style={getCardStyle(index)}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <span style={styles.cardIcon}>{card.icon}</span>
              <h3 style={styles.cardTitle}>{card.title}</h3>
              <p style={styles.cardText}>{card.text}</p>
            </div>
          ))}
        </div>
        
        {/* Mission Statement */}
        <div style={styles.mission}>
          <h2 style={styles.missionTitle}>Why Pitch Perfect?</h2>
          <p style={styles.missionText}>
            We believe that understanding football tactics shouldn't be complicated. 
            Our platform combines passion for the sport with cutting-edge technology to 
            deliver an educational experience that's both informative and enjoyable.
          </p>
        </div>
        
        {/* Features Grid */}
        <div style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              style={getFeatureStyle(index)}
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <span style={styles.featureIcon}>{feature.icon}</span>
              <h4 style={styles.featureTitle}>{feature.title}</h4>
            </div>
          ))}
        </div>
        
        {/* Differentiators Section */}
        <div style={styles.differentiators}>
          <h3 style={styles.diffTitle}>What Makes Us Different</h3>
          <div style={styles.diffGrid}>
            <div style={styles.diffItem}>
              <span style={styles.diffIcon}>✨</span>
              <div>
                <h4 style={styles.diffItemTitle}>Comprehensive Coverage</h4>
                <p style={styles.diffItemText}>From basic formations to advanced tactical analysis</p>
              </div>
            </div>
            <div style={styles.diffItem}>
              <span style={styles.diffIcon}>🎮</span>
              <div>
                <h4 style={styles.diffItemTitle}>Interactive Experience</h4>
                <p style={styles.diffItemText}>Click, explore, and learn through hands-on interaction</p>
              </div>
            </div>
            <div style={styles.diffItem}>
              <span style={styles.diffIcon}>📱</span>
              <div>
                <h4 style={styles.diffItemTitle}>Learn Anywhere</h4>
                <p style={styles.diffItemText}>Responsive design works on all your devices</p>
              </div>
            </div>
            <div style={styles.diffItem}>
              <span style={styles.diffIcon}>🌟</span>
              <div>
                <h4 style={styles.diffItemTitle}>Always Updated</h4>
                <p style={styles.diffItemText}>Fresh content based on modern football tactics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;