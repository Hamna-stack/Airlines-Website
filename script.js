// Global Data
const airports = {
    'new-york': { code: 'JFK', name: 'New York', country: 'USA', city: 'New York' },
    'london': { code: 'LHR', name: 'London', country: 'UK', city: 'London' },
    'paris': { code: 'CDG', name: 'Paris', country: 'France', city: 'Paris' },
    'tokyo': { code: 'NRT', name: 'Tokyo', country: 'Japan', city: 'Tokyo' },
    'dubai': { code: 'DXB', name: 'Dubai', country: 'UAE', city: 'Dubai' },
    'sydney': { code: 'SYD', name: 'Sydney', country: 'Australia', city: 'Sydney' },
    'los-angeles': { code: 'LAX', name: 'Los Angeles', country: 'USA', city: 'Los Angeles' },
    'singapore': { code: 'SIN', name: 'Singapore', country: 'Singapore', city: 'Singapore' },
    'hong-kong': { code: 'HKG', name: 'Hong Kong', country: 'China', city: 'Hong Kong' },
    'frankfurt': { code: 'FRA', name: 'Frankfurt', country: 'Germany', city: 'Frankfurt' }
};

const flightRoutes = [
    { from: 'new-york', to: 'london', distance: 5567, basePrice: 400 },
    { from: 'new-york', to: 'paris', distance: 5834, basePrice: 450 },
    { from: 'new-york', to: 'tokyo', distance: 10850, basePrice: 800 },
    { from: 'new-york', to: 'dubai', distance: 11073, basePrice: 700 },
    { from: 'new-york', to: 'sydney', distance: 15989, basePrice: 1200 },
    { from: 'new-york', to: 'los-angeles', distance: 3944, basePrice: 300 },
    { from: 'london', to: 'paris', distance: 344, basePrice: 100 },
    { from: 'london', to: 'tokyo', distance: 9561, basePrice: 750 },
    { from: 'london', to: 'dubai', distance: 5500, basePrice: 500 },
    { from: 'london', to: 'sydney', distance: 16987, basePrice: 1300 },
    { from: 'paris', to: 'tokyo', distance: 9718, basePrice: 770 },
    { from: 'paris', to: 'dubai', distance: 5167, basePrice: 480 },
    { from: 'tokyo', to: 'sydney', distance: 7822, basePrice: 600 },
    { from: 'tokyo', to: 'hong-kong', distance: 2894, basePrice: 250 },
    { from: 'dubai', to: 'singapore', distance: 5849, basePrice: 450 },
    { from: 'sydney', to: 'los-angeles', distance: 12047, basePrice: 900 },
    { from: 'los-angeles', to: 'tokyo', distance: 8807, basePrice: 700 },
    { from: 'singapore', to: 'hong-kong', distance: 2589, basePrice: 200 },
    { from: 'frankfurt', to: 'new-york', distance: 6205, basePrice: 500 },
    { from: 'frankfurt', to: 'dubai', distance: 4846, basePrice: 450 }
];

// Initialize return routes
flightRoutes.forEach(route => {
    flightRoutes.push({
        from: route.to,
        to: route.from,
        distance: route.distance,
        basePrice: route.basePrice
    });
});

const airlines = [
    { code: 'SJ', name: 'SZABIST Airlines', logo: '✈️' },
    { code: 'AA', name: 'American Airlines', logo: '🛩️' },
    { code: 'BA', name: 'British Airways', logo: '🇬🇧' },
    { code: 'AF', name: 'Air France', logo: '🇫🇷' },
    { code: 'JL', name: 'Japan Airlines', logo: '🇯🇵' },
    { code: 'EK', name: 'Emirates', logo: '🕌' },
    { code: 'QF', name: 'Qantas', logo: '🦘' }
];

// Global State
let currentUser = null;
let currentBooking = {
    searchCriteria: null,
    selectedFlight: null,
    passengers: 1,
    class: "economy",
    passengerDetails: {},
    selectedSeats: [],
    paymentDetails: {}
};

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

function calculateFlightTime(distance) {
    const hours = Math.floor(distance / 900);
    const minutes = Math.floor((distance % 900) / 15);
    return { hours, minutes };
}

function generateFlightNumber(airlineCode) {
    return `${airlineCode}${Math.floor(100 + Math.random() * 900)}`;
}

