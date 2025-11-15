/**
 * Admin Dashboard JavaScript
 */

let authToken = '';
let currentProductId = null;
let currentServiceId = null;
let currentUserId = null;

// Wait for Bootstrap to load
function waitForBootstrap(callback, attempts = 0) {
    if (typeof bootstrap !== 'undefined') {
        console.log('✅ Bootstrap loaded');
        callback();
    } else if (attempts < 20) {
        console.log('⏳ Waiting for Bootstrap... attempt', attempts + 1);
        setTimeout(() => waitForBootstrap(callback, attempts + 1), 100);
    } else {
        console.error('❌ Bootstrap failed to load after 2 seconds');
    }
}

/**
 * Setup delegated actions for users (edit/delete) - CSP safe
 */
function setupUserTableActions() {
    const tbody = document.querySelector('#usersTable tbody');
    if (!tbody) return;

    tbody.addEventListener('click', function(e) {
        const editBtn = e.target.closest('.edit-user');
        const deleteBtn = e.target.closest('.delete-user');

        if (editBtn) {
            const id = editBtn.getAttribute('data-id');
            if (id) editUser(parseInt(id, 10));
        } else if (deleteBtn) {
            const id = deleteBtn.getAttribute('data-id');
            if (id) deleteUser(parseInt(id, 10));
        }
    });
}

/**
 * Setup delegated actions for contacts (view/delete) - CSP safe
 */
function setupContactTableActions() {
    const tbody = document.querySelector('#contactsTable tbody');
    if (!tbody) return;

    tbody.addEventListener('click', function(e) {
        const viewBtn = e.target.closest('.view-contact');
        const deleteBtn = e.target.closest('.delete-contact');

        if (viewBtn) {
            const id = viewBtn.getAttribute('data-id');
            if (id) viewContact(parseInt(id, 10));
        } else if (deleteBtn) {
            const id = deleteBtn.getAttribute('data-id');
            if (id) deleteContact(parseInt(id, 10));
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    waitForBootstrap(() => {
        initializeAdmin();
    });
});

function initializeAdmin() {
    // Check authentication
    const token = localStorage.getItem('authToken');
    if (!token) {
        window.location.href = '/login';
        return;
    }
    
    authToken = token;
    
    // Set current user
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    document.getElementById('currentUser').textContent = user.firstname || 'Admin';
    
    // Setup event listeners
    setupSidebarNavigation();
    setupProductForm();
    setupProductTableActions();
    setupServiceForm();
    setupServiceTableActions();
    setupUserForm();
    setupUserTableActions();
    setupContactTableActions();
    setupMediaUpload();
    setupLogout();
    
    // Load initial data
    loadDashboardStats();
}

/**
 * Setup sidebar navigation
 */
function setupSidebarNavigation() {
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            
            // Remove active from all
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');
            
            // Hide all sections
            document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
            
            // Show selected section
            if (section === 'dashboard') {
                document.getElementById('dashboard-section').style.display = 'block';
                loadDashboardStats();
            } else if (section === 'products') {
                document.getElementById('products-section').style.display = 'block';
                loadProducts();
            } else if (section === 'services') {
                document.getElementById('services-section').style.display = 'block';
                loadServices();
            } else if (section === 'users') {
                document.getElementById('users-section').style.display = 'block';
                loadUsers();
            } else if (section === 'contacts') {
                document.getElementById('contacts-section').style.display = 'block';
                loadContacts();
            } else if (section === 'media') {
                document.getElementById('media-section').style.display = 'block';
                loadMedia();
            }
        });
    });
}

/**
 * Setup delegated actions for services (edit/delete) - CSP safe
 */
function setupServiceTableActions() {
    const tbody = document.querySelector('#servicesTable tbody');
    if (!tbody) return;

    tbody.addEventListener('click', function(e) {
        const editBtn = e.target.closest('.edit-service');
        const deleteBtn = e.target.closest('.delete-service');

        if (editBtn) {
            const id = editBtn.getAttribute('data-id');
            if (id) editService(parseInt(id, 10));
        } else if (deleteBtn) {
            const id = deleteBtn.getAttribute('data-id');
            if (id) deleteService(parseInt(id, 10));
        }
    });
}

/**
 * Load dashboard statistics
 */
