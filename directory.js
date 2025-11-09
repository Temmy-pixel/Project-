// ===== DIRECTORY PAGE SCRIPTS =====

let filteredBusinesses = [...businessData];

document.addEventListener('DOMContentLoaded', function() {
    // Initialize directory
    displayBusinesses(businessData);
    updateResultsCount(businessData.length);

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterBusinesses);
    }

    // Category filter functionality
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterBusinesses);
    }
});

// ===== FILTER BUSINESSES =====
function filterBusinesses() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedCategory = document.getElementById('categoryFilter').value;

    // Start with all businesses
    filteredBusinesses = businessData.filter(business => {
        // Check category
        const categoryMatch = selectedCategory === 'All' || business.category === selectedCategory;
        
        // Check search term
        const searchMatch = 
            business.name.toLowerCase().includes(searchTerm) ||
            business.description.toLowerCase().includes(searchTerm) ||
            business.category.toLowerCase().includes(searchTerm);

        return categoryMatch && searchMatch;
    });

    displayBusinesses(filteredBusinesses);
    updateResultsCount(filteredBusinesses.length);
}

// ===== DISPLAY BUSINESSES =====
function displayBusinesses(businesses) {
    const grid = document.getElementById('businessGrid');
    const noResults = document.getElementById('noResults');
    
    if (!grid) return;

    // Clear existing content
    grid.innerHTML = '';

    if (businesses.length === 0) {
        // Show no results message
        grid.style.display = 'none';
        noResults.style.display = 'block';
    } else {
        // Show business cards
        grid.style.display = 'grid';
        noResults.style.display = 'none';

        businesses.forEach(business => {
            const card = createBusinessCard(business);
            grid.appendChild(card);
        });
    }
}

// ===== UPDATE RESULTS COUNT =====
function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        const plural = count !== 1 ? 'es' : '';
        resultsCount.textContent = `Showing ${count} business${plural}`;
    }
}

// ===== CREATE BUSINESS CARD (same as in script.js but needed here too) =====
function createBusinessCard(business) {
    const card = document.createElement('div');
    card.className = 'business-card';
    
    card.innerHTML = `
        <img src="${business.image}" alt="${business.name}" class="business-image">
        <div class="business-content">
            <div class="business-header">
                <h3 class="business-name">${business.name}</h3>
                <span class="business-category">${business.category}</span>
            </div>
            <p class="business-description">${business.description}</p>
            <div class="business-rating">
                <svg class="star-icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span class="rating-value">${business.rating}</span>
            </div>
            <div class="business-info">
                <div class="business-info-item">
                    <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${business.address}
                </div>
                <div class="business-info-item">
                    <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    ${business.phone}
                </div>
                <div class="business-info-item">
                    <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                    ${business.email}
                </div>
                <div class="business-info-item">
                    <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                    ${business.website}
                </div>
            </div>
        </div>
    `;
    
    return card;
}