function generateDepartureTime() {
    const hours = Math.floor(Math.random() * 24);
    const minutes = Math.floor(Math.random() * 4) * 15;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

function calculateArrivalTime(departureTime, duration) {
    const [depHours, depMinutes] = departureTime.split(':').map(Number);
    const totalMinutes = depHours * 60 + depMinutes + duration.hours * 60 + duration.minutes;
    const arrHours = Math.floor(totalMinutes / 60) % 24;
    const arrMinutes = totalMinutes % 60;
    return `${arrHours.toString().padStart(2, '0')}:${arrMinutes.toString().padStart(2, '0')}`;
}

function generateFlightsForRoute(fromCity, toCity, date, count = 3) {
    const route = flightRoutes.find(r => r.from === fromCity && r.to === toCity);
    if (!route) return [];
    
    const flights = [];
    const duration = calculateFlightTime(route.distance);
    
    for (let i = 0; i < count; i++) {
        const airline = airlines[Math.floor(Math.random() * airlines.length)];
        const departureTime = generateDepartureTime();
        const arrivalTime = calculateArrivalTime(departureTime, duration);
        const flightNumber = generateFlightNumber(airline.code);
        
        const priceVariation = 0.8 + Math.random() * 0.4;
        const basePrice = Math.round(route.basePrice * priceVariation);
        
        const stops = Math.random() > 0.7 ? '1 stop' : 'Non-stop';
        
        flights.push({
            id: `flight-${fromCity}-${toCity}-${i}-${Date.now()}`,
            airline: airline.name,
            airlineLogo: airline.logo,
            flightNumber: flightNumber,
            from: fromCity,
            to: toCity,
            departureTime: departureTime,
            arrivalTime: arrivalTime,
            duration: duration,
            durationText: `${duration.hours}h ${duration.minutes}m`,
            date: date,
            basePrice: basePrice,
            stops: stops,
            seatsAvailable: Math.floor(Math.random() * 50) + 10
        });
    }
    
    return flights.sort((a, b) => {
        const timeA = parseInt(a.departureTime.replace(':', ''));
        const timeB = parseInt(b.departureTime.replace(':', ''));
        return timeA - timeB;
    });
}

// Modal Functions - FIXED
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        // Force reflow to trigger animation
        modal.offsetHeight;
        modal.classList.add('active');
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        // Wait for animation to complete before hiding
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Close modal function
function closeModal(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    const modal = event.target.closest('.modal');
    if (modal) {
        hideModal(modal.id);
    }
}

// Authentication Functions
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('modal-email').value;
    const password = document.getElementById('modal-password').value;
    
    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }
    
    // Demo login - in production, this would connect to a backend
    if (email && password) {
        currentUser = {
            name: email.split('@')[0],
            email: email
        };
        updateAuthUI();
        hideModal('loginModal');
        alert('Login successful!');
        
        // Clear form
        event.target.reset();
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill all fields');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    currentUser = {
        name: name,
        email: email
    };
    
    updateAuthUI();
    hideModal('signupModal');
    alert(`Account created for ${name}!`);
    
    // Clear form
    event.target.reset();
}

function handleLogout() {
    currentUser = null;
    updateAuthUI();
    alert('Logged out successfully!');
}

function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return;
    
    if (currentUser) {
        authButtons.innerHTML = `
            <div class="user-info" style="display: flex; align-items: center; gap: 15px;">
                <span style="color: var(--primary); font-weight: 600;">Welcome, ${currentUser.name}</span>
                <button class="btn btn-secondary" id="logoutBtn">Logout</button>
            </div>
        `;
        document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    } else {
        authButtons.innerHTML = `
            <button class="btn btn-primary" id="loginBtn">Login</button>
            <button class="btn btn-secondary" id="signupBtn">Sign Up</button>
        `;
        setupAuthButtons();
    }
}

// Navigation Functions
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (event) => {
            if (!nav.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                nav.classList.remove('active');
            }
        });
    }
}

