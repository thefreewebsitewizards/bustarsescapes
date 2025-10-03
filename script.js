// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initLocationFilters();
    initSmoothScrolling();
    initAnimations();
    initSearch();
    initMobileMenu();
    initClientReviews();
});

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    // Update active nav link on scroll (only on index page)
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${current}` || href === `index.html#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
    
    // Handle navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Allow default navigation for cross-page links
            if (href.includes('index.html#')) {
                // This will let the browser handle the navigation
                return;
            }
            
            // Handle same-page navigation
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Handle navigation when landing on index page with hash
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        const hash = window.location.hash;
        if (hash) {
            setTimeout(() => {
                const targetSection = document.getElementById(hash.substring(1));
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }, 100);
        }
    }
}

// Review tabs functionality
// Review filters functionality (category, country, city)
function initLocationFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const countryFilter = document.getElementById('country-filter');
    const cityFilter = document.getElementById('city-filter');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const reviewItems = document.querySelectorAll('.review-item');
    
    // Store current filters
    let currentFilters = {
        category: 'all',
        country: 'all',
        city: 'all'
    };
    
    // Category filter change handler
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            currentFilters.category = e.target.value;
            applyAllFilters();
        });
    }
    
    // Country filter change handler
    if (countryFilter) {
        countryFilter.addEventListener('change', (e) => {
            currentFilters.country = e.target.value;
            updateCityOptions();
            applyAllFilters();
        });
    }
    
    // City filter change handler
    if (cityFilter) {
        cityFilter.addEventListener('change', (e) => {
            currentFilters.city = e.target.value;
            applyAllFilters();
        });
    }
    
    // Clear filters button handler
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            clearAllFilters();
        });
    }
    
    // Update city options based on selected country
    function updateCityOptions() {
        const cityOptions = cityFilter.querySelectorAll('option[data-country]');
        
        cityOptions.forEach(option => {
            if (currentFilters.country === 'all' || option.getAttribute('data-country') === currentFilters.country) {
                option.style.display = 'block';
            } else {
                option.style.display = 'none';
            }
        });
        
        // Reset city filter if current selection is not valid for selected country
        if (currentFilters.country !== 'all') {
            const currentCityOption = cityFilter.querySelector(`option[value="${currentFilters.city}"]`);
            if (currentCityOption && currentCityOption.getAttribute('data-country') !== currentFilters.country) {
                currentFilters.city = 'all';
                cityFilter.value = 'all';
            }
        }
    }
    
    // Apply all filters (category, country, city)
    function applyAllFilters() {
        reviewItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            const itemCountry = item.getAttribute('data-country');
            const itemCity = item.getAttribute('data-city');
            
            const categoryMatch = currentFilters.category === 'all' || itemCategory === currentFilters.category;
            const countryMatch = currentFilters.country === 'all' || itemCountry === currentFilters.country;
            const cityMatch = currentFilters.city === 'all' || itemCity === currentFilters.city;
            
            if (categoryMatch && countryMatch && cityMatch) {
                showReviewItem(item);
            } else {
                hideReviewItem(item);
            }
        });
    }
    
    // Show review item with animation
    function showReviewItem(item) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.classList.remove('hidden');
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100);
    }
    
    // Hide review item with animation
    function hideReviewItem(item) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.classList.add('hidden');
        }, 300);
    }
    
    // Clear all filters
    function clearAllFilters() {
        currentFilters = {
            category: 'all',
            country: 'all',
            city: 'all'
        };
        
        // Reset UI elements
        if (categoryFilter) categoryFilter.value = 'all';
        if (countryFilter) countryFilter.value = 'all';
        if (cityFilter) cityFilter.value = 'all';
        
        // Show all city options
        updateCityOptions();
        
        // Apply filters (show all)
        applyAllFilters();
    }
}

