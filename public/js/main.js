/**
 * Main JavaScript File
 * Global functions and utilities
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize tooltips
    initializeTooltips();
    
    // Setup navigation
    setupNavigation();
    
    // Setup forms
    setupForms();

    // Update cart count badge if authenticated
    initializeCartCount();
}

/**
 * Initialize Bootstrap tooltips
 */
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

/**
 * Setup navigation active states
 */
function setupNavigation() {
    const currentLocation = location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.parentElement.classList.add('active');
        }
    });
}

/**
 * Initialize cart count badge
 */
async function initializeCartCount() {
    try {
        if (!isAuthenticated || !isAuthenticated()) return;

        const response = await apiCall('/api/cart', 'GET', null, true);
        if (!response || response.status !== 'success' || !response.data) return;

        const items = response.data.items || [];
        const totalCount = items.reduce((sum, item) => sum + (parseInt(item.quantity, 10) || 0), 0);

        const badges = document.querySelectorAll('.cart-count');
        badges.forEach(el => {
            if (totalCount > 0) {
                el.textContent = totalCount;
                el.style.display = 'inline-block';
            } else {
                el.style.display = 'none';
            }
        });
    } catch (e) {
        console.error('Error initializing cart count:', e);
    }
}

/**
 * Setup form validations
 */
function setupForms() {
    const forms = document.querySelectorAll('.needs-validation');
    
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
}

/**
 * Show loading spinner
 */
function showLoader(message = 'Loading...') {
    const loader = document.createElement('div');
    loader.className = 'spinner position-fixed top-50 start-50 translate-middle';
    loader.id = 'loader';
    document.body.appendChild(loader);
}

/**
 * Hide loading spinner
 */
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.remove();
    }
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x`;
    alertDiv.style.zIndex = '9999';
    alertDiv.style.marginTop = '20px';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

/**
 * Fetch API helper
 */
async function apiCall(endpoint, method = 'GET', data = null, includeToken = false) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (includeToken) {
        const token = localStorage.getItem('authToken');
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }
    }

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(endpoint, options);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.message || 'An error occurred');
        }
        
        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

/**
 * Format currency
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

/**
 * Format date
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

/**
 * Validate email
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Validate phone
 */
function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

/**
 * Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

/**
 * Format file size
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    return !!localStorage.getItem('authToken');
}

/**
 * Get auth token
 */
function getAuthToken() {
    return localStorage.getItem('authToken');
}

/**
 * Set auth token
 */
function setAuthToken(token) {
    localStorage.setItem('authToken', token);
}

/**
 * Clear auth
 */
function clearAuth() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
}

/**
 * Export functions
 */
window.ecomApp = {
    apiCall,
    showLoader,
    hideLoader,
    showNotification,
    formatCurrency,
    formatDate,
    validateEmail,
    validatePhone,
    debounce,
    formatFileSize,
    isAuthenticated,
    getAuthToken,
    setAuthToken,
    clearAuth
};
