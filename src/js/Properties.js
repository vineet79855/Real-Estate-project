import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../css/Properties.css';
import { properties } from './propertiesData';

const Properties = () => {
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    // Listen for search events from Hero component
    const handleSearch = (event) => {
      const query = event.detail;
      setSearchQuery(query);
      searchProperties(query);
    };

    window.addEventListener('searchProperties', handleSearch);
    return () => window.removeEventListener('searchProperties', handleSearch);
  }, []);

  const filterProperties = (type) => {
    setActiveFilter(type);
    let filtered = properties;
    
    if (type !== 'all') {
      filtered = properties.filter(property => property.type === type);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredProperties(filtered);
  };

  const searchProperties = (query) => {
    const searchTerm = query.toLowerCase();
    let filtered = properties;
    
    if (activeFilter !== 'all') {
      filtered = properties.filter(property => property.type === activeFilter);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(searchTerm) ||
        property.location.toLowerCase().includes(searchTerm) ||
        property.type.toLowerCase().includes(searchTerm) ||
        property.description.toLowerCase().includes(searchTerm)
      );
    }
    
    setFilteredProperties(filtered);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="properties" className="properties">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2>Featured Properties</h2>
          
          <div className="filters">
            {['all', 'house', 'apartment', 'villa'].map((filter) => (
              <button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => filterProperties(filter)}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
                {filter === 'all' ? '' : 's'}
              </button>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="properties-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {filteredProperties.map((property) => (
            <motion.div
              key={property.id}
              className="property-card"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="property-image">
                <img src={property.image} alt={property.title} />
                <div className="property-badge">{property.status}</div>
                <div className="property-overlay">
                  <Link to={`/property/${property.id}`} className="view-details-btn">
                    <i className="fas fa-eye"></i>
                    View Details
                  </Link>
                </div>
              </div>
              
              <div className="property-info">
                <h3 className="property-title">{property.title}</h3>
                <p className="property-location">
                  <i className="fas fa-map-marker-alt"></i>
                  {property.location}
                </p>
                
                <div className="property-features">
                  <span className="feature">
                    <i className="fas fa-bed"></i>
                    {property.bedrooms} Beds
                  </span>
                  <span className="feature">
                    <i className="fas fa-bath"></i>
                    {property.bathrooms} Baths
                  </span>
                  <span className="feature">
                    <i className="fas fa-ruler-combined"></i>
                    {property.sqft} sqft
                  </span>
                </div>
                
                <div className="property-price">{property.price}</div>
                
                <Link to={`/property/${property.id}`} className="property-btn">
                  View Details
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {filteredProperties.length === 0 && (
          <motion.div 
            className="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <i className="fas fa-search"></i>
            <h3>No properties found</h3>
            <p>Try adjusting your search criteria or filters</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Properties;
