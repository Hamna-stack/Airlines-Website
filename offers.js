// Offers Page JavaScript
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
        if (link.getAttribute('href') === 'offers.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Offers Data
    const offers = [
        {
            id: 1,
            title: "Early Bird Special to Dubai",
            description: "Book your flight to Dubai 60 days in advance and save up to 30% on select flights. Perfect for planning your winter getaway.",
            price: "$699",
            originalPrice: "$999",
            discount: "30% OFF",
            validity: "Valid until Dec 31, 2024",
            type: "international",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            code: "DUBAI30"
        },
        {
            id: 2,
            title: "Weekend Getaway to Lahore",
            description: "Special fares for weekend flights to Lahore. Includes complimentary meal and priority boarding.",
            price: "$199",
            originalPrice: "$299",
            discount: "33% OFF",
            validity: "Valid until Nov 30, 2024",
            type: "domestic",
            image: "https://images.unsplash.com/photo-1603491656337-3b491147917c?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            code: "WEEKEND33"
        },
        {
            id: 3,
            title: "Student Discount Worldwide",
            description: "Exclusive 25% off for students with valid ID. Available on all international routes.",
            price: "25% OFF",
            originalPrice: "",
            discount: "STUDENT25",
            validity: "Ongoing",
            type: "international",
            image: "https://plus.unsplash.com/premium_photo-1675979807697-24195c443a7f?q=80&w=503&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            code: "STUDENT25"
        },
        {
            id: 4,
            title: "Family Package to Istanbul",
            description: "Get 20% off for groups of 4 or more traveling together to Istanbul. Kids under 12 fly at 50% off.",
            price: "$899",
            originalPrice: "$1124",
            discount: "20% OFF",
            validity: "Valid until Jan 15, 2025",
            type: "international",
            image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            code: "FAMILY20"
        },
        {
            id: 5,
            title: "Last Minute Deals",
            description: "Amazing last-minute deals to various destinations. Book within 72 hours of departure.",
            price: "From $349",
            originalPrice: "",
            discount: "LASTMIN",
            validity: "Ongoing",
            type: "last-minute",
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            code: "LASTMIN"
        },
        {
            id: 6,
            title: "Summer Vacation Special",
            description: "Plan your summer vacation early and save big. Includes free hotel stay for 3 nights.",
            price: "$1299",
            originalPrice: "$1799",
            discount: "28% OFF",
            validity: "Valid until Mar 31, 2025",
            type: "seasonal",
            image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            code: "SUMMER28"
        }
    ];
    
    // Render offers
    function renderOffers(filter = 'all') {
        const offersGrid = document.getElementById('offers-grid');
        if (!offersGrid) return;
        
        const filteredOffers = filter === 'all' 
            ? offers 
            : offers.filter(offer => offer.type === filter);
        
        offersGrid.innerHTML = filteredOffers.map(offer => `
            <div class="offer-card offer-${offer.type}">
                <div class="offer-badge">${offer.discount}</div>
                <div class="offer-image">
                    <img src="${offer.image}" alt="${offer.title}">
                </div>
                <div class="offer-content">
                    <h3>${offer.title}</h3>
                    <div class="offer-price">${offer.price}</div>
                    ${offer.originalPrice ? `<div style="color: var(--gray); text-decoration: line-through; margin-bottom: 10px;">${offer.originalPrice}</div>` : ''}
                    <p class="offer-details">${offer.description}</p>
                    <div class="offer-meta">
                        <div class="offer-validity">
                            <strong>Valid:</strong> ${offer.validity}
                        </div>
                        <div>
                            <strong>Code:</strong> <span style="color: var(--accent); font-weight: bold;">${offer.code}</span>
                        </div>
                    </div>
                    <button class="btn btn-primary mt-3" onclick="applyOffer('${offer.code}')" style="width: 100%;">
                        Apply Offer
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Render filtered offers
            const filter = this.getAttribute('data-filter');
            renderOffers(filter);
        });
    });
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert(`Thank you for subscribing with ${email}! You'll receive our latest offers soon.`);
                this.reset();
            }
        });
    }
    
    // Initial render
    renderOffers();
});

// Global function to apply offer
function applyOffer(code) {
    alert(`Offer code "${code}" has been applied! You can now proceed with booking using this offer.`);
    // In a real application, this would redirect to booking page with the offer code
    window.location.href = '../index.html#search';
}