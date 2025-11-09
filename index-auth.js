// Index-specific authentication display
document.addEventListener('DOMContentLoaded', function() {
    checkAndDisplayLoginStatus();
    setupIndexAuthFunctionality();
});

function checkAndDisplayLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const loginStatusBar = document.getElementById('loginStatusBar');
    const loginPrompt = document.getElementById('loginPrompt');
    
    if (isLoggedIn) {
        // User is logged in - show welcome bar, hide login prompt
        displayUserWelcome();
        if (loginStatusBar) loginStatusBar.style.display = 'block';
        if (loginPrompt) loginPrompt.style.display = 'none';
    } else {
        // User is not logged in - show login prompt, hide welcome bar
        if (loginStatusBar) loginStatusBar.style.display = 'none';
        if (loginPrompt) loginPrompt.style.display = 'block';
    }
}

function displayUserWelcome() {
    const userEmail = localStorage.getItem('userEmail');
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const currentUser = users.find(user => user.email === userEmail);
    
    const welcomeUserName = document.getElementById('welcomeUserName');
    if (welcomeUserName && currentUser) {
        welcomeUserName.textContent = currentUser.firstName;
    }
}

function setupIndexAuthFunctionality() {
    // Logout button functionality
    const logoutButtons = document.querySelectorAll('.logout-btn');
    logoutButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
        });
    });
    
    // Quick login functionality for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
            if (!isLoggedIn) {
                // Show quick login modal
                showQuickLoginModal();
            }
        });
    });
    
    // "Get a Free Quote" button protection
    const quoteButton = document.querySelector('.hero .btn');
    if (quoteButton) {
        quoteButton.addEventListener('click', function(e) {
            const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
            if (!isLoggedIn) {
                e.preventDefault();
                showQuickLoginModal('Please login to get a free quote');
            }
        });
    }
    
    // Emergency call button - keep it accessible
    const emergencyButton = document.querySelector('.btn-emergency');
    if (emergencyButton) {
        emergencyButton.addEventListener('click', function(e) {
            // Allow emergency calls without login
            return true;
        });
    }
}

function showQuickLoginModal(message = 'Please login to access this feature') {
    // Create modal if it doesn't exist
    let modal = document.getElementById('quickLoginModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'quickLoginModal';
        modal.className = 'quick-login-modal';
        modal.innerHTML = `
            <div class="quick-login-content">
                <button class="quick-login-close">
                    <i class="fas fa-times"></i>
                </button>
                <div class="quick-login-header">
                    <h3>Login Required</h3>
                    <p>${message}</p>
                </div>
                <form class="quick-login-form" id="quickLoginForm">
                    <div class="form-group">
                        <label for="quickEmail">Email Address</label>
                        <input type="email" id="quickEmail" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="quickPassword">Password</label>
                        <input type="password" id="quickPassword" name="password" required>
                    </div>
                    <div class="quick-login-options">
                        <label class="checkbox-label">
                            <input type="checkbox" name="remember">
                            <span class="checkmark"></span>
                            Remember me
                        </label>
                        <a href="forgot-password.html" class="forgot-password">Forgot Password?</a>
                    </div>
                    <button type="submit" class="btn btn-auth" style="width: 100%;">
                        Sign In
                    </button>
                </form>
                <div class="quick-login-links">
                    <p>Don't have an account? <a href="login.html?tab=register">Register here</a></p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Add modal functionality
        setupQuickLoginModal();
    }
    
    // Show modal
    modal.style.display = 'flex';
}

function setupQuickLoginModal() {
    const modal = document.getElementById('quickLoginModal');
    const closeBtn = modal.querySelector('.quick-login-close');
    const form = modal.querySelector('#quickLoginForm');
    
    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('quickEmail').value;
        const password = document.getElementById('quickPassword').value;
        
        quickLoginUser(email, password);
    });
}

function quickLoginUser(email, password) {
    const submitBtn = document.querySelector('#quickLoginForm .btn-auth');
    const originalText = submitBtn.innerHTML;
    
    // Show loading
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // For demo, accept any credentials
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        
        // Update UI
        checkAndDisplayLoginStatus();
        
        // Close modal
        const modal = document.getElementById('quickLoginModal');
        modal.style.display = 'none';
        
        // Show success message
        showQuickNotification('Login successful!', 'success');
        
        // Reset form
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        document.getElementById('quickLoginForm').reset();
        
    }, 1500);
}

function showQuickNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `quick-notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? 'var(--success)' : 'var(--info)'};
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        box-shadow: var(--box-shadow);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

function logoutUser() {
    // Clear session
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    
    // Update UI
    checkAndDisplayLoginStatus();
    
    // Show notification
    showQuickNotification('You have been logged out successfully.', 'info');
}