// Smooth scrolling for all anchor links
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Skip if it's just a hash or already handled by navigation
            if (href === '#' || link.classList.contains('nav-link')) {
                return;
            }
            
            // Allow cross-page navigation with hash to proceed normally
            if (link.href.includes('index.html#') || (!window.location.pathname.endsWith('index.html') && window.location.pathname !== '/')) {
                return; // Let browser handle cross-page navigation
            }
            
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');
    
    if (!mobileMenuToggle || !navLinks || !navActions) return;
    
    // Toggle mobile menu
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        navActions.classList.toggle('active');
        
        // Toggle body scroll
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking on nav links
    const allNavLinks = document.querySelectorAll('.nav-link');
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            navActions.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            navActions.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close menu on window resize above mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            navActions.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Initialize animations
function initAnimations() {
    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                

            }
        });
    }, observerOptions);

    // Add animate-on-scroll class to elements
    const elementsToAnimate = document.querySelectorAll('.section-title, .about-text, .review-item, .hero-title, .hero-subtitle');
    elementsToAnimate.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });



    // Hero title stagger animation - preserve word spacing
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        // Split by words to preserve spaces
        const words = text.split(' ');
        heroTitle.innerHTML = words.map((word, wordIndex) => 
            `<span class="hero-word" style="display: inline-block; margin-right: 0.3em;">${word}</span>`
        ).join('');
        
        const wordsEl = heroTitle.querySelectorAll('.hero-word');
        wordsEl.forEach((word, index) => {
            word.style.animationDelay = `${index * 0.2}s`;
            word.classList.add('animate-on-scroll');
            observer.observe(word);
        });
    }

    // Fixed positioning for hero section to prevent overlap
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.transform = 'none';
        heroSection.style.position = 'relative';
    }

    console.log('Animations initialized');
    handleImageLoading();
}

// Handle image loading issues when navigating back to page
function handleImageLoading() {
    const images = document.querySelectorAll('.review-thumbnail img');
    
    // Reload images when page becomes visible
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            images.forEach(img => {
                if (!img.complete || img.naturalHeight === 0) {
                    img.src = img.src; // Force reload
                }
            });
        }
    });
    
    // Add error handling for failed images
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.log('Image failed to load:', this.src);
            this.style.display = 'none';
        });
        
        img.addEventListener('load', function() {
            this.style.display = 'block';
        });
    });
}

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// Review item hover effects
document.addEventListener('DOMContentLoaded', () => {
    const reviewItems = document.querySelectorAll('.review-item');
    
    reviewItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px)';
            item.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
            item.style.boxShadow = 'none';
        });
    });
});

// Mobile menu toggle (for future enhancement)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
}



// Loading animation for images (excluding navbar logo)
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img:not(.logo-img)');
    
    images.forEach(img => {
        // Set initial opacity for non-logo images
        img.style.transition = 'opacity 0.3s ease';
        
        // If image is already loaded, show it immediately
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.style.opacity = '0';
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
            img.addEventListener('error', () => {
                img.style.opacity = '1'; // Show broken image icon instead of hiding
            });
        }
    });
    
    // Ensure logo image is always visible
    const logoImg = document.querySelector('.logo-img');
    if (logoImg) {
        logoImg.style.opacity = '1';
    }
});

// Utility function for debouncing scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    // Any additional scroll-based functionality can go here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput || !searchResults) return;
    
    let searchTimeout;
    
    // Search input event listener
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length < 2) {
            hideSearchResults();
            return;
        }
        
        // Debounce search to avoid too many searches
        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    });
    
    // Hide results when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-container')) {
            hideSearchResults();
        }
    });
    
    // Handle search button click
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query.length >= 2) {
                performSearch(query);
            }
        });
    }
    
    // Handle Enter key
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = this.value.trim();
            if (query.length >= 2) {
                performSearch(query);
            }
        }
    });
}

function performSearch(query) {
    const searchResults = document.getElementById('search-results');
    const results = searchPageContent(query);
    
    displaySearchResults(results, query);
    showSearchResults();
}

