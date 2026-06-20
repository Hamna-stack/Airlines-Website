// Seats Page JavaScript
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
        if (link.getAttribute('href') === 'seats.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Seat selection state
    let selectedSeats = [];
    let seatFee = 0;
    let extraLegroomFee = 0;
    const baseFare = 1200;
    const seatSelectionFee = 25;
    const extraLegroomPrice = 50;
    
    // Generate seats
    function generateSeats() {
        // Business Class (Rows 1-3)
        generateCabinSeats('business-class-seats', 1, 3, 4, 0.2);
        // Premium Economy (Rows 4-8)
        generateCabinSeats('premium-economy-seats', 4, 8, 6, 0.3);
        // Economy Class (Rows 9-30)
        generateCabinSeats('economy-class-seats', 9, 30, 6, 0.4);
    }
    
    function generateCabinSeats(containerId, startRow, endRow, seatsPerRow, bookedProbability) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        
        for (let row = startRow; row <= endRow; row++) {
            const rowLetter = String.fromCharCode(64 + row - startRow + 1); // A, B, C, etc.
            
            for (let seatNum = 1; seatNum <= seatsPerRow; seatNum++) {
                const seat = document.createElement('div');
                const seatId = `${row}${String.fromCharCode(64 + seatNum)}`;
                
                // Determine seat type
                const isBooked = Math.random() < bookedProbability;
                const isExtraLegroom = row === 1 || row === 9 || row === 10; // First rows have extra legroom
                
                seat.className = 'seat';
                seat.id = `seat-${seatId}`;
                seat.textContent = `${row}${String.fromCharCode(64 + seatNum)}`;
                seat.setAttribute('data-seat-id', seatId);
                seat.setAttribute('data-row', row);
                seat.setAttribute('data-seat', String.fromCharCode(64 + seatNum));
                seat.setAttribute('data-price', isExtraLegroom ? extraLegroomPrice : 0);
                
                if (isBooked) {
                    seat.classList.add('booked');
                } else if (isExtraLegroom) {
                    seat.classList.add('extra');
                } else {
                    seat.classList.add('available');
                }
                
                // Add aisle gap
                if (seatNum === Math.floor(seatsPerRow / 2)) {
                    const aisle = document.createElement('div');
                    aisle.className = 'aisle';
                    container.appendChild(aisle);
                }
                
                container.appendChild(seat);
            }
        }
        
        // Add event listeners to seats
        const seats = container.querySelectorAll('.seat.available, .seat.extra');
        seats.forEach(seat => {
            seat.addEventListener('click', handleSeatClick);
        });
    }
    
    // Handle seat click
    function handleSeatClick(event) {
        const seat = event.currentTarget;
        const seatId = seat.getAttribute('data-seat-id');
        const seatPrice = parseInt(seat.getAttribute('data-price') || 0);
        
        // Check if seat is already selected
        const seatIndex = selectedSeats.findIndex(s => s.id === seatId);
        
        if (seatIndex === -1) {
            // Add seat to selection
            if (selectedSeats.length < 2) { // Limit to 2 seats for demo
                selectedSeats.push({
                    id: seatId,
                    row: seat.getAttribute('data-row'),
                    seat: seat.getAttribute('data-seat'),
                    price: seatPrice,
                    type: seat.classList.contains('extra') ? 'Extra Legroom' : 'Standard'
                });
                
                seat.classList.remove('available', 'extra');
                seat.classList.add('selected');
                
                updateSelectionSummary();
            } else {
                alert('Maximum 2 seats can be selected for this booking.');
            }
        } else {
            // Remove seat from selection
            selectedSeats.splice(seatIndex, 1);
            seat.classList.remove('selected');
            seat.classList.add(seatPrice > 0 ? 'extra' : 'available');
            
            updateSelectionSummary();
        }
    }
    
    // Update selection summary
    function updateSelectionSummary() {
        const selectedSeatsList = document.getElementById('selected-seats-list');
        const seatFeeElement = document.getElementById('seat-fee');
        const extraLegroomFeeElement = document.getElementById('extra-legroom-fee');
        const totalAmountElement = document.getElementById('total-amount');
        const confirmButton = document.getElementById('confirm-seats');
        const availableSeatsCount = document.getElementById('available-seats-count');
        
        if (!selectedSeatsList) return;
        
        // Update selected seats list
        if (selectedSeats.length === 0) {
            selectedSeatsList.innerHTML = '<p class="no-seats">No seats selected yet</p>';
            confirmButton.disabled = true;
        } else {
            selectedSeatsList.innerHTML = selectedSeats.map(seat => `
                <div class="seat-item">
                    <div>
                        <strong>Seat ${seat.id}</strong>
                        <div style="font-size: 0.9rem; color: var(--gray);">${seat.type} • Row ${seat.row}</div>
                    </div>
                    <div>
                        <span style="font-weight: 600; margin-right: 10px;">${seat.price > 0 ? `+$${seat.price}` : 'Included'}</span>
                        <button class="seat-remove" onclick="removeSeat('${seat.id}')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
            `).join('');
            confirmButton.disabled = false;
        }
        
        // Calculate fees
        seatFee = selectedSeats.length * seatSelectionFee;
        extraLegroomFee = selectedSeats.reduce((total, seat) => total + seat.price, 0);
        
        // Update fee displays
        if (seatFeeElement) seatFeeElement.textContent = `$${seatFee}`;
        if (extraLegroomFeeElement) extraLegroomFeeElement.textContent = `$${extraLegroomFee}`;
        
        // Calculate total
        const total = baseFare + seatFee + extraLegroomFee;
        if (totalAmountElement) totalAmountElement.textContent = `$${total}`;
        
        // Update available seats count (demo)
        if (availableSeatsCount) {
            const totalSeats = 150; // Total seats on plane
            const bookedSeats = 108; // Already booked seats
            const remainingSeats = totalSeats - bookedSeats - selectedSeats.length;
            availableSeatsCount.textContent = remainingSeats;
        }
    }
    
    // Clear selection
    document.getElementById('clear-selection')?.addEventListener('click', function() {
        if (selectedSeats.length === 0) {
            alert('No seats to clear.');
            return;
        }
        
        if (confirm('Are you sure you want to clear all selected seats?')) {
            // Reset all selected seats
            selectedSeats.forEach(seat => {
                const seatElement = document.getElementById(`seat-${seat.id}`);
                if (seatElement) {
                    seatElement.classList.remove('selected');
                    seatElement.classList.add(seat.price > 0 ? 'extra' : 'available');
                }
            });
            
            selectedSeats = [];
            updateSelectionSummary();
        }
    });
    
    // Confirm seat selection
    document.getElementById('confirm-seats')?.addEventListener('click', function() {
        if (selectedSeats.length === 0) {
            alert('Please select at least one seat.');
            return;
        }
        
        const total = baseFare + seatFee + extraLegroomFee;
        
        alert(`Seats confirmed!\n\nSelected Seats: ${selectedSeats.map(s => s.id).join(', ')}\nTotal Amount: $${total}\n\nProceeding to payment...`);
        
        // In a real app, this would redirect to payment page
        setTimeout(() => {
            window.location.href = 'bookings.html';
        }, 2000);
    });
    
    // View seat details (for modal)
    function showSeatDetails(seatId) {
        const seat = selectedSeats.find(s => s.id === seatId);
        if (!seat) return;
        
        const modal = document.getElementById('seatDetailsModal');
        const content = document.getElementById('seat-details-content');
        
        if (modal && content) {
            content.innerHTML = `
                <div class="seat-detail-item">
                    <span class="seat-detail-label">Seat Number</span>
                    <span class="seat-detail-value">${seat.id}</span>
                </div>
                <div class="seat-detail-item">
                    <span class="seat-detail-label">Type</span>
                    <span class="seat-detail-value">${seat.type}</span>
                </div>
                <div class="seat-detail-item">
                    <span class="seat-detail-label">Row</span>
                    <span class="seat-detail-value">${seat.row}</span>
                </div>
                <div class="seat-detail-item">
                    <span class="seat-detail-label">Position</span>
                    <span class="seat-detail-value">${seat.seat}</span>
                </div>
                <div class="seat-detail-item">
                    <span class="seat-detail-label">Additional Fee</span>
                    <span class="seat-detail-value" style="color: ${seat.price > 0 ? 'var(--accent)' : 'var(--success)'}">
                        ${seat.price > 0 ? `+$${seat.price}` : 'Included'}
                    </span>
                </div>
            `;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Initialize
    generateSeats();
    updateSelectionSummary();
});

// Global function to remove seat
function removeSeat(seatId) {
    const seatElement = document.getElementById(`seat-${seatId}`);
    if (seatElement) {
        seatElement.classList.remove('selected');
        seatElement.classList.add(seatElement.getAttribute('data-price') > 0 ? 'extra' : 'available');
    }
    
    // Remove from selectedSeats array
    if (typeof selectedSeats !== 'undefined') {
        const seatIndex = selectedSeats.findIndex(s => s.id === seatId);
        if (seatIndex !== -1) {
            selectedSeats.splice(seatIndex, 1);
            updateSelectionSummary();
        }
    }
}