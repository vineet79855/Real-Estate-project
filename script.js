// Property Data
const properties = [
    {
        id: 1,
        title: "Modern Downtown Apartment",
        location: "Downtown, City Center",
        price: "$450,000",
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1200,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        description: "Beautiful modern apartment in the heart of downtown with stunning city views. Features include hardwood floors, stainless steel appliances, and a private balcony.",
        features: ["Balcony", "Parking", "Gym", "Pool"],
        status: "For Sale"
    },
    {
        id: 2,
        title: "Luxury Family Villa",
        location: "Beverly Hills, CA",
        price: "$2,500,000",
        type: "villa",
        bedrooms: 5,
        bathrooms: 4,
        sqft: 4500,
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        description: "Stunning luxury villa with panoramic views, private pool, and extensive gardens. Perfect for families seeking the ultimate in comfort and style.",
        features: ["Pool", "Garden", "Garage", "Security"],
        status: "For Sale"
    },
    {
        id: 3,
        title: "Cozy Suburban House",
        location: "Suburban District",
        price: "$750,000",
        type: "house",
        bedrooms: 3,
        bathrooms: 2,
        sqft: 2200,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        description: "Charming family home in a quiet suburban neighborhood. Features a large backyard, updated kitchen, and plenty of storage space.",
        features: ["Backyard", "Garage", "Fireplace", "Updated Kitchen"],
        status: "For Sale"
    },
    {
        id: 4,
        title: "Waterfront Penthouse",
        location: "Harbor District",
        price: "$1,800,000",
        type: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        sqft: 2800,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        description: "Exclusive waterfront penthouse with breathtaking ocean views. Features include floor-to-ceiling windows, private elevator, and rooftop terrace.",
        features: ["Ocean View", "Private Elevator", "Rooftop Terrace", "Concierge"],
        status: "For Sale"
    },
    {
        id: 5,
        title: "Mountain Retreat Cabin",
        location: "Mountain Valley",
        price: "$650,000",
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        sqft: 3200,
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        description: "Beautiful mountain cabin with stunning views and modern amenities. Perfect for nature lovers who want comfort and luxury.",
        features: ["Mountain View", "Fireplace", "Deck", "Hot Tub"],
        status: "For Sale"
    },
    {
        id: 6,
        title: "Urban Loft Space",
        location: "Arts District",
        price: "$850,000",
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1800,
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        description: "Converted industrial loft with high ceilings and exposed brick. Located in the vibrant arts district with easy access to galleries and restaurants.",
        features: ["High Ceilings", "Exposed Brick", "Open Floor Plan", "Artist Studio"],
        status: "For Sale"
    }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const propertiesGrid = document.getElementById('properties-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const modal = document.getElementById('property-modal');
const modalContent = document.getElementById('modal-content');
const closeModal = document.querySelector('.close');
const contactForm = document.getElementById('contact-form');

// Mobile Navigation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Render Properties
function renderProperties(propertiesToRender = properties) {
    propertiesGrid.innerHTML = '';
    
    propertiesToRender.forEach(property => {
        const propertyCard = document.createElement('div');
        propertyCard.className = 'property-card';
        propertyCard.innerHTML = `
            <div class="property-image">
                <img src="${property.image}" alt="${property.title}">
                <div class="property-badge">${property.status}</div>
            </div>
            <div class="property-info">
                <h3 class="property-title">${property.title}</h3>
                <p class="property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${property.location}
                </p>
                <div class="property-features">
                    <span class="feature">
                        <i class="fas fa-bed"></i>
                        ${property.bedrooms} Beds
                    </span>
                    <span class="feature">
                        <i class="fas fa-bath"></i>
                        ${property.bathrooms} Baths
                    </span>
                    <span class="feature">
                        <i class="fas fa-ruler-combined"></i>
                        ${property.sqft} sqft
                    </span>
                </div>
                <div class="property-price">${property.price}</div>
                <button class="property-btn" onclick="showPropertyDetails()">
                    View Details
                </button>
            </div>
        `;
        propertiesGrid.appendChild(propertyCard);
    });
}

// Filter Properties
function filterProperties(type) {
    const filteredProperties = type === 'all' 
        ? properties 
        : properties.filter(property => property.type === type);
    renderProperties(filteredProperties);
}

// Filter button event listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        // Filter properties
        filterProperties(btn.dataset.filter);
    });
});

