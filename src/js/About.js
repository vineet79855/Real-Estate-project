import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import '../css/About.css';

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="about" className="about">
      <div className="container">
        <motion.div 
          className="about-content"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <h2>About Dream Homes</h2>
            <p>
              We are a leading real estate agency dedicated to helping you find the perfect home. 
              With years of experience and a deep understanding of the market, we provide exceptional 
              service to our clients. Our team of certified professionals is committed to making your 
              real estate journey smooth and successful.
            </p>
            
            <div className="features">
              <motion.div className="feature" variants={itemVariants}>
                <div className="feature-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <div className="feature-content">
                  <h4>Trusted & Reliable</h4>
                  <p>Years of experience in the real estate market with thousands of successful transactions</p>
                </div>
              </motion.div>
              
              <motion.div className="feature" variants={itemVariants}>
                <div className="feature-icon">
                  <i className="fas fa-handshake"></i>
                </div>
                <div className="feature-content">
                  <h4>Expert Guidance</h4>
                  <p>Professional advice from certified agents who understand the local market dynamics</p>
                </div>
              </motion.div>
              
              <motion.div className="feature" variants={itemVariants}>
                <div className="feature-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="feature-content">
                  <h4>24/7 Support</h4>
                  <p>Round the clock customer support to assist you at every step of your journey</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div className="about-image" variants={itemVariants}>
            <div className="image-container">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                alt="Real Estate Office"
              />
              <div className="image-overlay">
                <div className="overlay-content">
                  <h3>Modern Office</h3>
                  <p>Visit our state-of-the-art office for personalized service</p>
                </div>
              </div>
            </div>
            
            <div className="stats-overlay">
              <div className="stat-box">
                <h4>15+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat-box">
                <h4>98%</h4>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
