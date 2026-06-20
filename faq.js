// FAQ Page JavaScript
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
        if (link.getAttribute('href') === 'faq.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // FAQ Data
    const faqData = {
        booking: [
            {
                question: "How far in advance can I book a flight?",
                answer: "You can book flights up to 11 months in advance. For the best prices and availability, we recommend booking at least 3-4 weeks before your travel date. Last-minute bookings (within 72 hours) may have limited availability and higher prices."
            },
            {
                question: "Can I book a flight for someone else?",
                answer: "Yes, you can book flights for other people. During the booking process, simply enter the passenger's information instead of your own. You'll need their full name (as it appears on their ID), date of birth, and contact information."
            },
            {
                question: "How do I find the best deals on flights?",
                answer: `<p>To find the best deals:</p>
                        <ul>
                            <li>Book at least 3-4 weeks in advance</li>
                            <li>Travel on weekdays (Tuesday-Thursday) when possible</li>
                            <li>Sign up for our newsletter to receive special offers</li>
                            <li>Check our "Special Offers" page regularly</li>
                            <li>Consider flexible dates using our flexible date search</li>
                        </ul>`
            },
            {
                question: "What payment methods do you accept?",
                answer: `<p>We accept the following payment methods:</p>
                        <ul>
                            <li>Credit cards: Visa, MasterCard, American Express, Discover</li>
                            <li>Debit cards with Visa/MasterCard logo</li>
                            <li>PayPal</li>
                            <li>Apple Pay and Google Pay</li>
                            <li>Bank transfers for corporate accounts</li>
                        </ul>`
            }
        ],
        baggage: [
            {
                question: "What is the baggage allowance for my flight?",
                answer: `<p>Baggage allowance varies by travel class and route:</p>
                        <ul>
                            <li><strong>Economy Class:</strong> 1 checked bag (23kg) + 1 cabin bag (7kg)</li>
                            <li><strong>Premium Economy:</strong> 2 checked bags (23kg each) + 1 cabin bag (7kg)</li>
                            <li><strong>Business Class:</strong> 2 checked bags (32kg each) + 2 cabin bags (7kg each)</li>
                            <li><strong>First Class:</strong> 3 checked bags (32kg each) + 2 cabin bags (7kg each)</li>
                        </ul>
                        <p>Additional fees apply for excess baggage.</p>`
            },
            {
                question: "What items are prohibited in baggage?",
                answer: `<p>For safety reasons, certain items are prohibited:</p>
                        <p><strong>Prohibited in Cabin Baggage:</strong> Liquids over 100ml, sharp objects, tools, sporting equipment, firearms, explosives, flammable substances.</p>
                        <p><strong>Prohibited in Checked Baggage:</strong> Lithium batteries (spare), power banks, flammable liquids, fireworks, compressed gases.</p>`
            }
        ],
        checkin: [
            {
                question: "When does online check-in open and close?",
                answer: "Online check-in opens 24 hours before departure and closes 2 hours before departure for domestic flights, and 3 hours before for international flights. We recommend checking in as early as possible to get your preferred seat."
            },
            {
                question: "What are the airport check-in deadlines?",
                answer: `<p>Airport check-in deadlines vary:</p>
                        <ul>
                            <li><strong>Domestic flights:</strong> 60 minutes before departure</li>
                            <li><strong>International flights:</strong> 90 minutes before departure</li>
                            <li><strong>Flights to the USA:</strong> 120 minutes before departure</li>
                        </ul>`
            }
        ],
        changes: [
            {
                question: "What is your cancellation policy?",
                answer: `<p>Cancellation policies vary by fare type:</p>
                        <ul>
                            <li><strong>Basic Economy:</strong> Non-refundable, changes not permitted</li>
                            <li><strong>Standard Economy:</strong> Refundable with fee, changes permitted with fee</li>
                            <li><strong>Flexible Fares:</strong> Fully refundable, changes permitted without fee</li>
                            <li><strong>Business/First Class:</strong> Fully refundable, changes permitted without fee</li>
                        </ul>`
            },
            {
                question: "How do I change my flight?",
                answer: `<p>You can change your flight:</p>
                        <ol>
                            <li>Online through 'My Bookings' in your account</li>
                            <li>Through our mobile app</li>
                            <li>By calling our customer service center</li>
                            <li>At the airport ticket counter</li>
                        </ol>`
            }
        ],
        travel: [
            {
                question: "What travel documents do I need?",
                answer: `<p>Required travel documents vary by destination:</p>
                        <ul>
                            <li><strong>Domestic flights:</strong> Government-issued photo ID</li>
                            <li><strong>International flights:</strong> Valid passport (usually with 6 months validity)</li>
                            <li><strong>Visa requirements:</strong> Check with the embassy of your destination country</li>
                            <li><strong>Health documents:</strong> Some destinations require vaccination certificates</li>
                        </ul>`
            }
        ],
        special: [
            {
                question: "What special assistance services do you offer?",
                answer: `<p>We offer the following special assistance services:</p>
                        <ul>
                            <li>Wheelchair assistance</li>
                            <li>Assistance for passengers with reduced mobility</li>
                            <li>Support for passengers with visual or hearing impairments</li>
                            <li>Medical oxygen arrangements</li>
                            <li>Assistance for unaccompanied minors</li>
                            <li>Special dietary requirements</li>
                        </ul>`
            }
        ]
    };
    
    // Initialize FAQ
    function initializeFAQ() {
        renderAllFAQs();
        setupCategoryButtons();
        setupSearch();
        setupAccordion();
    }
    
    // Render all FAQs in the "All Questions" section
    function renderAllFAQs() {
        const allSection = document.getElementById('all');
        if (!allSection) return;
        
        // Clear existing content after the h2
        const h2 = allSection.querySelector('h2');
        allSection.innerHTML = '';
        allSection.appendChild(h2);
        
        // Combine all FAQs
        const allFAQs = [];
        Object.keys(faqData).forEach(category => {
            faqData[category].forEach(faq => {
                allFAQs.push({ ...faq, category });
            });
        });
        
        // Render all FAQs
        allFAQs.forEach((faq, index) => {
            const faqItem = createFAQItem(faq, index);
            allSection.appendChild(faqItem);
        });
        
        // Also render category-specific sections
        Object.keys(faqData).forEach(category => {
            const section = document.getElementById(category);
            if (section) {
                const h2 = section.querySelector('h2');
                section.innerHTML = '';
                section.appendChild(h2);
                
                faqData[category].forEach((faq, index) => {
                    const faqItem = createFAQItem(faq, index);
                    section.appendChild(faqItem);
                });
            }
        });
    }
    
    // Create FAQ item element
    function createFAQItem(faq, index) {
        const div = document.createElement('div');
        div.className = 'faq-item';
        div.setAttribute('data-category', faq.category || 'all');
        div.innerHTML = `
            <div class="faq-question">
                <h3>${faq.question}</h3>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                ${faq.answer}
            </div>
        `;
        return div;
    }
    
    // Setup category buttons
    function setupCategoryButtons() {
        const categoryButtons = document.querySelectorAll('.category-btn');
        const categorySections = document.querySelectorAll('.faq-category-section');
        
        categoryButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get category
                const category = this.getAttribute('data-category');
                
                // Hide all sections
                categorySections.forEach(section => {
                    section.classList.remove('active');
                });
                
                // Show selected section
                const selectedSection = document.getElementById(category);
                if (selectedSection) {
                    selectedSection.classList.add('active');
                }
                
                // Scroll to section
                selectedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }
    
    // Setup search functionality
    function setupSearch() {
        const searchInput = document.getElementById('faq-search');
        const searchButton = document.querySelector('.search-container button');
        
        function performSearch() {
            const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
            
            if (searchTerm === '') {
                // Reset to show all FAQs
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.style.display = 'block';
                });
                document.querySelectorAll('.no-results').forEach(el => el.remove());
                return;
            }
            
            // Search through all FAQ items
            const allFAQItems = document.querySelectorAll('.faq-item');
            let foundResults = false;
            
            allFAQItems.forEach(item => {
                const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                    foundResults = true;
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Show no results message if needed
            const activeSection = document.querySelector('.faq-category-section.active');
            if (activeSection && !foundResults) {
                // Remove existing no-results message
                activeSection.querySelectorAll('.no-results').forEach(el => el.remove());
                
                const noResults = document.createElement('div');
                noResults.className = 'no-results';
                noResults.innerHTML = `
                    <i class="fas fa-search"></i>
                    <h3>No results found</h3>
                    <p>We couldn't find any questions matching "${searchTerm}". Try different keywords.</p>
                    <button class="btn btn-primary" onclick="clearSearch()">
                        Clear Search
                    </button>
                `;
                
                // Insert after h2
                const h2 = activeSection.querySelector('h2');
                activeSection.insertBefore(noResults, h2.nextSibling);
            }
        }
        
        if (searchButton) {
            searchButton.addEventListener('click', performSearch);
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });
        }
    }
    
    // Setup accordion functionality
    function setupAccordion() {
        document.addEventListener('click', function(e) {
            // Check if clicked element is a FAQ question or its child
            const faqQuestion = e.target.closest('.faq-question');
            if (faqQuestion) {
                const faqItem = faqQuestion.parentElement;
                const isActive = faqItem.classList.contains('active');
                
                // Close all FAQ items in the same section
                const currentSection = faqItem.closest('.faq-category-section');
                if (currentSection && !isActive) {
                    currentSection.querySelectorAll('.faq-item').forEach(item => {
                        item.classList.remove('active');
                    });
                }
                
                // Toggle current item
                faqItem.classList.toggle('active');
            }
        });
    }
    
    // Initialize
    initializeFAQ();
});

// Global function to clear search
function clearSearch() {
    const searchInput = document.getElementById('faq-search');
    if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
    }
    
    // Reset FAQ display
    document.querySelectorAll('.faq-item').forEach(item => {
        item.style.display = 'block';
    });
    
    // Remove no-results messages
    document.querySelectorAll('.no-results').forEach(el => el.remove());
}