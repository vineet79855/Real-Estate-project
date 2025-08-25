import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../css/Hero.css';

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({ properties: 0, clients: 0, locations: 0 });
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      animateCounters();
    }
  }, [inView]);

  const animateCounters = () => {
    const targets = { properties: 500, clients: 1000, locations: 50 };
    const duration = 2000;
    const steps = 60;
    const increment = {
      properties: targets.properties / steps,
      clients: targets.clients / steps,
      locations: targets.locations / steps
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setStats({
        properties: Math.min(Math.floor(increment.properties * currentStep), targets.properties),
        clients: Math.min(Math.floor(increment.clients * currentStep), targets.clients),
        locations: Math.min(Math.floor(increment.locations * currentStep), targets.locations)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setStats(targets);
      }
    }, duration / steps);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const propertiesSection = document.getElementById('properties');
      if (propertiesSection) {
        propertiesSection.scrollIntoView({ behavior: 'smooth' });
      }
      // Trigger search in Properties component
      window.dispatchEvent(new CustomEvent('searchProperties', { detail: searchQuery }));
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>
      
      <motion.div 
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Find Your Dream Home
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Discover the perfect property in your favorite neighborhood with our modern platform
        </motion.p>
        
        <motion.div 
          className="search-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <form className="search-box" onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Enter location, property type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">
              <i className="fas fa-search"></i>
            </button>
          </form>
        </motion.div>
      </motion.div>
      
      <motion.div 
        className="hero-stats"
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="stat">
          <h3>{stats.properties}+</h3>
          <p>Properties</p>
        </div>
        <div className="stat">
          <h3>{stats.clients}+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat">
          <h3>{stats.locations}+</h3>
          <p>Locations</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