// Search Functions
function performSearch(event) {
    if (event) event.preventDefault();
    
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const departure = document.getElementById('departure').value;
    const returnDate = document.getElementById('return').value;
    const passengers = parseInt(document.getElementById('passengers').value);
    const flightClass = document.getElementById('class').value;
    
    if (!from || !to || !departure) {
        alert('Please fill in all required fields.');
        return;
    }
    
    const routeExists = flightRoutes.some(r => r.from === from && r.to === to);
    if (!routeExists) {
        const fromCity = airports[from]?.name || from;
        const toCity = airports[to]?.name || to;
        alert(`No flights available from ${fromCity} to ${toCity}`);
        return;
    }
    
    currentBooking.searchCriteria = { 
        from, 
        to, 
        departure, 
        returnDate, 
        passengers, 
        class: flightClass 
    };
    
    // Show search results section
    const resultsSection = document.getElementById('search-results-section');
    if (resultsSection) {
        resultsSection.style.display = 'block';
        displayFlightResults();
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function displayFlightResults() {
    const resultsContainer = document.getElementById('search-results');
    if (!resultsContainer || !currentBooking.searchCriteria) return;
    
    const { from, to, departure, passengers } = currentBooking.searchCriteria;
    const flights = generateFlightsForRoute(from, to, departure, 5);
    
    const fromCity = airports[from]?.name || from;
    const toCity = airports[to]?.name || to;
    const fromCode = airports[from]?.code || from.toUpperCase();
    const toCode = airports[to]?.code || to.toUpperCase();
    
    resultsContainer.innerHTML = `
        <div class="search-summary">
            <div class="summary-header">
                <h3 style="color: white; margin-bottom: 10px;">
                    ${fromCity} (${fromCode}) → ${toCity} (${toCode})
                </h3>
                <p style="color: rgba(255,255,255,0.9); margin-bottom: 15px;">
                    ${formatDate(departure)} • ${passengers} Passenger${passengers > 1 ? 's' : ''}
                </p>
            </div>
        </div>
        
        <div class="sort-options" style="margin-bottom: 30px;">
            <label style="color: white; margin-right: 10px;">Sort by:</label>
            <select id="sort-flights" class="form-control" style="max-width: 200px; display: inline-block;">
                <option value="price">Price (Low to High)</option>
                <option value="departure">Departure Time</option>
                <option value="duration">Duration</option>
            </select>
        </div>
        
        <div class="flights-list">
            ${flights.length > 0 ? flights.map(flight => createFlightCard(flight)).join('') : ''}
        </div>
        
        ${flights.length === 0 ? `
            <div class="no-flights" style="background: white; padding: 40px; border-radius: 10px; text-align: center;">
                <h3 style="color: var(--primary); margin-bottom: 15px;">No flights found</h3>
                <p style="color: var(--gray); margin-bottom: 20px;">Try adjusting your search criteria.</p>
                <button class="btn btn-primary" onclick="document.getElementById('search').scrollIntoView()">Modify Search</button>
            </div>
        ` : ''}
    `;
    
    // Add event listeners for booking buttons
    flights.forEach(flight => {
        const bookBtn = document.getElementById(`book-flight-${flight.id}`);
        if (bookBtn) {
            bookBtn.addEventListener('click', () => selectFlight(flight));
        }
    });
    
    // Add event listener for sort
    const sortSelect = document.getElementById('sort-flights');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortFlights(flights, this.value);
        });
    }
}

