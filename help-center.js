// Help Center Page JavaScript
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
        if (link.getAttribute('href') === 'help-center.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Search functionality
    const searchInput = document.getElementById('help-search');
    const searchButton = document.querySelector('.search-container button');
    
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
    
    // Initialize chat toggle button
    createChatToggle();
});

function performSearch() {
    const searchInput = document.getElementById('help-search');
    const searchTerm = searchInput ? searchInput.value.trim() : '';
    
    if (searchTerm === '') {
        alert('Please enter a search term.');
        return;
    }
    
    // In a real app, this would search through a knowledge base
    // For demo purposes, we'll show a message
    alert(`Searching for: "${searchTerm}"\n\nIn a complete implementation, this would show relevant help articles.`);
    
    // Clear search input
    if (searchInput) {
        searchInput.value = '';
    }
}

// Live Chat Functions
function createChatToggle() {
    // Check if toggle already exists
    if (document.getElementById('chatToggle')) return;
    
    const toggle = document.createElement('button');
    toggle.id = 'chatToggle';
    toggle.className = 'chat-toggle';
    toggle.innerHTML = '<i class="fas fa-comment"></i>';
    toggle.onclick = toggleChat;
    
    document.body.appendChild(toggle);
}

function toggleChat() {
    const chatWidget = document.getElementById('chatWidget');
    if (chatWidget) {
        chatWidget.classList.toggle('active');
    }
}

function closeChat() {
    const chatWidget = document.getElementById('chatWidget');
    if (chatWidget) {
        chatWidget.classList.remove('active');
    }
}

function startLiveChat() {
    const chatWidget = document.getElementById('chatWidget');
    if (chatWidget) {
        chatWidget.classList.add('active');
        // Scroll to bottom of chat
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatMessages) return;
    
    const message = chatInput.value.trim();
    if (message === '') return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user';
    userMessage.innerHTML = `
        <div class="message-content">${message}</div>
        <div class="message-time">Just now</div>
    `;
    chatMessages.appendChild(userMessage);
    
    // Clear input
    chatInput.value = '';
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simulate agent response after 1 second
    setTimeout(() => {
        const responses = [
            "Thank you for your message. How can I assist you further?",
            "I understand. Let me check that for you.",
            "For booking assistance, please visit our bookings page.",
            "You can manage your booking online through 'My Bookings'.",
            "For baggage queries, please check our FAQ section."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const agentMessage = document.createElement('div');
        agentMessage.className = 'message agent';
        agentMessage.innerHTML = `
            <div class="message-content">${randomResponse}</div>
            <div class="message-time">Just now</div>
        `;
        chatMessages.appendChild(agentMessage);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
}

// Allow Enter key to send message
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const chatInput = document.getElementById('chatInput');
        if (chatInput && document.activeElement === chatInput) {
            sendMessage();
        }
    }
});