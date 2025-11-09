// Load user info in dashboard
function loadUserInfo() {
    const userEmail = localStorage.getItem('userEmail');
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const currentUser = users.find(user => user.email === userEmail);
    
    if (currentUser) {
        document.getElementById('dashboardUserName').textContent = 
            `${currentUser.firstName} ${currentUser.lastName}`;
        document.getElementById('dashboardUserEmail').textContent = currentUser.email;
        
        const roleElement = document.getElementById('dashboardUserRole');
        roleElement.textContent = 
            currentUser.userType.charAt(0).toUpperCase() + currentUser.userType.slice(1);
        
        // Add role-specific class for styling
        roleElement.className = `user-role role-${currentUser.userType}`;
        
        // Load role-specific dashboard content
        loadRoleSpecificContent(currentUser.userType);
    }
}

function loadRoleSpecificContent(userType) {
    const header = document.querySelector('.content-header h1');
    
    switch(userType) {
        case 'contractor':
            header.textContent = 'Contractor Dashboard';
            // Load contractor-specific widgets
            break;
        case 'employee':
            header.textContent = 'Employee Dashboard';
            // Load employee-specific widgets
            break;
        case 'customer':
            header.textContent = 'Customer Dashboard';
            // Load customer-specific widgets
            break;
    }
}

// Dashboard logout functionality
document.getElementById('dashboardLogout').addEventListener('click', function(e) {
    e.preventDefault();
    logoutUser();
});

function logoutUser() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    window.location.href = 'login.html';
}

// Call this function when dashboard loads
document.addEventListener('DOMContentLoaded', function() {
    loadUserInfo();
});