function createFlightCard(flight) {
    const { passengers } = currentBooking.searchCriteria;
    const fromAirport = airports[flight.from];
    const toAirport = airports[flight.to];
    const totalPrice = flight.basePrice * passengers;
    
    return `
        <div class="flight-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                <div>
                    <h4 style="margin-bottom: 5px;">${flight.airline}</h4>
                    <p style="color: var(--gray); font-size: 0.9rem;">${flight.flightNumber}</p>
                </div>
                <div style="text-align: right;">
                    <h3 style="color: var(--accent); margin-bottom: 5px;">$${totalPrice}</h3>
                    <p style="color: var(--gray); font-size: 0.9rem;">Total for ${passengers} passenger${passengers > 1 ? 's' : ''}</p>
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: 2fr 1fr 2fr; gap: 20px; margin-bottom: 20px;">
                <div>
                    <h4 style="margin-bottom: 5px;">${flight.departureTime}</h4>
                    <p style="color: var(--gray);">${fromAirport.city} (${fromAirport.code})</p>
                </div>
                
                <div style="text-align: center;">
                    <p style="color: var(--gray); margin-bottom: 5px;">${flight.durationText}</p>
                    <div style="display: flex; align-items: center;">
                        <div style="flex: 1; height: 2px; background: var(--secondary);"></div>
                        <div style="margin: 0 10px; font-size: 1.2rem;">→</div>
                        <div style="flex: 1; height: 2px; background: var(--secondary);"></div>
                    </div>
                    <p style="color: var(--gray); font-size: 0.9rem; margin-top: 5px;">${flight.stops}</p>
                </div>
                
                <div style="text-align: right;">
                    <h4 style="margin-bottom: 5px;">${flight.arrivalTime}</h4>
                    <p style="color: var(--gray);">${toAirport.city} (${toAirport.code})</p>
                </div>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 20px; border-top: 1px solid #eee;">
                <div style="display: flex; gap: 20px;">
                    <span style="display: flex; align-items: center; gap: 5px;">
                        <i class="fas fa-chair"></i>
                        <span style="font-size: 0.9rem;">${flight.seatsAvailable} seats left</span>
                    </span>
                    <span style="display: flex; align-items: center; gap: 5px;">
                        <i class="fas fa-utensils"></i>
                        <span style="font-size: 0.9rem;">Meal included</span>
                    </span>
                </div>
                <button class="btn btn-primary" id="book-flight-${flight.id}">
                    Select Flight
                </button>
            </div>
        </div>
    `;
}

function selectFlight(flight) {
    currentBooking.selectedFlight = flight;
    alert(`Selected ${flight.airline} flight ${flight.flightNumber}`);
    
    // In a real app, this would navigate to booking page
    // For now, we'll just show a message
    const bookingUrl = `booking.html?flight=${flight.id}`;
    alert(`Proceeding to booking...\n\nIn a complete implementation, you would be redirected to:\n${bookingUrl}`);
}

function sortFlights(flights, sortBy) {
    let sortedFlights = [...flights];
    
    switch(sortBy) {
        case 'price':
            sortedFlights.sort((a, b) => a.basePrice - b.basePrice);
            break;
        case 'departure':
            sortedFlights.sort((a, b) => {
                const timeA = parseInt(a.departureTime.replace(':', ''));
                const timeB = parseInt(b.departureTime.replace(':', ''));
                return timeA - timeB;
            });
            break;
        case 'duration':
            sortedFlights.sort((a, b) => {
                const durationA = a.duration.hours * 60 + a.duration.minutes;
                const durationB = b.duration.hours * 60 + b.duration.minutes;
                return durationA - durationB;
            });
            break;
    }
    
    // Update display
    const resultsContainer = document.getElementById('search-results');
    const flightsList = resultsContainer.querySelector('.flights-list');
    if (flightsList) {
        flightsList.innerHTML = sortedFlights.map(flight => createFlightCard(flight)).join('');
    }
}

// Setup Functions
function setupAuthButtons() {
    document.getElementById('loginBtn')?.addEventListener('click', () => showModal('loginModal'));
    document.getElementById('signupBtn')?.addEventListener('click', () => showModal('signupModal'));
}

function setupModalListeners() {
    // Close modals when clicking X
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            const modal = this.closest('.modal');
            if (modal) {
                hideModal(modal.id);
            }
        });
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideModal(this.id);
            }
        });
    });
    
    // Setup auth form submissions
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

function setupSearchForm() {
    const searchForm = document.getElementById('main-search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', performSearch);
        
        // Set minimum dates
        const today = new Date().toISOString().split('T')[0];
        const departureInput = document.getElementById('departure');
        const returnInput = document.getElementById('return');
        
        if (departureInput) {
            departureInput.min = today;
            departureInput.value = today;
        }
        
        if (returnInput) {
            returnInput.min = today;
        }
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupMobileMenu();
    setupAuthButtons();
    setupModalListeners();
    setupSearchForm();
    updateAuthUI();
    
    // Set current page active in navigation
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.href.includes(currentPath)) {
            link.classList.add('active');
        }
    });
    
    // Setup offer buttons
    document.querySelectorAll('.apply-offer').forEach(button => {
        button.addEventListener('click', function() {
            const promoCode = this.getAttribute('data-code');
            alert(`Promo code ${promoCode} has been applied! This would apply the discount in a complete implementation.`);
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(modal => {
                hideModal(modal.id);
            });
        }
    });
});