function searchPageContent(query) {
    const results = [];
    const queryLower = query.toLowerCase();
    
    // Search in different content areas
    const searchAreas = [
        { selector: 'h1, h2, h3, h4, h5, h6', type: 'heading' },
        { selector: 'p', type: 'paragraph' },
        { selector: '.review-text', type: 'review' },
        { selector: '.hero-title, .hero-subtitle', type: 'hero' },
        { selector: '.section-title', type: 'section' },
        { selector: '.review-item', type: 'review-item' }
    ];
    
    searchAreas.forEach(area => {
        const elements = document.querySelectorAll(area.selector);
        elements.forEach(element => {
            const text = element.textContent || element.innerText;
            if (text.toLowerCase().includes(queryLower)) {
                const snippet = createSnippet(text, queryLower);
                const title = getElementTitle(element, area.type);
                
                results.push({
                    title: title,
                    snippet: snippet,
                    element: element,
                    type: area.type
                });
            }
        });
    });
    
    // Remove duplicates and limit results
    const uniqueResults = results.filter((result, index, self) => 
        index === self.findIndex(r => r.title === result.title && r.snippet === result.snippet)
    );
    
    return uniqueResults.slice(0, 8); // Limit to 8 results
}

function createSnippet(text, query) {
    const maxLength = 100;
    const queryIndex = text.toLowerCase().indexOf(query);
    
    if (queryIndex === -1) return text.substring(0, maxLength) + '...';
    
    const start = Math.max(0, queryIndex - 30);
    const end = Math.min(text.length, queryIndex + query.length + 50);
    
    let snippet = text.substring(start, end);
    if (start > 0) snippet = '...' + snippet;
    if (end < text.length) snippet = snippet + '...';
    
    // Highlight the search term
    const regex = new RegExp(`(${query})`, 'gi');
    snippet = snippet.replace(regex, '<mark>$1</mark>');
    
    return snippet;
}

function getElementTitle(element, type) {
    switch (type) {
        case 'heading':
            return element.textContent.trim();
        case 'hero':
            return element.textContent.trim();
        case 'section':
            return element.textContent.trim();
        case 'review-item':
            const titleEl = element.querySelector('.review-title, h3, h2');
            return titleEl ? titleEl.textContent.trim() : 'Review Item';
        case 'review':
            const parentHeading = element.previousElementSibling;
            if (parentHeading && parentHeading.tagName.match(/^H[1-6]$/)) {
                return parentHeading.textContent.trim();
            }
            return 'Review Content';
        case 'paragraph':
            const nearestHeading = findNearestHeading(element);
            return nearestHeading ? nearestHeading.textContent.trim() : 'Page Content';
        default:
            return 'Search Result';
    }
}

function findNearestHeading(element) {
    let current = element.previousElementSibling;
    while (current) {
        if (current.tagName && current.tagName.match(/^H[1-6]$/)) {
            return current;
        }
        current = current.previousElementSibling;
    }
    
    // Look in parent elements
    let parent = element.parentElement;
    while (parent && parent !== document.body) {
        const heading = parent.querySelector('h1, h2, h3, h4, h5, h6');
        if (heading) return heading;
        parent = parent.parentElement;
    }
    
    return null;
}

function displaySearchResults(results, query) {
    const searchResults = document.getElementById('search-results');
    
    if (results.length === 0) {
        searchResults.innerHTML = `<div class="no-results">No results found for "${query}"</div>`;
        return;
    }
    
    const resultsHTML = results.map(result => `
        <div class="search-result-item" data-element-id="${getElementId(result.element)}">
            <div class="search-result-title">${result.title}</div>
            <div class="search-result-snippet">${result.snippet}</div>
        </div>
    `).join('');
    
    searchResults.innerHTML = resultsHTML;
    
    // Add click handlers to results
    searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function() {
            const elementId = this.getAttribute('data-element-id');
            scrollToElement(elementId);
            hideSearchResults();
        });
    });
}

function getElementId(element) {
    // Create a unique identifier for the element
    if (element.id) return element.id;
    
    // Generate a temporary ID based on element position
    const elements = Array.from(document.querySelectorAll(element.tagName));
    const index = elements.indexOf(element);
    return `${element.tagName.toLowerCase()}-${index}`;
}

function scrollToElement(elementId) {
    let element;
    
    // Try to find by ID first
    element = document.getElementById(elementId);
    
    // If not found, try to find by generated ID
    if (!element) {
        const [tagName, index] = elementId.split('-');
        const elements = document.querySelectorAll(tagName);
        element = elements[parseInt(index)];
    }
    
    if (element) {
        const offsetTop = element.offsetTop - 100; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Highlight the element briefly
        element.style.backgroundColor = 'rgba(255, 255, 0, 0.3)';
        setTimeout(() => {
            element.style.backgroundColor = '';
        }, 2000);
    }
}

