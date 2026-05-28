// Search Functionality

let searchTimeout = null;

// Initialize global search
function initGlobalSearch() {
    const searchInputs = ['global-search', 'home-search', 'mobile-search'];
    
    searchInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', debounce((e) => {
                performGlobalSearch(e.target.value);
            }, 300));
            
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    performGlobalSearch(e.target.value, true);
                }
            });
        }
    });
}

function performGlobalSearch(query, redirect = false) {
    if (!query || query.length < 2) {
        const resultsContainer = document.getElementById('live-search-results');
        if (resultsContainer) resultsContainer.innerHTML = '';
        return;
    }
    
    const students = dataManager.getStudents();
    const books = dataManager.getBooks();
    const authors = getUniqueAuthors();
    const categories = getCategories();
    
    const results = {
        students: students.filter(s => 
            s.name.toLowerCase().includes(query.toLowerCase()) ||
            s.id.toLowerCase().includes(query.toLowerCase()) ||
            s.email.toLowerCase().includes(query.toLowerCase())
        ),
        books: books.filter(b => 
            b.title.toLowerCase().includes(query.toLowerCase()) ||
            b.author.toLowerCase().includes(query.toLowerCase()) ||
            b.isbn?.toLowerCase().includes(query.toLowerCase())
        ),
        authors: authors.filter(a => a.toLowerCase().includes(query.toLowerCase())),
        categories: categories.filter(c => c.toLowerCase().includes(query.toLowerCase()))
    };
    
    if (redirect) {
        // Store results in sessionStorage and redirect
        sessionStorage.setItem('searchResults', JSON.stringify(results));
        sessionStorage.setItem('searchQuery', query);
        window.location.href = 'search-results.html';
    } else {
        displayLiveResults(results, query);
    }
}

function getUniqueAuthors() {
    const books = dataManager.getBooks();
    return [...new Set(books.map(b => b.author))];
}

function getCategories() {
    const categories = dataManager.getCategories ? dataManager.getCategories() : 
        [{ name: 'Fiction' }, { name: 'Non-Fiction' }, { name: 'Technology' }, { name: 'Science' }, { name: 'History' }];
    return categories.map(c => c.name);
}

function displayLiveResults(results, query) {
    const container = document.getElementById('live-search-results');
    if (!container) return;
    
    const totalResults = results.students.length + results.books.length + results.authors.length + results.categories.length;
    
    if (totalResults === 0) {
        container.innerHTML = `
            <div class="alert alert-info mt-2">
                <i class="fas fa-info-circle me-2"></i>
                No results found for "${query}"
            </div>
        `;
        return;
    }
    
    let html = `<div class="search-results-dropdown card shadow-sm mt-2"><div class="card-body p-0">`;
    
    // Books results
    if (results.books.length > 0) {
        html += `
            <div class="p-3 border-bottom">
                <h6 class="mb-2"><i class="fas fa-book text-primary me-2"></i>Books (${results.books.length})</h6>
                ${results.books.slice(0, 5).map(book => `
                    <a href="book-details.html?id=${book.id}" class="search-result-item d-block p-2 rounded text-decoration-none">
                        <div class="d-flex align-items-center">
                            <img src="${book.cover}" class="rounded me-2" style="width: 40px; height: 40px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/40'">
                            <div>
                                <strong>${highlightText(book.title, query)}</strong>
                                <small class="text-muted d-block">by ${highlightText(book.author, query)}</small>
                            </div>
                        </div>
                    </a>
                `).join('')}
                ${results.books.length > 5 ? `<div class="text-center mt-2"><small class="text-muted">+${results.books.length - 5} more</small></div>` : ''}
            </div>
        `;
    }
    
    // Students results
    if (results.students.length > 0) {
        html += `
            <div class="p-3 border-bottom">
                <h6 class="mb-2"><i class="fas fa-users text-success me-2"></i>Students (${results.students.length})</h6>
                ${results.students.slice(0, 5).map(student => `
                    <a href="student-details.html?id=${student.id}" class="search-result-item d-block p-2 rounded text-decoration-none">
                        <div class="d-flex align-items-center">
                            <img src="${student.profileImage}" class="rounded-circle me-2" style="width: 40px; height: 40px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/40'">
                            <div>
                                <strong>${highlightText(student.name, query)}</strong>
                                <small class="text-muted d-block">${student.id} | ${student.course}</small>
                            </div>
                        </div>
                    </a>
                `).join('')}
            </div>
        `;
    }
    
    // Authors results
    if (results.authors.length > 0) {
        html += `
            <div class="p-3 border-bottom">
                <h6 class="mb-2"><i class="fas fa-user-edit text-warning me-2"></i>Authors (${results.authors.length})</h6>
                ${results.authors.slice(0, 5).map(author => `
                    <a href="search-results.html?author=${encodeURIComponent(author)}" class="search-result-item d-block p-2 rounded text-decoration-none">
                        <strong>${highlightText(author, query)}</strong>
                    </a>
                `).join('')}
            </div>
        `;
    }
    
    // View all link
    html += `
        <div class="p-3 text-center">
            <a href="search-results.html?q=${encodeURIComponent(query)}" class="text-decoration-none">
                <i class="fas fa-search me-1"></i>View all ${totalResults} results
            </a>
        </div>
    `;
    
    html += `</div></div>`;
    container.innerHTML = html;
}

function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark class="search-highlight">$1</mark>');
}

