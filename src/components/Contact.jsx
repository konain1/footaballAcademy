import React from 'react';

const Contact = () => {
  const contactDetails = [
    {
      icon: '📧',
      label: 'Email',
      value: 'kaunainkasab@gmail.com',
      link: 'mailto:kaunainkasab@gmail.com',
      isLink: true
    },
    {
      icon: '💻',
      label: 'Profession',
      value: 'Software Developer',
      isLink: false
    },
    {
      icon: '⚽',
      label: 'Passion',
      value: 'Football Enthusiast',
      isLink: false
    }
  ];

  const socialLinks = [
    { icon: '💼', label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: '💻', label: 'GitHub', url: 'https://github.com' },
    { icon: '🐦', label: 'Twitter', url: 'https://twitter.com' },
    { icon: '📷', label: 'Instagram', url: 'https://instagram.com' }
  ];

  const styles = {
    contactSection: {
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
    header: {
      textAlign: 'center',
      marginBottom: '50px'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: '900',
      background: 'linear-gradient(135deg, #004d98 0%, #a50044 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      margin: '0 0 15px 0'
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#6c757d',
      margin: '0',
      fontWeight: '500'
    },
    profile: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      padding: '40px',
      borderRadius: '20px',
      marginBottom: '40px',
      border: '3px solid #edbb00'
    },
    avatar: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #004d98 0%, #a50044 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '3rem',
      color: 'white',
      fontWeight: '900',
      marginBottom: '20px',
      boxShadow: '0 8px 20px rgba(0, 77, 152, 0.3)'
    },
    name: {
      fontSize: '2rem',
      fontWeight: '800',
      color: '#1f2937',
      margin: '0 0 10px 0',
      textTransform: 'capitalize'
    },
    role: {
      fontSize: '1.3rem',
      fontWeight: '700',
      color: '#004d98',
      margin: '0 0 5px 0'
    },
    passion: {
      fontSize: '1.1rem',
      color: '#a50044',
      fontWeight: '600',
      fontStyle: 'italic',
      margin: '0'
    },
    detailsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '25px',
      marginBottom: '40px'
    },
    card: {
      background: 'white',
      padding: '30px',
      borderRadius: '16px',
      border: '2px solid #e9ecef',
      transition: 'all 0.3s ease',
      textAlign: 'center',
      cursor: 'pointer'
    },
    cardIcon: {
      fontSize: '2.5rem',
      marginBottom: '15px',
      color: '#edbb00',
      display: 'block'
    },
    cardLabel: {
      fontSize: '0.9rem',
      fontWeight: '700',
      color: '#6c757d',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      margin: '0 0 10px 0'
    },
    cardValue: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#1f2937',
      margin: '0',
      wordBreak: 'break-word'
    },
    link: {
      color: '#004d98',
      textDecoration: 'none',
      transition: 'color 0.3s ease'
    },
    social: {
      marginBottom: '40px',
      textAlign: 'center'
    },
    socialTitle: {
      fontSize: '1.5rem',
      fontWeight: '800',
      color: '#1f2937',
      margin: '0 0 20px 0'
    },
    socialLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '20px',
      flexWrap: 'wrap'
    },
    socialLink: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #004d98 0%, #a50044 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '1.5rem',
      textDecoration: 'none',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 10px rgba(0, 77, 152, 0.2)',
      cursor: 'pointer'
    },
    cta: {
      textAlign: 'center',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      padding: '30px',
      borderRadius: '16px',
      borderLeft: '5px solid #edbb00'
    },
    ctaText: {
      fontSize: '1.2rem',
      color: '#495057',
      margin: '0 0 20px 0',
      fontWeight: '600'
    },
    ctaButton: {
      background: 'linear-gradient(135deg, #004d98 0%, #a50044 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 40px',
      borderRadius: '50px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textDecoration: 'none',
      display: 'inline-block'
    }
  };

  const [hoveredCard, setHoveredCard] = React.useState(null);
  const [hoveredSocial, setHoveredSocial] = React.useState(null);
  const [hoveredButton, setHoveredButton] = React.useState(false);

  const getCardStyle = (index) => ({
    ...styles.card,
    transform: hoveredCard === index ? 'translateY(-5px)' : 'translateY(0)',
    boxShadow: hoveredCard === index ? '0 10px 25px rgba(0, 77, 152, 0.15)' : 'none',
    borderColor: hoveredCard === index ? '#004d98' : '#e9ecef'
  });

  const getSocialStyle = (index) => ({
    ...styles.socialLink,
    transform: hoveredSocial === index ? 'translateY(-5px) scale(1.1)' : 'translateY(0) scale(1)',
    boxShadow: hoveredSocial === index ? '0 8px 20px rgba(0, 77, 152, 0.4)' : '0 4px 10px rgba(0, 77, 152, 0.2)'
  });

  const getButtonStyle = () => ({
    ...styles.ctaButton,
    transform: hoveredButton ? 'translateY(-3px)' : 'translateY(0)',
    boxShadow: hoveredButton ? '0 8px 20px rgba(0, 77, 152, 0.4)' : 'none'
  });

  return (
    <div style={styles.contactSection}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Get In Touch</h1>
          <p style={styles.subtitle}>Let's connect and talk about football!</p>
        </div>
        
        {/* Profile Section */}
        <div style={styles.profile}>
          <div style={styles.avatar}>KK</div>
          <h2 style={styles.name}>Kaunain Kasab</h2>
          <p style={styles.role}>Software Developer</p>
          <p style={styles.passion}>⚽ Football Addicted</p>
        </div>
        
        {/* Contact Details */}
        <div style={styles.detailsGrid}>
          {contactDetails.map((detail, index) => (
            <div 
              key={index} 
              style={getCardStyle(index)}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <span style={styles.cardIcon}>{detail.icon}</span>
              <p style={styles.cardLabel}>{detail.label}</p>
              <p style={styles.cardValue}>
                {detail.isLink ? (
                  <a 
                    href={detail.link} 
                    style={styles.link}
                  >
                    {detail.value}
                  </a>
                ) : (
                  detail.value
                )}
              </p>
            </div>
          ))}
        </div>
        
        {/* Social Media */}
        <div style={styles.social}>
          <h3 style={styles.socialTitle}>Connect With Me</h3>
          <div style={styles.socialLinks}>
            {socialLinks.map((social, index) => (
              <a 
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                style={getSocialStyle(index)}
                onMouseEnter={() => setHoveredSocial(index)}
                onMouseLeave={() => setHoveredSocial(null)}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        
        {/* Call to Action */}
        <div style={styles.cta}>
          <p style={styles.ctaText}>Have a project idea or want to collaborate?</p>
          <a 
            href="mailto:kaunainkasab@gmail.com" 
            style={getButtonStyle()}
            onMouseEnter={() => setHoveredButton(true)}
            onMouseLeave={() => setHoveredButton(false)}
          >
            Send Me a Message
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;