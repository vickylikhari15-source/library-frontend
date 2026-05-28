// Dashboard Analytics

let studentChart = null;
let categoryChart = null;

// Load dashboard statistics
function loadDashboardStats() {
    const stats = dataManager.getDashboardStats();
    
    document.getElementById('total-students-stat') && (document.getElementById('total-students-stat').textContent = stats.totalStudents);
    document.getElementById('total-books-stat') && (document.getElementById('total-books-stat').textContent = stats.totalBooks);
    document.getElementById('borrowed-stat') && (document.getElementById('borrowed-stat').textContent = stats.borrowedBooks);
    document.getElementById('active-memberships-stat') && (document.getElementById('active-memberships-stat').textContent = stats.activeMemberships);
    
    // Also update home page stats if present
    document.getElementById('total-students-count') && (document.getElementById('total-students-count').textContent = stats.totalStudents);
    document.getElementById('total-books-count') && (document.getElementById('total-books-count').textContent = stats.totalBooks);
    document.getElementById('borrowed-count') && (document.getElementById('borrowed-count').textContent = stats.borrowedBooks);
}

// Initialize charts
function initCharts() {
    // Student enrollment chart
    const studentCtx = document.getElementById('studentChart')?.getContext('2d');
    if (studentCtx) {
        if (studentChart) studentChart.destroy();
        studentChart = new Chart(studentCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'New Students',
                    data: [12, 19, 15, 17, 22, 25, 30, 28, 35, 42, 38, 45],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }

    // Category distribution chart
    const categoryCtx = document.getElementById('categoryChart')?.getContext('2d');
    if (categoryCtx) {
        const categories = dataManager.getCategories ? dataManager.getCategories() : 
            [{ name: 'Fiction', count: 15 }, { name: 'Non-Fiction', count: 12 }, { name: 'Technology', count: 20 }, { name: 'Science', count: 18 }, { name: 'History', count: 10 }, { name: 'Biography', count: 8 }];
        
        if (categoryChart) categoryChart.destroy();
        categoryChart = new Chart(categoryCtx, {
            type: 'doughnut',
            data: {
                labels: categories.map(c => c.name),
                datasets: [{
                    data: categories.map(c => c.count),
                    backgroundColor: ['#667eea', '#764ba2', '#f59e0b', '#10b981', '#ef4444', '#3b82f6'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Load recent activities
function loadRecentActivities() {
    const activities = dataManager.getActivities();
    const container = document.getElementById('recent-activities-list');
    if (!container) return;

    if (activities.length === 0) {
        container.innerHTML = '<p class="text-muted text-center py-3">No recent activities</p>';
        return;
    }

    container.innerHTML = activities.slice(0, 10).map(activity => `
        <div class="activity-item d-flex align-items-center mb-3 pb-2 border-bottom">
            <div class="activity-icon me-3">
                <i class="fas fa-${getActivityIcon(activity.type)} fa-lg text-${getActivityColor(activity.type)}"></i>
            </div>
            <div class="activity-content flex-grow-1">
                <p class="mb-0">${activity.description}</p>
                <small class="text-muted">${formatTimeAgo(activity.timestamp)}</small>
            </div>
        </div>
    `).join('');
}

function getActivityIcon(type) {
    const icons = {
        register: 'user-plus',
        borrow: 'hand-holding',
        return: 'undo-alt',
        update: 'edit',
        delete: 'trash',
        info: 'info-circle'
    };
    return icons[type] || 'bell';
}

function getActivityColor(type) {
    const colors = {
        register: 'success',
        borrow: 'warning',
        return: 'info',
        update: 'primary',
        delete: 'danger',
        info: 'secondary'
    };
    return colors[type] || 'secondary';
}

function formatTimeAgo(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
}

// Load popular books
function loadPopularBooks() {
    const books = dataManager.getBooks();
    const container = document.getElementById('popular-books-list');
    if (!container) return;

    const popularBooks = [...books].sort((a, b) => b.rating - a.rating).slice(0, 5);
    
    container.innerHTML = popularBooks.map(book => `
        <div class="popular-book-item d-flex align-items-center mb-3 pb-2 border-bottom">
            <img src="${book.cover}" class="rounded me-3" style="width: 50px; height: 50px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/50'">
            <div class="flex-grow-1">
                <h6 class="mb-0">${book.title}</h6>
                <small class="text-muted">by ${book.author}</small>
            </div>
            <div class="rating">
                ${generateStarRatingSmall(book.rating)}
                <small class="text-muted ms-1">(${book.rating})</small>
            </div>
        </div>
    `).join('');
}

function generateStarRatingSmall(rating) {
    const fullStars = Math.floor(rating);
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-warning fa-sm"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star text-warning fa-sm"></i>';
    }
    return stars;
}

// Load borrowing history
function loadBorrowingHistory() {
    const borrowed = dataManager.getBorrowedBooks();
    const tbody = document.getElementById('borrowing-history-body');
    if (!tbody) return;

    if (borrowed.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center py-3">No borrowing history</td></tr>';
        return;
    }

    tbody.innerHTML = borrowed.slice(0, 10).map(record => `
        <tr>
            <td>${record.studentName}</td>
            <td>${record.bookTitle}</td>
            <td>${new Date(record.borrowDate).toLocaleDateString()}</td>
            <td>${new Date(record.dueDate).toLocaleDateString()}</td>
            <td><span class="badge ${record.status === 'Borrowed' ? 'bg-warning' : 'bg-success'}">${record.status}</span></td>
        </tr>
    `).join('');
}

// Dashboard sidebar navigation
function initDashboardNavigation() {
    const navItems = document.querySelectorAll('[data-section]');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const section = item.getAttribute('data-section');
            // Scroll to charts section for now
            document.querySelector('.row.g-4.mb-4').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('dashboard-stats')) {
        loadDashboardStats();
        initCharts();
        loadRecentActivities();
        loadPopularBooks();
        loadBorrowingHistory();
        initDashboardNavigation();
    }
});