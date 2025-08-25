import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../css/PropertyDetails.css';
import { properties } from './propertiesData';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundProperty = properties.find(p => p.id === parseInt(id));
    setProperty(foundProperty);
    setLoading(false);
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [id]);

  const handleImageChange = (index) => {
    setCurrentImageIndex(index);
  };

  const contactAgent = () => {
    alert(`Thank you for your interest in ${property.title}! Our agent ${property.agent.name} will contact you soon.`);
  };

  const scheduleViewing = () => {
    alert(`Viewing scheduled for ${property.title}! We'll send you a confirmation email with details.`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading property details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="error-container">
        <h2>Property Not Found</h2>
        <p>The property you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="property-details">
      <div className="container">
        <motion.button 
          className="back-btn"
          onClick={() => navigate('/')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ x: -5 }}
        >
          <i className="fas fa-arrow-left"></i>
          Back to Properties
        </motion.button>
        
        <motion.div 
          className="property-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="property-title">{property.title}</h1>
          <p className="property-location">
            <i className="fas fa-map-marker-alt"></i>
            {property.location}
          </p>
          <div className="property-price">{property.price}</div>
          <span className="property-status">{property.status}</span>
        </motion.div>
        
        <motion.div 
          className="property-gallery"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="main-image">
            <img 
              src={property.gallery[currentImageIndex]} 
              alt={property.title}
              key={currentImageIndex}
            />
          </div>
          <div className="thumbnail-grid">
            {property.gallery.map((image, index) => (
              <div 
                key={index}
                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => handleImageChange(index)}
              >
                <img src={image} alt={`${property.title} ${index + 1}`} />
              </div>
            ))}
          </div>
        </motion.div>
        
        <div className="property-info-grid">
          <motion.div 
            className="property-description"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2>Property Description</h2>
            <p>{property.description}</p>
            
            <div className="property-stats">
              <div className="stat-item">
                <div className="stat-number">{property.bedrooms}</div>
                <div className="stat-label">Bedrooms</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{property.bathrooms}</div>
                <div className="stat-label">Bathrooms</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{property.sqft.toLocaleString()}</div>
                <div className="stat-label">Sq Ft</div>
              </div>
            </div>
            
            <h3>Property Features</h3>
            <div className="property-features">
              {property.features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <i className="fas fa-check"></i>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            <h3>Amenities</h3>
            <div className="amenities">
              {property.amenities.map((amenity, index) => (
                <span key={index} className="amenity">{amenity}</span>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="property-sidebar"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="agent-info">
              <div className="agent-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3 className="agent-name">{property.agent.name}</h3>
              <p className="agent-title">{property.agent.title}</p>
              <div className="agent-contact">
                <p><i className="fas fa-phone"></i> {property.agent.phone}</p>
                <p><i className="fas fa-envelope"></i> {property.agent.email}</p>
              </div>
            </div>
            
            <div className="contact-buttons">
              <button className="contact-btn primary" onClick={contactAgent}>
                <i className="fas fa-phone"></i>
                Contact Agent
              </button>
              <button className="contact-btn secondary" onClick={scheduleViewing}>
                <i className="fas fa-calendar"></i>
                Schedule Viewing
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