function showSearchResults() {
    const searchResults = document.getElementById('search-results');
    if (searchResults) {
        searchResults.style.display = 'block';
    }
}

function hideSearchResults() {
    const searchResults = document.getElementById('search-results');
    if (searchResults) {
        searchResults.style.display = 'none';
    }
}

// Client Reviews Functionality
function initClientReviews() {
    const toggleFormBtn = document.getElementById('toggle-review-form');
    const reviewForm = document.getElementById('client-review-form');
    const cancelBtn = document.getElementById('cancel-review');
    const submitBtn = reviewForm?.querySelector('.submit-btn');
    
    if (!toggleFormBtn || !reviewForm) return;
    
    // Initialize reviews display
    loadAndDisplayReviews();
    
    // Toggle form visibility
    toggleFormBtn.addEventListener('click', () => {
        const isVisible = reviewForm.style.display !== 'none';
        reviewForm.style.display = isVisible ? 'none' : 'block';
        toggleFormBtn.innerHTML = isVisible ? 
            '<i class="fas fa-plus"></i> Add Your Review' : 
            '<i class="fas fa-minus"></i> Hide Form';
        
        if (!isVisible) {
            reviewForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
    
    // Cancel form
    cancelBtn.addEventListener('click', () => {
        reviewForm.style.display = 'none';
        toggleFormBtn.innerHTML = '<i class="fas fa-plus"></i> Add Your Review';
        resetForm();
    });
    
    // Handle form submission
    reviewForm.addEventListener('submit', handleReviewSubmission);
    
    // Star rating functionality
    initStarRating();
}

function initStarRating() {
    const starInputs = document.querySelectorAll('.star-rating input');
    const starLabels = document.querySelectorAll('.star-rating label');
    
    starLabels.forEach((label, index) => {
        label.addEventListener('mouseenter', () => {
            highlightStars(starLabels.length - index);
        });
        
        label.addEventListener('mouseleave', () => {
            const checkedInput = document.querySelector('.star-rating input:checked');
            const checkedValue = checkedInput ? parseInt(checkedInput.value) : 0;
            highlightStars(checkedValue);
        });
        
        label.addEventListener('click', () => {
            const value = starLabels.length - index;
            const input = document.getElementById(`star${value}`);
            if (input) {
                input.checked = true;
                highlightStars(value);
            }
        });
    });
}

function highlightStars(rating) {
    const starLabels = document.querySelectorAll('.star-rating label');
    starLabels.forEach((label, index) => {
        const starNumber = starLabels.length - index;
        if (starNumber <= rating) {
            label.style.color = '#ffd700';
            label.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.5)';
        } else {
            label.style.color = '#444';
            label.style.textShadow = 'none';
        }
    });
}

function handleReviewSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const reviewData = {
        id: Date.now().toString(),
        name: formData.get('name'),
        email: formData.get('email'),
        roomName: formData.get('roomName'),
        location: formData.get('location'),
        category: formData.get('category'),
        rating: parseInt(formData.get('rating')),
        reviewText: formData.get('reviewText'),
        date: new Date().toISOString()
    };
    
    // Validate required fields
    if (!reviewData.name || !reviewData.roomName || !reviewData.location || !reviewData.rating || !reviewData.reviewText) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    // Check if this is an edit or new review
    const editingId = e.target.dataset.editingId;
    if (editingId) {
        updateReview(editingId, reviewData);
    } else {
        saveReview(reviewData);
    }
    
    // Reset form and hide it
    resetForm();
    document.getElementById('client-review-form').style.display = 'none';
    document.getElementById('toggle-review-form').innerHTML = '<i class="fas fa-plus"></i> Add Your Review';
    
    // Reload reviews display
    loadAndDisplayReviews();
    
    showNotification(editingId ? 'Review updated successfully!' : 'Review added successfully!', 'success');
}

function saveReview(reviewData) {
    const reviews = getStoredReviews();
    reviews.push(reviewData);
    localStorage.setItem('clientReviews', JSON.stringify(reviews));
}

function updateReview(id, reviewData) {
    const reviews = getStoredReviews();
    const index = reviews.findIndex(review => review.id === id);
    if (index !== -1) {
        reviews[index] = { ...reviewData, id }; // Keep original ID
        localStorage.setItem('clientReviews', JSON.stringify(reviews));
    }
}

function deleteReview(id) {
    if (confirm('Are you sure you want to delete this review?')) {
        const reviews = getStoredReviews();
        const filteredReviews = reviews.filter(review => review.id !== id);
        localStorage.setItem('clientReviews', JSON.stringify(filteredReviews));
        loadAndDisplayReviews();
        showNotification('Review deleted successfully!', 'success');
    }
}

function getStoredReviews() {
    const stored = localStorage.getItem('clientReviews');
    return stored ? JSON.parse(stored) : [];
}

function loadAndDisplayReviews() {
    const reviews = getStoredReviews();
    const reviewsList = document.getElementById('client-reviews-list');
    
    if (!reviewsList) return;
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = `
            <div class="no-reviews-message">
                <i class="fas fa-comments"></i>
                <p>No community reviews yet. Be the first to share your experience!</p>
            </div>
        `;
        return;
    }
    
    // Sort reviews by date (newest first)
    reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    reviewsList.innerHTML = reviews.map(review => createReviewHTML(review)).join('');
    
    // Add event listeners for edit and delete buttons
    reviewsList.querySelectorAll('.edit-review-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const reviewId = e.target.closest('.client-review-item').dataset.reviewId;
            editReview(reviewId);
        });
    });
    
    reviewsList.querySelectorAll('.delete-review-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const reviewId = e.target.closest('.client-review-item').dataset.reviewId;
            deleteReview(reviewId);
        });
    });
}

