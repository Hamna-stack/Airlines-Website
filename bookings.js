// Bookings Page JavaScript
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
        if (link.getAttribute('href') === 'bookings.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Bookings Data
    const bookings = {
        upcoming: [
            {
                id: 'SZA78923',
                from: 'Karachi (KHI)',
                to: 'Dubai (DXB)',
                date: 'Dec 15, 2024',
                time: '14:30 - 17:45',
                passengers: 2,
                amount: '$1,298',
                status: 'confirmed',
                airline: 'SZABIST Airlines',
                flightNo: 'SZA-789',
                class: 'Business'
            },
            {
                id: 'SZA45612',
                from: 'Lahore (LHE)',
                to: 'Istanbul (IST)',
                date: 'Jan 22, 2025',
                time: '08:15 - 12:30',
                passengers: 1,
                amount: '$899',
                status: 'confirmed',
                airline: 'SZABIST Airlines',
                flightNo: 'SZA-456',
                class: 'Economy'
            },
            {
                id: 'SZA12345',
                from: 'Islamabad (ISB)',
                to: 'London (LHR)',
                date: 'Feb 10, 2025',
                time: '22:00 - 06:30',
                passengers: 3,
                amount: '$3,450',
                status: 'pending',
                airline: 'SZABIST Airlines',
                flightNo: 'SZA-123',
                class: 'Premium Economy'
            }
        ],
        past: [
            {
                id: 'SZA98765',
                from: 'Karachi (KHI)',
                to: 'Makkah (JED)',
                date: 'Nov 5, 2024',
                time: '10:00 - 12:30',
                passengers: 4,
                amount: '$2,150',
                status: 'completed',
                airline: 'SZABIST Airlines',
                flightNo: 'SZA-987',
                class: 'Economy'
            }
        ],
        cancelled: []
    };
    
    // Render bookings
    function renderBookings(tab = 'upcoming', searchTerm = '', sortBy = 'date-desc') {
        const bookingsList = document.getElementById('bookings-list');
        const emptyState = document.getElementById('empty-state');
        
        if (!bookingsList || !emptyState) return;
        
        let filteredBookings = bookings[tab] || [];
        
        // Apply search filter
        if (searchTerm) {
            filteredBookings = filteredBookings.filter(booking => 
                booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.airline.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // Apply sorting
        filteredBookings.sort((a, b) => {
            switch(sortBy) {
                case 'date-asc':
                    return new Date(a.date) - new Date(b.date);
                case 'price-desc':
                    return parseFloat(b.amount.replace('$', '').replace(',', '')) - 
                           parseFloat(a.amount.replace('$', '').replace(',', ''));
                case 'price-asc':
                    return parseFloat(a.amount.replace('$', '').replace(',', '')) - 
                           parseFloat(b.amount.replace('$', '').replace(',', ''));
                default: // date-desc
                    return new Date(b.date) - new Date(a.date);
            }
        });
        
        // Show/hide empty state
        if (filteredBookings.length === 0) {
            bookingsList.style.display = 'none';
            emptyState.style.display = 'block';
        } else {
            bookingsList.style.display = 'flex';
            emptyState.style.display = 'none';
            
            // Render bookings
            bookingsList.innerHTML = filteredBookings.map(booking => `
                <div class="booking-card">
                    <div class="booking-header">
                        <div class="booking-info">
                            <h3>${booking.from} to ${booking.to}</h3>
                            <div class="booking-reference">Booking #${booking.id}</div>
                        </div>
                        <div class="booking-status status-${booking.status}">
                            ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </div>
                    </div>
                    
                    <div class="booking-details">
                        <div class="detail-item">
                            <span class="detail-label">Date & Time</span>
                            <span class="detail-value">${booking.date} • ${booking.time}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Passengers</span>
                            <span class="detail-value">${booking.passengers} ${booking.passengers === 1 ? 'Passenger' : 'Passengers'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Airline & Flight</span>
                            <span class="detail-value">${booking.airline} • ${booking.flightNo}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Class</span>
                            <span class="detail-value">${booking.class}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Amount Paid</span>
                            <span class="detail-value" style="color: var(--accent);">${booking.amount}</span>
                        </div>
                    </div>
                    
                    <div class="booking-actions">
                        ${booking.status === 'confirmed' ? `
                            <button class="btn btn-primary" onclick="viewBookingDetails('${booking.id}')">
                                <i class="fas fa-eye"></i> View Details
                            </button>
                            <button class="btn btn-secondary" onclick="manageBooking('${booking.id}')">
                                <i class="fas fa-edit"></i> Modify
                            </button>
                            <button class="btn btn-outline" onclick="cancelBooking('${booking.id}')" style="color: var(--danger);">
                                <i class="fas fa-times"></i> Cancel
                            </button>
                        ` : ''}
                        
                        ${booking.status === 'pending' ? `
                            <button class="btn btn-primary" onclick="completePayment('${booking.id}')">
                                <i class="fas fa-credit-card"></i> Complete Payment
                            </button>
                            <button class="btn btn-outline" onclick="cancelBooking('${booking.id}')" style="color: var(--danger);">
                                <i class="fas fa-times"></i> Cancel
                            </button>
                        ` : ''}
                        
                        ${booking.status === 'completed' ? `
                            <button class="btn btn-primary" onclick="viewBookingDetails('${booking.id}')">
                                <i class="fas fa-eye"></i> View Details
                            </button>
                            <button class="btn btn-secondary" onclick="downloadTicket('${booking.id}')">
                                <i class="fas fa-download"></i> Download Ticket
                            </button>
                        ` : ''}
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Render bookings for selected tab
            const tab = this.getAttribute('data-tab');
            renderBookings(tab);
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('search-bookings');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
            renderBookings(activeTab, this.value);
        });
    }
    
    // Sort functionality
    const sortSelect = document.getElementById('sort-bookings');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
            const searchTerm = searchInput ? searchInput.value : '';
            renderBookings(activeTab, searchTerm, this.value);
        });
    }
    
    // Manage booking modal
    const manageBookingForm = document.getElementById('manageBookingForm');
    if (manageBookingForm) {
        manageBookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const reference = document.getElementById('booking-reference').value;
            const lastName = document.getElementById('last-name').value;
            
            if (reference && lastName) {
                alert(`Searching for booking ${reference}...\n\nIn a complete implementation, this would fetch booking details from the server.`);
                // Hide modal
                document.getElementById('manageBookingModal').classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Initial render
    renderBookings();
});

// Global functions for booking actions
function viewBookingDetails(bookingId) {
    alert(`Viewing details for booking ${bookingId}\n\nIn a complete implementation, this would show detailed booking information.`);
}

function manageBooking(bookingId) {
    alert(`Managing booking ${bookingId}\n\nYou can change flight dates, seats, or passenger details.`);
}

function cancelBooking(bookingId) {
    if (confirm(`Are you sure you want to cancel booking ${bookingId}?\n\nCancellation fees may apply.`)) {
        alert(`Booking ${bookingId} has been cancelled.\n\nA cancellation confirmation has been sent to your email.`);
        // In real app, this would update the booking status
    }
}

function completePayment(bookingId) {
    alert(`Completing payment for booking ${bookingId}\n\nRedirecting to payment gateway...`);
}

function downloadTicket(bookingId) {
    alert(`Downloading e-ticket for booking ${bookingId}\n\nYour ticket has been downloaded.`);
}

function showManageBooking() {
    const modal = document.getElementById('manageBookingModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function showETickets() {
    const modal = document.getElementById('eTicketsModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}