// Search results page
function displaySearchResults() {
    const results = JSON.parse(sessionStorage.getItem('searchResults'));
    const query = sessionStorage.getItem('searchQuery');
    const urlParams = new URLSearchParams(window.location.search);
    const urlQuery = urlParams.get('q');
    
    const searchTerm = urlQuery || query;
    
    if (!results && urlQuery) {
        // Perform search based on URL param
        performFullSearch(urlQuery);
        return;
    }
    
    if (!results) {
        document.getElementById('search-results-content').innerHTML = '<div class="alert alert-info">No search results to display</div>';
        return;
    }
    
    document.getElementById('search-query').textContent = searchTerm;
    document.getElementById('results-count').textContent = 
        results.students.length + results.books.length + results.authors.length + results.categories.length;
    
    let html = '';
    
    // Books section
    if (results.books.length > 0) {
        html += `
            <div class="mb-5">
                <h3 class="mb-3"><i class="fas fa-book text-primary me-2"></i>Books (${results.books.length})</h3>
                <div class="row g-4">
                    ${results.books.map(book => `
                        <div class="col-md-6 col-lg-4">
                            <div class="book-card">
                                <img src="${book.cover}" class="card-img-top" style="height: 200px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/300x200'">
                                <div class="book-info">
                                    <h5 class="book-title">${highlightText(book.title, searchTerm)}</h5>
                                    <p class="book-author">by ${highlightText(book.author, searchTerm)}</p>
                                    <div class="book-rating">${generateStarRating(book.rating)}</div>
                                    <a href="book-details.html?id=${book.id}" class="btn btn-sm btn-gradient mt-2">View Details</a>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Students section
    if (results.students.length > 0) {
        html += `
            <div class="mb-5">
                <h3 class="mb-3"><i class="fas fa-users text-success me-2"></i>Students (${results.students.length})</h3>
                <div class="table-responsive">
                    <table class="table table-hover">
                        <thead class="table-light">
                            <tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Status</th><th></th></tr>
                        </thead>
                        <tbody>
                            ${results.students.map(student => `
                                <tr>
                                    <td>${student.id}</td>
                                    <td>${highlightText(student.name, searchTerm)}</td>
                                    <td>${student.email}</td>
                                    <td>${student.course}</td>
                                    <td><span class="status-badge status-${student.status.toLowerCase()}">${student.status}</span></td>
                                    <td><a href="student-details.html?id=${student.id}" class="btn btn-sm btn-outline-primary">View</a></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }
    
    // Authors section
    if (results.authors.length > 0) {
        html += `
            <div class="mb-5">
                <h3 class="mb-3"><i class="fas fa-user-edit text-warning me-2"></i>Authors (${results.authors.length})</h3>
                <div class="list-group">
                    ${results.authors.map(author => `
                        <a href="search-results.html?author=${encodeURIComponent(author)}" class="list-group-item list-group-item-action">
                            <i class="fas fa-user me-2"></i>${highlightText(author, searchTerm)}
                        </a>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    if (html === '') {
        html = '<div class="alert alert-info">No results found for your search.</div>';
    }
    
    document.getElementById('search-results-content').innerHTML = html;
}

function performFullSearch(query) {
    const students = dataManager.getStudents();
    const books = dataManager.getBooks();
    const authors = getUniqueAuthors();
    
    const results = {
        students: students.filter(s => 
            s.name.toLowerCase().includes(query.toLowerCase()) ||
            s.id.toLowerCase().includes(query.toLowerCase())
        ),
        books: books.filter(b => 
            b.title.toLowerCase().includes(query.toLowerCase()) ||
            b.author.toLowerCase().includes(query.toLowerCase())
        ),
        authors: authors.filter(a => a.toLowerCase().includes(query.toLowerCase())),
        categories: []
    };
    
    displaySearchResultsFromData(results, query);
}

function displaySearchResultsFromData(results, query) {
    document.getElementById('search-query').textContent = query;
    document.getElementById('results-count').textContent = 
        results.students.length + results.books.length + results.authors.length;
    
    // Similar display logic as above
    let html = '';
    
    if (results.books.length > 0) {
        html += `<div class="mb-5"><h3>Books (${results.books.length})</h3><div class="row">`;
        html += results.books.map(book => `
            <div class="col-md-4 mb-3">
                <div class="card h-100">
                    <div class="card-body">
                        <h5 class="card-title">${highlightText(book.title, query)}</h5>
                        <p class="card-text">by ${highlightText(book.author, query)}</p>
                        <a href="book-details.html?id=${book.id}" class="btn btn-primary btn-sm">View</a>
                    </div>
                </div>
            </div>
        `).join('');
        html += `</div></div>`;
    }
    
    if (results.students.length > 0) {
        html += `<div class="mb-5"><h3>Students (${results.students.length})</h3><div class="list-group">`;
        html += results.students.map(student => `
            <a href="student-details.html?id=${student.id}" class="list-group-item list-group-item-action">
                ${highlightText(student.name, query)} - ${student.id}
            </a>
        `).join('');
        html += `</div></div>`;
    }
    
    if (html === '') {
        html = '<div class="alert alert-info">No results found.</div>';
    }
    
    document.getElementById('search-results-content').innerHTML = html;
}

// Initialize search on page load
document.addEventListener('DOMContentLoaded', () => {
    initGlobalSearch();
    
    if (document.getElementById('search-results-content')) {
        displaySearchResults();
    }
});