function createReviewHTML(review) {
    const date = new Date(review.date);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const stars = Array.from({ length: 5 }, (_, i) => {
        return i < review.rating ? 
            '<i class="fas fa-star"></i>' : 
            '<i class="far fa-star"></i>';
    }).join('');
    
    return `
        <div class="client-review-item" data-review-id="${review.id}">
            <div class="client-review-header">
                <div class="client-review-info">
                    <h4>${escapeHtml(review.roomName)}</h4>
                    <div class="client-review-meta">
                        <span><i class="fas fa-user"></i> ${escapeHtml(review.name)}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${escapeHtml(review.location)}</span>
                        <span><i class="fas fa-tag"></i> ${escapeHtml(review.category)}</span>
                    </div>
                    <div class="client-review-rating">
                        ${stars}
                    </div>
                </div>
                <div class="client-review-actions">
                    <button class="edit-review-btn" title="Edit Review">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="delete-review-btn" title="Delete Review">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
            <div class="client-review-text">
                ${escapeHtml(review.reviewText).replace(/\n/g, '<br>')}
            </div>
            <div class="client-review-date">
                Posted on ${formattedDate}
            </div>
        </div>
    `;
}

function editReview(id) {
    const reviews = getStoredReviews();
    const review = reviews.find(r => r.id === id);
    
    if (!review) return;
    
    // Populate form with review data
    document.getElementById('review-name').value = review.name;
    document.getElementById('review-email').value = review.email || '';
    document.getElementById('review-room-name').value = review.roomName;
    document.getElementById('review-location').value = review.location;
    document.getElementById('review-category').value = review.category;
    document.getElementById('review-text').value = review.reviewText;
    
    // Set star rating
    const starInput = document.getElementById(`star${review.rating}`);
    if (starInput) {
        starInput.checked = true;
        highlightStars(review.rating);
    }
    
    // Show form and mark as editing
    const form = document.getElementById('client-review-form');
    form.style.display = 'block';
    form.dataset.editingId = id;
    
    // Update button text
    document.getElementById('toggle-review-form').innerHTML = '<i class="fas fa-minus"></i> Hide Form';
    
    // Update submit button text
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Review';
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetForm() {
    const form = document.getElementById('client-review-form');
    form.reset();
    delete form.dataset.editingId;
    
    // Reset submit button text
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Review';
    
    // Reset star rating display
    highlightStars(0);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}