// Search Properties
function searchProperties(query) {
    const searchTerm = query.toLowerCase();
    const filteredProperties = properties.filter(property => 
        property.title.toLowerCase().includes(searchTerm) ||
        property.location.toLowerCase().includes(searchTerm) ||
        property.type.toLowerCase().includes(searchTerm) ||
        property.description.toLowerCase().includes(searchTerm)
    );
    renderProperties(filteredProperties);
}

// Search functionality
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        searchProperties(query);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            searchProperties(query);
        }
    }
});

// Property Modal
function openPropertyModal(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;

    modalContent.innerHTML = `
        <div class="modal-header">
            <img src="${property.image}" alt="${property.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 15px 15px 0 0;">
        </div>
        <div class="modal-body" style="padding: 2rem;">
            <h2 style="color: #2c3e50; margin-bottom: 1rem;">${property.title}</h2>
            <p style="color: #7f8c8d; margin-bottom: 1rem;">
                <i class="fas fa-map-marker-alt"></i> ${property.location}
            </p>
            <div style="display: flex; gap: 2rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                <span style="display: flex; align-items: center; gap: 0.5rem; color: #7f8c8d;">
                    <i class="fas fa-bed"></i> ${property.bedrooms} Bedrooms
                </span>
                <span style="display: flex; align-items: center; gap: 0.5rem; color: #7f8c8d;">
                    <i class="fas fa-bath"></i> ${property.bathrooms} Bathrooms
                </span>
                <span style="display: flex; align-items: center; gap: 0.5rem; color: #7f8c8d;">
                    <i class="fas fa-ruler-combined"></i> ${property.sqft} sqft
                </span>
            </div>
            <div style="margin-bottom: 1.5rem;">
                <h3 style="color: #3498db; font-size: 2rem; margin-bottom: 1rem;">${property.price}</h3>
                <p style="color: #7f8c8d; line-height: 1.6;">${property.description}</p>
            </div>
            <div style="margin-bottom: 2rem;">
                <h4 style="color: #2c3e50; margin-bottom: 1rem;">Features:</h4>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    ${property.features.map(feature => 
                        `<span style="background: #3498db; color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem;">${feature}</span>`
                    ).join('')}
                </div>
            </div>
            <div style="display: flex; gap: 1rem;">
                <button onclick="contactAgent('${property.title}')" style="flex: 1; padding: 12px; background: #3498db; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 500;">
                    Contact Agent
                </button>
                <button onclick="scheduleViewing('${property.title}')" style="flex: 1; padding: 12px; background: #27ae60; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 500;">
                    Schedule Viewing
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close Modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Contact Agent Function
function contactAgent(propertyTitle) {
    alert(`Thank you for your interest in ${propertyTitle}! Our agent will contact you soon.`);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Schedule Viewing Function
function scheduleViewing(propertyTitle) {
    alert(`Viewing scheduled for ${propertyTitle}! We'll send you a confirmation email with details.`);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Contact Form Handling
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Simulate form submission
    alert(`Thank you for your message, ${name}! We'll get back to you at ${email} soon.`);
    contactForm.reset();
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.property-card, .feature, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    renderProperties();
    
    // Add loading animation
    const loadingElements = document.querySelectorAll('.property-card');
    loadingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
});

// Counter animation for hero stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    const speed = 200;

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.innerText.replace(/\D/g, '');
            const count = +counter.innerText.replace(/\D/g, '');
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc) + '+';
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target + '+';
            }
        };
        updateCount();
    });
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
});

// Property Details Functions
function showPropertyDetails() {
    document.getElementById('properties').style.display = 'none';
    document.getElementById('property-details').style.display = 'block';
    document.getElementById('property-details').style.padding = '120px 0 80px';
    document.getElementById('property-details').style.background = '#f8f9fa';
    
    // Smooth scroll to property details
    document.getElementById('property-details').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function showProperties() {
    document.getElementById('property-details').style.display = 'none';
    document.getElementById('properties').style.display = 'block';
    
    // Smooth scroll to properties section
    document.getElementById('properties').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Image Gallery Function
function changeImage(src) {
    document.getElementById('main-image').src = src;
}

// Contact Functions for Property Details
function contactAgent() {
    alert('Thank you for your interest! Our agent Sarah Johnson will contact you soon.');
}

function scheduleViewing() {
    alert('Viewing scheduled! We\'ll send you a confirmation email with details.');
} 