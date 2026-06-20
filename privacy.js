// Privacy Page JavaScript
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
        if (link.getAttribute('href') === 'privacy.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Generate table of contents
    generateTableOfContents();
    
    // Add print functionality
    addPrintButton();
    
    // Add smooth scrolling for anchor links
    setupSmoothScrolling();
});

function generateTableOfContents() {
    const privacyContent = document.querySelector('.privacy-content');
    if (!privacyContent) return;
    
    // Get all h2 elements
    const headings = privacyContent.querySelectorAll('h2');
    if (headings.length === 0) return;
    
    // Create table of contents
    const toc = document.createElement('div');
    toc.className = 'table-of-contents';
    toc.innerHTML = `
        <h3>Table of Contents</h3>
        <ul>
            ${Array.from(headings).map((heading, index) => {
                const id = heading.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                heading.id = id;
                return `<li><a href="#${id}">${heading.textContent}</a></li>`;
            }).join('')}
        </ul>
    `;
    
    // Insert after last-updated section
    const lastUpdated = document.querySelector('.last-updated');
    if (lastUpdated) {
        lastUpdated.parentNode.insertBefore(toc, lastUpdated.nextSibling);
    } else {
        privacyContent.insertBefore(toc, privacyContent.firstChild);
    }
}

function addPrintButton() {
    const printSection = document.createElement('div');
    printSection.className = 'print-section';
    printSection.innerHTML = `
        <button class="btn btn-primary print-btn" onclick="window.print()">
            <i class="fas fa-print"></i> Print This Policy
        </button>
    `;
    
    const privacyContent = document.querySelector('.privacy-content');
    if (privacyContent) {
        privacyContent.appendChild(printSection);
    }
}

function setupSmoothScrolling() {
    // Smooth scrolling for anchor links within the page
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update URL without page jump
                history.pushState(null, null, href);
            }
        });
    });
}

// Add print styles
const printStyles = `
@media print {
    header, footer, .mobile-menu-btn, .auth-buttons, .print-section {
        display: none !important;
    }
    
    .privacy-content {
        box-shadow: none !important;
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
    }
    
    .page-header {
        padding: 20px 0 !important;
        margin-bottom: 20px !important;
    }
    
    body {
        background: white !important;
        color: black !important;
        font-size: 12pt !important;
    }
    
    a {
        color: black !important;
        text-decoration: underline !important;
    }
    
    .table-of-contents {
        page-break-after: always;
    }
}
`;

// Add print styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = printStyles;
document.head.appendChild(styleSheet);