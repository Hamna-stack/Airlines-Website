// Destinations Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
        
        document.addEventListener('click', (event) => {
            if (!nav.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                nav.classList.remove('active');
            }
        });
    }
    
    // Set active navigation link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === 'destinations.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Destinations Data
    const destinations = [
        {
            id: 1,
            name: "Dubai, UAE",
            country: "United Arab Emirates",
            description: "A city of superlatives with the world's tallest building, largest shopping mall, and artificial islands. Experience luxury shopping, ultramodern architecture, and a lively nightlife scene.",
            fullDescription: "Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline. At its foot lies Dubai Fountain, with jets and lights choreographed to music. On artificial islands just offshore is Atlantis, The Palm, a resort with water and marine-animal parks.",
            price: "$699",
            originalPrice: "$999",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            region: "middle-east",
            bestTime: "November to March",
            flightTime: "3 hours",
            rating: 4.8,
            reviews: 1245,
            highlights: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Desert Safari", "Dubai Fountain"]
        },
        {
            id: 2,
            name: "London, UK",
            country: "United Kingdom",
            description: "A historic yet modern city with royal palaces, world-class museums, and diverse cultural attractions. From Buckingham Palace to the West End theaters.",
            fullDescription: "London, the capital of England and the United Kingdom, is a 21st-century city with history stretching back to Roman times. At its centre stand the imposing Houses of Parliament, the iconic 'Big Ben' clock tower and Westminster Abbey, site of British monarch coronations. Across the Thames River, the London Eye observation wheel provides panoramic views of the South Bank cultural complex, and the entire city.",
            price: "$449",
            originalPrice: "$599",
            image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            region: "europe",
            bestTime: "March to May, September to November",
            flightTime: "7 hours",
            rating: 4.7,
            reviews: 1890,
            highlights: ["Big Ben", "London Eye", "Buckingham Palace", "Tower of London", "British Museum"]
        },
        {
            id: 3,
            name: "Istanbul, Turkey",
            country: "Turkey",
            description: "Where East meets West, a city spanning two continents with rich history, magnificent architecture, and vibrant bazaars.",
            fullDescription: "Istanbul is a major city in Turkey that straddles Europe and Asia across the Bosphorus Strait. Its Old City reflects cultural influences of the many empires that once ruled here. In the Sultanahmet district, the open-air, Roman-era Hippodrome was for centuries the site of chariot races, and Egyptian obelisks also remain. The iconic Byzantine Hagia Sophia features a soaring 6th-century dome and rare Christian mosaics.",
            price: "$599",
            originalPrice: "$749",
            image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            region: "europe",
            bestTime: "April to May, September to November",
            flightTime: "5 hours",
            rating: 4.6,
            reviews: 987,
            highlights: ["Hagia Sophia", "Blue Mosque", "Grand Bazaar", "Bosphorus Cruise", "Topkapi Palace"]
        },
        {
            id: 4,
            name: "Makkah, Saudi Arabia",
            country: "Saudi Arabia",
            description: "The holiest city in Islam, home to the Kaaba and the destination of the Hajj pilgrimage.",
            fullDescription: "Mecca, in a desert valley in western Saudi Arabia, is Islam's holiest city, as it's the birthplace of the Prophet Muhammad and the faith itself. Only Muslims are allowed in the city, with millions arriving for the annual Hajj (pilgrimage). Dating from the 7th century, the central Masjid al-Haram (Sacred Mosque) surrounds the Kaaba, the cloth-covered cubic structure that's Islam's most sacred shrine.",
            price: "$399",
            originalPrice: "$549",
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            region: "middle-east",
            bestTime: "Year-round (Hajj season varies)",
            flightTime: "2.5 hours",
            rating: 4.9,
            reviews: 2100,
            highlights: ["Masjid al-Haram", "Kaaba", "Abraj Al Bait Towers", "Mount Arafat", "Zamzam Well"]
        },
        {
            id: 5,
            name: "New York, USA",
            country: "United States",
            description: "The city that never sleeps, featuring iconic landmarks, Broadway shows, and diverse neighborhoods.",
            fullDescription: "New York City comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean. At its core is Manhattan, a densely populated borough that's among the world's major commercial, financial and cultural centers. Its iconic sites include skyscrapers such as the Empire State Building and sprawling Central Park. Broadway theater is staged in neon-lit Times Square.",
            price: "$899",
            originalPrice: "$1199",
            image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            region: "america",
            bestTime: "April to June, September to early November",
            flightTime: "14 hours",
            rating: 4.5,
            reviews: 1567,
            highlights: ["Statue of Liberty", "Times Square", "Central Park", "Empire State Building", "Broadway"]
        },
        {
            id: 6,
            name: "Kuala Lumpur, Malaysia",
            country: "Malaysia",
            description: "A vibrant metropolis known for its modern skyscrapers, colonial architecture, and delicious street food.",
            fullDescription: "Kuala Lumpur is the capital of Malaysia. Its modern skyline is dominated by the 451m-tall Petronas Twin Towers, a pair of glass-and-steel-clad skyscrapers with Islamic motifs. The towers also offer a public skybridge and observation deck. The city is also home to British colonial-era landmarks such as the Kuala Lumpur Railway Station and the Sultan Abdul Samad Building.",
            price: "$349",
            originalPrice: "$499",
            image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            region: "asia",
            bestTime: "May to July, December to February",
            flightTime: "6 hours",
            rating: 4.4,
            reviews: 876,
            highlights: ["Petronas Towers", "Batu Caves", "KL Tower", "Merdeka Square", "Chinatown"]
        }
    ];
    
    // Featured Cities Data
    const featuredCities = [
        { name: "Karachi", flights: "45 weekly", image: "https://plus.unsplash.com/premium_photo-1697730376263-90da9f2a1238?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Lahore", flights: "38 weekly", image: "https://images.unsplash.com/photo-1617128072203-310a93722ad8?q=80&w=1237&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Islamabad", flights: "42 weekly", image: "https://plus.unsplash.com/premium_photo-1697729758639-d692c36557b2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Peshawar", flights: "25 weekly", image: "https://images.unsplash.com/photo-1679861445408-7fe086b45fe9?q=80&w=733&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ];
    
    // Render destinations
    function renderDestinations(view = 'grid', filters = {}) {
        const gridView = document.getElementById('destinations-grid-view');
        const listView = document.getElementById('destinations-list-view');
        
        let filteredDestinations = [...destinations];
        
        // Apply filters
        if (filters.region) {
            filteredDestinations = filteredDestinations.filter(d => d.region === filters.region);
        }
        
        if (filters.price) {
            switch(filters.price) {
                case 'low':
                    filteredDestinations = filteredDestinations.filter(d => parseInt(d.price.replace('$', '')) < 500);
                    break;
                case 'medium':
                    filteredDestinations = filteredDestinations.filter(d => {
                        const price = parseInt(d.price.replace('$', ''));
                        return price >= 500 && price <= 1000;
                    });
                    break;
                case 'high':
                    filteredDestinations = filteredDestinations.filter(d => parseInt(d.price.replace('$', '')) > 1000);
                    break;
            }
        }
        
        // Apply season filter (simplified logic)
        if (filters.season) {
            filteredDestinations = filteredDestinations.filter(d => {
                if (filters.season === 'spring') {
                    return d.bestTime.toLowerCase().includes('march') || 
                           d.bestTime.toLowerCase().includes('april') || 
                           d.bestTime.toLowerCase().includes('may');
                }
                // Add more season logic as needed
                return true;
            });
        }
        
        // Render grid view
        if (gridView) {
            if (filteredDestinations.length === 0) {
                gridView.innerHTML = `
                    <div class="no-results">
                        <h3>No destinations found</h3>
                        <p>Try adjusting your filters or search term.</p>
                        <button class="btn btn-outline" onclick="resetFilters()">Reset All Filters</button>
                    </div>
                `;
            } else {
                gridView.innerHTML = filteredDestinations.map(destination => createDestinationCard(destination)).join('');
            }
        }
        
        // Render list view
        if (listView) {
            if (filteredDestinations.length === 0) {
                listView.innerHTML = `
                    <div class="no-results">
                        <h3>No destinations found</h3>
                        <p>Try adjusting your filters or search term.</p>
                        <button class="btn btn-outline" onclick="resetFilters()">Reset All Filters</button>
                    </div>
                `;
            } else {
                listView.innerHTML = filteredDestinations.map(destination => createDestinationList(destination)).join('');
            }
        }
        
        // Show/hide views
        if (view === 'grid') {
            if (gridView) gridView.classList.add('active');
            if (listView) listView.classList.remove('active');
        } else {
            if (gridView) gridView.classList.remove('active');
            if (listView) listView.classList.add('active');
        }
    }
    
    // Generate star ratings
    function generateStars(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }
    
    // Render featured cities
    function renderFeaturedCities() {
        const citiesSlider = document.querySelector('.cities-slider');
        if (citiesSlider) {
            citiesSlider.innerHTML = featuredCities.map(city => `
                <div class="city-card">
                    <div class="city-image">
                        <img src="${city.image}" alt="${city.name}" loading="lazy">
                    </div>
                    <div class="city-content">
                        <h4>${city.name}</h4>
                        <div class="city-flights">${city.flights} flights</div>
                        <button class="btn btn-outline" onclick="searchFlightsTo('${city.name}')">
                            View Flights
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // View toggle
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            viewButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Render destinations in selected view
            const view = this.getAttribute('data-view');
            renderDestinations(view);
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('destination-search');
    const searchButton = document.getElementById('search-btn');
    
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const activeView = document.querySelector('.view-btn.active').getAttribute('data-view');
            
            if (searchTerm) {
                const filtered = destinations.filter(d => 
                    d.name.toLowerCase().includes(searchTerm) ||
                    d.country.toLowerCase().includes(searchTerm) ||
                    d.description.toLowerCase().includes(searchTerm) ||
                    d.region.toLowerCase().includes(searchTerm)
                );
                
                // Update destinations display with filtered results
                renderDestinations(activeView);
                
                if (filtered.length === 0) {
                    const currentView = activeView === 'grid' ? 'destinations-grid-view' : 'destinations-list-view';
                    const container = document.getElementById(currentView);
                    if (container) {
                        container.innerHTML = `
                            <div class="no-results">
                                <h3>No destinations found for "${searchTerm}"</h3>
                                <p>Try a different search term.</p>
                            </div>
                        `;
                    }
                }
            } else {
                renderDestinations(activeView);
            }
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                if (searchButton) searchButton.click();
            }
        });
    }
    
    // Filter functionality
    const regionFilter = document.getElementById('region-filter');
    const priceFilter = document.getElementById('price-filter');
    const seasonFilter = document.getElementById('season-filter');
    
    function applyFilters() {
        const filters = {
            region: regionFilter ? regionFilter.value : '',
            price: priceFilter ? priceFilter.value : '',
            season: seasonFilter ? seasonFilter.value : ''
        };
        
        const activeView = document.querySelector('.view-btn.active').getAttribute('data-view');
        renderDestinations(activeView, filters);
    }
    
    if (regionFilter) regionFilter.addEventListener('change', applyFilters);
    if (priceFilter) priceFilter.addEventListener('change', applyFilters);
    if (seasonFilter) seasonFilter.addEventListener('change', applyFilters);
    
    // Modal functionality
    const destinationModal = document.getElementById('destinationModal');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    window.addEventListener('click', function(event) {
        if (destinationModal && event.target === destinationModal) {
            destinationModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Initialize
    renderDestinations('grid');
    renderFeaturedCities();
});

// Global functions
function viewDestinationDetails(destinationId) {
    // Find destinations array
    const destinations = [
        {
            id: 3,
            name: "Istanbul, Turkey",
            country: "Turkey",
            description: "Where East meets West, a city spanning two continents with rich history, magnificent architecture, and vibrant bazaars.",
            fullDescription: "Istanbul is a major city in Turkey that straddles Europe and Asia across the Bosphorus Strait. Its Old City reflects cultural influences of the many empires that once ruled here. In the Sultanahmet district, the open-air, Roman-era Hippodrome was for centuries the site of chariot races, and Egyptian obelisks also remain. The iconic Byzantine Hagia Sophia features a soaring 6th-century dome and rare Christian mosaics.",
            price: "$599",
            originalPrice: "$749",
            image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            region: "europe",
            bestTime: "April to May, September to November",
            flightTime: "5 hours",
            rating: 4.6,
            reviews: 987,
            highlights: ["Hagia Sophia", "Blue Mosque", "Grand Bazaar", "Bosphorus Cruise", "Topkapi Palace"]
        },
        // ... other destinations
    ];
    
    const destination = destinations.find(d => d.id === destinationId);
    if (!destination) {
        console.error('Destination not found:', destinationId);
        return;
    }
    
    const modal = document.getElementById('destinationModal');
    const content = document.getElementById('destination-modal-content');
    
    if (modal && content) {
        content.innerHTML = `
            <div class="destination-modal-header">
                <h2>${destination.name}, ${destination.country}</h2>
            </div>
            
            <div class="destination-modal-image">
                <img src="${destination.image}" alt="${destination.name}" loading="lazy">
            </div>
            
            <div class="destination-modal-details">
                <div class="destination-modal-info">
                    <p class="destination-modal-description">${destination.fullDescription}</p>
                    
                    <div class="destination-modal-highlights">
                        <h4>Top Attractions:</h4>
                        <ul>
                            ${destination.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                
                <div class="destination-modal-sidebar">
                    <div class="destination-modal-price">From ${destination.price}</div>
                    
                    <div class="destination-modal-meta">
                        <div class="meta-item">
                            <span class="meta-label">Best Time to Visit:</span>
                            <span class="meta-value">${destination.bestTime}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Flight Time:</span>
                            <span class="meta-value">${destination.flightTime}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Traveler Rating:</span>
                            <span class="meta-value">${destination.rating}/5 (${destination.reviews} reviews)</span>
                        </div>
                    </div>
                    
                    <div class="destination-modal-actions">
                        <button class="btn btn-primary" onclick="bookDestination('${destination.name}')">
                            Book Flight to ${destination.name.split(',')[0]}
                        </button>
                        <button class="btn btn-outline" onclick="saveDestination(${destination.id})">
                            <i class="far fa-heart"></i> Save for Later
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function bookDestination(destinationName) {
    alert(`Booking flight to ${destinationName}\n\nRedirecting to booking page...`);
    // In real app, this would redirect to booking page with destination pre-selected
    setTimeout(() => {
        window.location.href = '../index.html#search';
    }, 1000);
}

function saveDestination(destinationId) {
    alert('Destination saved to your wishlist!');
    // In real app, this would save to user's account
}

function searchFlightsTo(cityName) {
    alert(`Searching flights to ${cityName}...`);
    // In real app, this would search for flights to this city
    window.location.href = '../index.html#search';
}

function resetFilters() {
    const regionFilter = document.getElementById('region-filter');
    const priceFilter = document.getElementById('price-filter');
    const seasonFilter = document.getElementById('season-filter');
    const searchInput = document.getElementById('destination-search');
    
    if (regionFilter) regionFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    if (seasonFilter) seasonFilter.value = '';
    if (searchInput) searchInput.value = '';
    
    renderDestinations('grid', {});
}

// Helper function to create destination card (for filtered results)
function createDestinationCard(destination) {
    return `
        <div class="destination-card-grid">
            <div class="destination-image">
                <img src="${destination.image}" alt="${destination.name}" loading="lazy">
                <div class="destination-badge">${destination.region.toUpperCase().replace('-', ' ')}</div>
            </div>
            <div class="destination-content">
                <h3>${destination.name}</h3>
                <div class="destination-location">
                    <i class="fas fa-map-marker-alt"></i> ${destination.country}
                </div>
                <p class="destination-description">${destination.description}</p>
                <div class="destination-meta">
                    <div class="destination-price">From ${destination.price}</div>
                    <div class="destination-rating">
                        ${generateStars(destination.rating)}
                        <span>${destination.rating} (${destination.reviews})</span>
                    </div>
                </div>
                <div class="destination-actions">
                    <button class="btn btn-primary" onclick="viewDestinationDetails(${destination.id})">
                        View Details
                    </button>
                    <button class="btn btn-secondary" onclick="bookDestination('${destination.name}')">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Helper function to create destination list item
function createDestinationList(destination) {
    return `
        <div class="destination-card-list">
            <div class="destination-list-image">
                <img src="${destination.image}" alt="${destination.name}" loading="lazy">
            </div>
            <div class="destination-list-content">
                <h3>${destination.name}</h3>
                <p class="destination-list-description">${destination.description}</p>
                <div class="destination-list-meta">
                    <span><i class="fas fa-clock"></i> ${destination.flightTime} flight</span>
                    <span><i class="fas fa-calendar"></i> Best: ${destination.bestTime}</span>
                    <span><i class="fas fa-star"></i> ${destination.rating}/5</span>
                </div>
            </div>
            <div class="destination-list-side">
                <div class="destination-list-price">${destination.price}</div>
                <div class="destination-actions">
                    <button class="btn btn-primary" onclick="viewDestinationDetails(${destination.id})">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Helper function to generate stars (needs to be global)
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Helper function for rendering destinations
function renderDestinations(view = 'grid', filters = {}) {
    // This function will be called from the DOMContentLoaded event
    // Implementation is in the main script block
    console.log('Rendering destinations with view:', view, 'and filters:', filters);
}