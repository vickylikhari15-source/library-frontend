// Book Management Module
// Handles all book-related CRUD operations

let currentBookPage = 1;
const booksPerPage = 12;
let filteredBooks = [];

// Load and display books grid
function loadBooksGrid() {
    const books = DataManager.getBooks();
    const searchTerm = document.getElementById('search-book')?.value.toLowerCase() || '';
    const filterCategory = document.getElementById('filter-category')?.value || '';
    const filterAvailability = document.getElementById('filter-availability')?.value || '';

    filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
                             book.author.toLowerCase().includes(searchTerm);
        const matchesCategory = !filterCategory || book.category === filterCategory;
        const matchesAvailability = !filterAvailability || 
                                   (filterAvailability === 'true' ? book.available : !book.available);
        return matchesSearch && matchesCategory && matchesAvailability;
    });

    displayBooksGrid();
    setupBookPagination();
}

function displayBooksGrid() {
    const container = document.getElementById('books-grid-container');
    if (!container) return;

    const start = (currentBookPage - 1) * booksPerPage;
    const end = start + booksPerPage;
    const pageBooks = filteredBooks.slice(start, end);

    if (pageBooks.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-book-open fa-4x text-muted mb-3 d-block"></i>
                <p class="text-muted">No books found matching your criteria</p>
                <a href="add-book.html" class="btn btn-gradient">Add New Book</a>
            </div>
        `;
        return;
    }

    container.innerHTML = pageBooks.map(book => `
        <div class="col-md-6 col-lg-4 col-xl-3">
            <div class="book-card">
                <img src="${book.cover || 'https://via.placeholder.com/300x250'}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/300x250'">
                <div class="book-info">
                    <h5 class="book-title">${Utils.escapeHtml(book.title)}</h5>
                    <p class="book-author">by ${Utils.escapeHtml(book.author)}</p>
                    <div class="book-rating">
                        ${Utils.generateStarRating(book.rating || 0)}
                        <span class="text-muted">(${book.rating})</span>
                    </div>
                    <div class="mb-2">
                        <span class="badge ${book.available ? 'bg-success' : 'bg-danger'}">
                            ${book.available ? `Available (${book.availableCopies} copies)` : 'Borrowed'}
                        </span>
                    </div>
                    <div class="book-actions">
                        <button class="btn btn-sm btn-outline-primary" onclick="quickViewBook('${book.id}')">
                            <i class="fas fa-eye"></i> Quick View
                        </button>
                        <button class="btn btn-sm btn-gradient" onclick="borrowBook('${book.id}')" ${!book.available ? 'disabled' : ''}>
                            <i class="fas fa-hand-holding"></i> Borrow
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function setupBookPagination() {
    const pagination = document.getElementById('book-pagination');
    if (!pagination) return;

    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    let paginationHTML = '';
    
    paginationHTML += `
        <li class="page-item ${currentBookPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changeBookPage(${currentBookPage - 1}); return false;">Previous</a>
        </li>
    `;

    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
        paginationHTML += `
            <li class="page-item ${currentBookPage === i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changeBookPage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    if (totalPages > 5) {
        paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        paginationHTML += `
            <li class="page-item ${currentBookPage === totalPages ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changeBookPage(${totalPages}); return false;">${totalPages}</a>
            </li>
        `;
    }

    paginationHTML += `
        <li class="page-item ${currentBookPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changeBookPage(${currentBookPage + 1}); return false;">Next</a>
        </li>
    `;

    pagination.innerHTML = paginationHTML;
}

function changeBookPage(page) {
    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
    if (page < 1 || page > totalPages) return;
    currentBookPage = page;
    displayBooksGrid();
    setupBookPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function quickViewBook(bookId) {
    const book = DataManager.getBookById(bookId);
    if (!book) return;

    const modalTitle = document.getElementById('bookModalTitle');
    const modalBody = document.getElementById('bookModalBody');
    
    modalTitle.textContent = book.title;
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-4">
                <img src="${book.cover || 'https://via.placeholder.com/300'}" class="img-fluid rounded" onerror="this.src='https://via.placeholder.com/300'">
            </div>
            <div class="col-md-8">
                <h4>${Utils.escapeHtml(book.title)}</h4>
                <p><strong>Author:</strong> ${Utils.escapeHtml(book.author)}</p>
                <p><strong>Category:</strong> ${book.category}</p>
                <p><strong>ISBN:</strong> ${book.isbn || 'N/A'}</p>
                <p><strong>Publisher:</strong> ${book.publisher} (${book.publicationYear})</p>
                <p><strong>Pages:</strong> ${book.pages}</p>
                <p><strong>Language:</strong> ${book.language}</p>
                <p><strong>Location:</strong> ${book.location}</p>
                <div class="mt-3">
                    <h6>Description</h6>
                    <p>${book.description || 'No description available.'}</p>
                </div>
                <div class="mt-3">
                    <button class="btn btn-gradient" onclick="borrowBook('${book.id}')" ${!book.available ? 'disabled' : ''}>
                        <i class="fas fa-hand-holding"></i> Borrow This Book
                    </button>
                </div>
            </div>
        </div>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('bookModal'));
    modal.show();
}

function borrowBook(bookId) {
    const students = DataManager.getStudents();
    if (students.length === 0) {
        Utils.showToast('No students registered. Please add a student first.', 'error');
        return;
    }
    
    // Create student selection modal if it doesn't exist
    let borrowModal = document.getElementById('borrowModal');
    if (!borrowModal) {
        const modalHTML = `
            <div class="modal fade" id="borrowModal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Borrow Book</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="borrowModalBody">
                            <div class="mb-3">
                                <label class="form-label">Select Student:</label>
                                <select id="borrow-student-select" class="form-select">
                                    ${students.map(s => `<option value="${s.id}">${s.name} (${s.id}) - ${s.borrowedBooks || 0}/3 books borrowed</option>`).join('')}
                                </select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" class="btn btn-primary" id="confirmBorrowBtn">Confirm Borrow</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        borrowModal = document.getElementById('borrowModal');
        
        document.getElementById('confirmBorrowBtn').addEventListener('click', () => {
            const studentId = document.getElementById('borrow-student-select').value;
            const result = DataManager.borrowBook(studentId, bookId);
            Utils.showToast(result.message, result.success ? 'success' : 'error');
            if (result.success) {
                bootstrap.Modal.getInstance(borrowModal).hide();
                setTimeout(() => loadBooksGrid(), 500);
            }
        });
    } else {
        const select = document.getElementById('borrow-student-select');
        if (select) {
            select.innerHTML = students.map(s => `<option value="${s.id}">${s.name} (${s.id}) - ${s.borrowedBooks || 0}/3 books borrowed</option>`).join('');
        }
    }
    
    const modal = new bootstrap.Modal(borrowModal);
    modal.show();
}

function initBookFilters() {
    const searchInput = document.getElementById('search-book');
    const filterCategory = document.getElementById('filter-category');
    const filterAvailability = document.getElementById('filter-availability');
    const resetBtn = document.getElementById('reset-book-filters');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentBookPage = 1;
            loadBooksGrid();
        });
    }

    if (filterCategory) {
        filterCategory.addEventListener('change', () => {
            currentBookPage = 1;
            loadBooksGrid();
        });
    }

    if (filterAvailability) {
        filterAvailability.addEventListener('change', () => {
            currentBookPage = 1;
            loadBooksGrid();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (filterCategory) filterCategory.value = '';
            if (filterAvailability) filterAvailability.value = '';
            currentBookPage = 1;
            loadBooksGrid();
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('books-grid-container')) {
        loadBooksGrid();
        initBookFilters();
    }
});