async function loadDashboardStats() {
    try {
        const products = await apiCall('/api/products?limit=1', 'GET', null, true);
        const services = await apiCall('/api/services?limit=1', 'GET', null, true);
        const users = await apiCall('/api/users?limit=1', 'GET', null, true);
        const contacts = await apiCall('/api/contacts?limit=1', 'GET', null, true);
        
        document.getElementById('totalProducts').textContent = products.data.total || 0;
        document.getElementById('totalServices').textContent = services.data.total || 0;
        document.getElementById('totalUsers').textContent = users.data.total || 0;
        document.getElementById('totalMessages').textContent = contacts.data.total || 0;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

/**
 * Load Products
 */
async function loadProducts() {
    try {
        const response = await apiCall('/api/products?limit=100', 'GET', null, true);
        const tbody = document.querySelector('#productsTable tbody');
        tbody.innerHTML = '';
        
        response.data.data.forEach(product => {
            const row = `
                <tr>
                    <td>${product.id}</td>
                    <td>${product.name}</td>
                    <td>${product.category || '-'}</td>
                    <td>$${product.price}</td>
                    <td>${product.stock}</td>
                    <td><span class="badge bg-${product.is_active ? 'success' : 'danger'}">${product.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                        <button class="btn btn-sm btn-primary edit-product" data-id="${product.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger delete-product" data-id="${product.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error loading products:', error);
        alert('Error loading products');
    }
}

/**
 * Setup delegated click handlers for product actions (CSP-safe)
 */
function setupProductTableActions() {
    const tbody = document.querySelector('#productsTable tbody');
    if (!tbody) return;

    tbody.addEventListener('click', function(e) {
        const editBtn = e.target.closest('.edit-product');
        const deleteBtn = e.target.closest('.delete-product');

        if (editBtn) {
            const id = editBtn.getAttribute('data-id');
            if (id) {
                editProduct(parseInt(id, 10));
            }
        } else if (deleteBtn) {
            const id = deleteBtn.getAttribute('data-id');
            if (id) {
                deleteProduct(parseInt(id, 10));
            }
        }
    });
}

/**
 * Setup product form
 */
function setupProductForm() {
    const addBtn = document.getElementById('addProductBtn');
    if (!addBtn) {
        console.error('❌ Add Product button not found');
        return;
    }
    
    addBtn.addEventListener('click', function() {
        currentProductId = null;
        document.getElementById('productForm').reset();
        document.getElementById('productModalTitle').textContent = 'Add Product';
        new bootstrap.Modal(document.getElementById('productModal')).show();
    });
    
    document.getElementById('productForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const method = currentProductId ? 'PUT' : 'POST';
        const endpoint = currentProductId ? `/api/products/${currentProductId}` : '/api/products';
        
        try {
            const response = await fetch(endpoint, {
                method: method,
                headers: {
                    'Authorization': `Bearer ${authToken}`
                },
                body: formData
            });
            
            const result = await response.json();
            if (result.status === 'success') {
                alert('Product saved successfully!');
                bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
                loadProducts();
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error saving product');
        }
    });
}

/**
 * Edit product
 */
async function editProduct(id) {
    try {
        const response = await apiCall(`/api/products/${id}`, 'GET', null, true);
        const product = response.data;
        
        currentProductId = id;
        document.getElementById('productModalTitle').textContent = 'Edit Product';
        document.getElementById('productId').value = id;
        document.querySelector('#productForm input[name="name"]').value = product.name;
        document.querySelector('#productForm textarea[name="description"]').value = product.description;
        document.querySelector('#productForm input[name="category"]').value = product.category || '';
        document.querySelector('#productForm input[name="price"]').value = product.price;
        document.querySelector('#productForm input[name="stock"]').value = product.stock;
        
        new bootstrap.Modal(document.getElementById('productModal')).show();
    } catch (error) {
        console.error('Error:', error);
        alert('Error loading product');
    }
}

/**
 * Delete product
 */
async function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
        const response = await apiCall(`/api/products/${id}`, 'DELETE', null, true);
        if (response.status === 'success') {
            alert('Product deleted successfully!');
            loadProducts();
        } else {
            alert('Error: ' + response.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting product');
    }
}

/**
 * Load Services
 */
async function loadServices() {
    try {
        const response = await apiCall('/api/services?limit=100', 'GET', null, true);
        const tbody = document.querySelector('#servicesTable tbody');
        tbody.innerHTML = '';
        
        response.data.data.forEach(service => {
            const row = `
                <tr>
                    <td>${service.id}</td>
                    <td>${service.name}</td>
                    <td>${service.price ? '$' + service.price : '-'}</td>
                    <td><span class="badge bg-${service.is_active ? 'success' : 'danger'}">${service.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                        <button class="btn btn-sm btn-primary edit-service" data-id="${service.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger delete-service" data-id="${service.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error loading services:', error);
        alert('Error loading services');
    }
}

/**
 * Setup service form
 */
function setupServiceForm() {
    const addBtn = document.getElementById('addServiceBtn');
    if (!addBtn) {
        console.error('❌ Add Service button not found');
        return;
    }
    addBtn.addEventListener('click', function() {
        currentServiceId = null;
        document.getElementById('serviceForm').reset();
        new bootstrap.Modal(document.getElementById('serviceModal')).show();
    });
    
    document.getElementById('serviceForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const data = {
            name: document.querySelector('#serviceForm input[name="title"]').value,
            description: document.querySelector('#serviceForm textarea[name="description"]').value,
            icon: document.querySelector('#serviceForm input[name="icon"]').value,
            price: document.querySelector('#serviceForm input[name="price"]').value
        };
        
        const method = currentServiceId ? 'PUT' : 'POST';
        const endpoint = currentServiceId ? `/api/services/${currentServiceId}` : '/api/services';
        
        try {
            const response = await apiCall(endpoint, method, data, true);
            if (response.status === 'success') {
                alert('Service saved successfully!');
                bootstrap.Modal.getInstance(document.getElementById('serviceModal')).hide();
                loadServices();
            } else {
                alert('Error: ' + response.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error saving service');
        }
    });
}

/**
 * Edit service
 */
async function editService(id) {
    try {
        const response = await apiCall(`/api/services/${id}`, 'GET', null, true);
        const service = response.data;
        
        currentServiceId = id;
        document.querySelector('#serviceForm input[name="title"]').value = service.name;
        document.querySelector('#serviceForm textarea[name="description"]').value = service.description;
        document.querySelector('#serviceForm input[name="icon"]').value = service.icon || '';
        document.querySelector('#serviceForm input[name="price"]').value = service.price || '';
        
        new bootstrap.Modal(document.getElementById('serviceModal')).show();
    } catch (error) {
        console.error('Error:', error);
        alert('Error loading service');
    }
}

/**
 * Delete service
 */
async function deleteService(id) {
    if (!confirm('Are you sure you want to delete this service?')) return;
    
    try {
        const response = await apiCall(`/api/services/${id}`, 'DELETE', null, true);
        if (response.status === 'success') {
            alert('Service deleted successfully!');
            loadServices();
        } else {
            alert('Error: ' + response.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting service');
    }
}

/**
 * Load Users
 */
async function loadUsers() {
    try {
        const response = await apiCall('/api/users?limit=100', 'GET', null, true);
        const tbody = document.querySelector('#usersTable tbody');
        tbody.innerHTML = '';
        
        response.data.data.forEach(user => {
            const row = `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.firstname} ${user.lastname}</td>
                    <td>${user.email}</td>
                    <td><span class="badge bg-info">${user.role}</span></td>
                    <td><span class="badge bg-${user.is_active ? 'success' : 'danger'}">${user.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                        <button class="btn btn-sm btn-primary edit-user" data-id="${user.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger delete-user" data-id="${user.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error loading users:', error);
        alert('Error loading users');
    }
}

/**
 * Setup user form
 */
function setupUserForm() {
    const addBtn = document.getElementById('addUserBtn');
    if (!addBtn) {
        console.error('❌ Add User button not found');
        return;
    }
    addBtn.addEventListener('click', function() {
        currentUserId = null;
        document.getElementById('userForm').reset();
        new bootstrap.Modal(document.getElementById('userModal')).show();
    });
    
    document.getElementById('userForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const data = {
            firstname: document.querySelector('#userForm input[name="firstname"]').value,
            lastname: document.querySelector('#userForm input[name="lastname"]').value,
            email: document.querySelector('#userForm input[name="email"]').value,
            phone: document.querySelector('#userForm input[name="phone"]').value,
            role: document.querySelector('#userForm select[name="role"]').value
        };
        
        const method = currentUserId ? 'PUT' : 'POST';
        const endpoint = currentUserId ? `/api/users/${currentUserId}` : '/api/auth/register';
        
        try {
            const response = await apiCall(endpoint, method, data, true);
            if (response.status === 'success') {
                alert('User saved successfully!');
                bootstrap.Modal.getInstance(document.getElementById('userModal')).hide();
                loadUsers();
            } else {
                alert('Error: ' + response.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error saving user');
        }
    });
}

/**
 * Edit user
 */
async function editUser(id) {
    try {
        const response = await apiCall(`/api/users/${id}`, 'GET', null, true);
        const user = response.data;
        
        currentUserId = id;
        document.querySelector('#userForm input[name="firstname"]').value = user.firstname;
        document.querySelector('#userForm input[name="lastname"]').value = user.lastname;
        document.querySelector('#userForm input[name="email"]').value = user.email;
        document.querySelector('#userForm input[name="phone"]').value = user.phone || '';
        document.querySelector('#userForm select[name="role"]').value = user.role;
        
        new bootstrap.Modal(document.getElementById('userModal')).show();
    } catch (error) {
        console.error('Error:', error);
        alert('Error loading user');
    }
}

/**
 * Delete user
 */
async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
        const response = await apiCall(`/api/users/${id}`, 'DELETE', null, true);
        if (response.status === 'success') {
            alert('User deleted successfully!');
            loadUsers();
        } else {
            alert('Error: ' + response.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting user');
    }
}

/**
 * Load Contacts
 */
async function loadContacts() {
    try {
        const response = await apiCall('/api/contacts?limit=100', 'GET', null, true);
        const tbody = document.querySelector('#contactsTable tbody');
        tbody.innerHTML = '';
        
        response.data.data.forEach(contact => {
            const row = `
                <tr>
                    <td>${contact.id}</td>
                    <td>${contact.firstname} ${contact.lastname}</td>
                    <td>${contact.email}</td>
                    <td>${contact.subject}</td>
                    <td>${new Date(contact.created_at).toLocaleDateString()}</td>
                    <td><span class="badge bg-${contact.is_read ? 'success' : 'warning'}">${contact.is_read ? 'Read' : 'Unread'}</span></td>
                    <td>
                        <button class="btn btn-sm btn-info view-contact" data-id="${contact.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-danger delete-contact" data-id="${contact.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error('Error loading contacts:', error);
        alert('Error loading contacts');
    }
}

/**
 * View contact
 */
async function viewContact(id) {
    try {
        const response = await apiCall(`/api/contacts/${id}`, 'GET', null, true);
        const contact = response.data;
        
        alert(`
From: ${contact.firstname} ${contact.lastname}
Email: ${contact.email}
Phone: ${contact.phone || '-'}
Subject: ${contact.subject}

Message:
${contact.message}
        `);
        
        if (!contact.is_read) {
            await apiCall(`/api/contacts/${id}/read`, 'PUT', {}, true);
            loadContacts();
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error loading contact');
    }
}

/**
 * Delete contact
 */
async function deleteContact(id) {
    if (!confirm('Are you sure you want to delete this message?')) return;
    
    try {
        const response = await apiCall(`/api/contacts/${id}`, 'DELETE', null, true);
        if (response.status === 'success') {
            alert('Message deleted successfully!');
            loadContacts();
        } else {
            alert('Error: ' + response.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting message');
    }
}

/**
 * Load Media
 */
async function loadMedia() {
    const mediaGrid = document.getElementById('mediaGrid');
    mediaGrid.innerHTML = '<p class="col-12">Media files are stored and managed from uploads folder.</p>';
}

/**
 * Setup media upload
 */
function setupMediaUpload() {
    const uploadBtn = document.getElementById('uploadMediaBtn');
    if (!uploadBtn) {
        console.error('❌ Upload Media button not found');
        return;
    }
    uploadBtn.addEventListener('click', function() {
        document.getElementById('mediaForm').reset();
        new bootstrap.Modal(document.getElementById('mediaModal')).show();
    });
    
    document.getElementById('mediaForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const file = document.querySelector('#mediaForm input[name="file"]').files[0];
        if (!file) return;
        
        const formData = new FormData();
        formData.append('file', file);
        
        try {
            const response = await fetch('/api/media/upload', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${authToken}`
                },
                body: formData
            });
            
            const result = await response.json();
            if (result.status === 'success') {
                alert('Image uploaded successfully!');
                bootstrap.Modal.getInstance(document.getElementById('mediaModal')).hide();
                loadMedia();
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error uploading image');
        }
    });
}

/**
 * Setup logout
 */
function setupLogout() {
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('currentUser');
            window.location.href = '/';
        }
    });
}

/**
 * API Call Helper
 */
async function apiCall(endpoint, method = 'GET', data = null, includeToken = false) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (includeToken) {
        options.headers['Authorization'] = `Bearer ${authToken}`;
    }

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(endpoint, options);
    return await response.json();
}
