'use client'

import { useState } from 'react'

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  header: {
    background: 'rgba(255, 255, 255, 0.95)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  nav: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  navLink: {
    color: '#333',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.3s',
    cursor: 'pointer',
  },
  hero: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '6rem 2rem',
    textAlign: 'center',
    color: 'white',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    lineHeight: 1.2,
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    marginBottom: '2rem',
    opacity: 0.95,
  },
  heroDescription: {
    fontSize: '1.125rem',
    maxWidth: '800px',
    margin: '0 auto 3rem',
    lineHeight: 1.6,
    opacity: 0.9,
  },
  ctaButton: {
    background: 'white',
    color: '#667eea',
    padding: '1rem 2.5rem',
    fontSize: '1.125rem',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'transform 0.3s, box-shadow 0.3s',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  section: {
    background: 'white',
    padding: '5rem 2rem',
  },
  sectionAlt: {
    background: '#f9fafb',
    padding: '5rem 2rem',
  },
  sectionContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '3rem',
    color: '#333',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  },
  card: {
    background: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  cardIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#333',
  },
  cardDescription: {
    color: '#666',
    lineHeight: 1.6,
  },
  footer: {
    background: '#1f2937',
    color: 'white',
    padding: '3rem 2rem',
    textAlign: 'center',
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem',
    textAlign: 'left',
  },
  footerSection: {
    padding: '1rem',
  },
  footerTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  footerText: {
    color: '#d1d5db',
    lineHeight: 1.6,
    marginBottom: '0.5rem',
  },
  copyright: {
    borderTop: '1px solid #374151',
    paddingTop: '2rem',
    color: '#9ca3af',
  }
}

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState(null)

  const products = [
    {
      icon: '🌾',
      title: 'Agricultural Seeds',
      description: 'High-quality seeds for various crops, ensuring optimal yield and disease resistance.'
    },
    {
      icon: '🧪',
      title: 'Fertilizers',
      description: 'Organic and chemical fertilizers designed to enhance soil fertility and crop nutrition.'
    },
    {
      icon: '🛡️',
      title: 'Crop Protection',
      description: 'Advanced pesticides and herbicides to protect your crops from pests and diseases.'
    },
    {
      icon: '🚜',
      title: 'Farm Equipment',
      description: 'Modern agricultural machinery and tools for efficient farming operations.'
    },
    {
      icon: '💧',
      title: 'Irrigation Solutions',
      description: 'Water-efficient irrigation systems for sustainable agriculture practices.'
    },
    {
      icon: '📊',
      title: 'Consulting Services',
      description: 'Expert agricultural consulting to optimize your farm productivity and profitability.'
    }
  ]

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <div style={styles.logo}>Parakh Agro Industries Ltd</div>
          <ul style={styles.navLinks}>
            <li><a style={styles.navLink} href="#home">Home</a></li>
            <li><a style={styles.navLink} href="#about">About</a></li>
            <li><a style={styles.navLink} href="#products">Products</a></li>
            <li><a style={styles.navLink} href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" style={styles.hero}>
        <h1 style={styles.heroTitle}>Growing Together,<br/>Harvesting Success</h1>
        <p style={styles.heroSubtitle}>Your Trusted Partner in Agricultural Excellence</p>
        <p style={styles.heroDescription}>
          Parakh Agro Industries Ltd is committed to empowering farmers with innovative agricultural solutions,
          quality products, and expert guidance for sustainable farming practices.
        </p>
        <button
          style={styles.ctaButton}
          onMouseOver={(e) => {
            e.target.style.transform = 'scale(1.05)'
            e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)'
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'scale(1)'
            e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)'
          }}
        >
          Explore Our Products
        </button>
      </section>

      <section id="about" style={styles.section}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Why Choose Parakh Agro?</h2>
          <div style={styles.grid}>
            <div style={styles.card}>
              <div style={styles.cardIcon}>✨</div>
              <h3 style={styles.cardTitle}>Quality Assurance</h3>
              <p style={styles.cardDescription}>
                All our products undergo rigorous quality checks to ensure the highest standards.
              </p>
            </div>
            <div style={styles.card}>
              <div style={styles.cardIcon}>🌱</div>
              <h3 style={styles.cardTitle}>Sustainable Practices</h3>
              <p style={styles.cardDescription}>
                We promote eco-friendly farming methods that protect the environment.
              </p>
            </div>
            <div style={styles.card}>
              <div style={styles.cardIcon}>🤝</div>
              <h3 style={styles.cardTitle}>Farmer Support</h3>
              <p style={styles.cardDescription}>
                Dedicated support team providing guidance and assistance throughout your farming journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" style={styles.sectionAlt}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Our Products & Services</h2>
          <div style={styles.grid}>
            {products.map((product, index) => (
              <div
                key={index}
                style={{
                  ...styles.card,
                  transform: hoveredCard === index ? 'translateY(-10px)' : 'translateY(0)',
                  boxShadow: hoveredCard === index
                    ? '0 10px 20px rgba(0,0,0,0.15)'
                    : '0 4px 6px rgba(0,0,0,0.1)'
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={styles.cardIcon}>{product.icon}</div>
                <h3 style={styles.cardTitle}>{product.title}</h3>
                <p style={styles.cardDescription}>{product.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" style={styles.section}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Get In Touch</h2>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <p style={{ fontSize: '1.125rem', color: '#666', lineHeight: 1.8, marginBottom: '2rem' }}>
              Have questions about our products or services? We're here to help you succeed in your agricultural ventures.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
              <div style={{ fontSize: '1.125rem', color: '#333' }}>
                <strong>📞 Phone:</strong> +91-XXXXXXXXXX
              </div>
              <div style={{ fontSize: '1.125rem', color: '#333' }}>
                <strong>✉️ Email:</strong> info@parakhagro.com
              </div>
              <div style={{ fontSize: '1.125rem', color: '#333' }}>
                <strong>📍 Address:</strong> Industrial Area, India
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerGrid}>
            <div style={styles.footerSection}>
              <h3 style={styles.footerTitle}>Parakh Agro Industries Ltd</h3>
              <p style={styles.footerText}>
                Leading the way in agricultural innovation and sustainable farming solutions.
              </p>
            </div>
            <div style={styles.footerSection}>
              <h3 style={styles.footerTitle}>Quick Links</h3>
              <p style={styles.footerText}>About Us</p>
              <p style={styles.footerText}>Products</p>
              <p style={styles.footerText}>Services</p>
              <p style={styles.footerText}>Contact</p>
            </div>
            <div style={styles.footerSection}>
              <h3 style={styles.footerTitle}>Connect With Us</h3>
              <p style={styles.footerText}>Follow us on social media for updates and farming tips.</p>
            </div>
          </div>
          <div style={styles.copyright}>
            <p>&copy; 2025 Parakh Agro Industries Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
