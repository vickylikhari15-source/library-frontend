// Student Management Module
// Handles all student-related CRUD operations

let currentDeleteId = null;
let currentPage = 1;
const itemsPerPage = 10;
let filteredStudents = [];

// Load and display students table
function loadStudentsTable() {
    const students = DataManager.getStudents();
    const searchTerm = document.getElementById('search-student')?.value.toLowerCase() || '';
    const filterCourse = document.getElementById('filter-course')?.value || '';
    const filterMembership = document.getElementById('filter-membership')?.value || '';

    filteredStudents = students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm) ||
                             student.id.toLowerCase().includes(searchTerm) ||
                             student.email.toLowerCase().includes(searchTerm);
        const matchesCourse = !filterCourse || student.course === filterCourse;
        const matchesMembership = !filterMembership || student.membershipType === filterMembership;
        return matchesSearch && matchesCourse && matchesMembership;
    });

    displayStudentsTable();
    setupPagination();
}

function displayStudentsTable() {
    const tbody = document.getElementById('students-table-body');
    if (!tbody) return;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageStudents = filteredStudents.slice(start, end);

    if (pageStudents.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-5">
                    <i class="fas fa-user-graduate fa-3x text-muted mb-3 d-block"></i>
                    <p class="text-muted">No students found</p>
                    <a href="add-student.html" class="btn btn-gradient btn-sm">Add New Student</a>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = pageStudents.map(student => `
        <tr>
            <td><img src="${student.profileImage}" class="student-img" onerror="this.src='https://via.placeholder.com/50'" alt="${student.name}"></td>
            <td><span class="badge bg-primary">${student.id}</span></td>
            <td><strong>${Utils.escapeHtml(student.name)}</strong></td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.course}</td>
            <td><span class="badge ${student.membershipType === 'Premium' ? 'bg-warning' : student.membershipType === 'Standard' ? 'bg-info' : 'bg-secondary'}">${student.membershipType}</span></td>
            <td><span class="status-badge status-${student.status.toLowerCase()}">${student.status}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-info me-1" onclick="viewStudent('${student.id}')" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-outline-warning me-1" onclick="editStudent('${student.id}')" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="confirmDelete('${student.id}')" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');

    const paginationInfo = document.getElementById('pagination-info');
    if (paginationInfo) {
        const total = filteredStudents.length;
        const showing = pageStudents.length;
        paginationInfo.textContent = `Showing ${start + 1} to ${Math.min(end, total)} of ${total} students`;
    }
}

function setupPagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    let paginationHTML = '';
    
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage - 1}); return false;">Previous</a>
        </li>
    `;

    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
        paginationHTML += `
            <li class="page-item ${currentPage === i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    if (totalPages > 5) {
        paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        paginationHTML += `
            <li class="page-item ${currentPage === totalPages ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${totalPages}); return false;">${totalPages}</a>
            </li>
        `;
    }

    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage + 1}); return false;">Next</a>
        </li>
    `;

    pagination.innerHTML = paginationHTML;
}

function changePage(page) {
    const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    displayStudentsTable();
    setupPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function viewStudent(id) {
    window.location.href = `student-details.html?id=${id}`;
}

function editStudent(id) {
    window.location.href = `add-student.html?id=${id}`;
}

function confirmDelete(id) {
    currentDeleteId = id;
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function deleteStudent() {
    if (currentDeleteId) {
        DataManager.deleteStudent(currentDeleteId);
        Utils.showToast('Student deleted successfully', 'success');
        currentDeleteId = null;
        loadStudentsTable();
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
        modal.hide();
    }
}

function initStudentFilters() {
    const searchInput = document.getElementById('search-student');
    const filterCourse = document.getElementById('filter-course');
    const filterMembership = document.getElementById('filter-membership');
    const resetBtn = document.getElementById('reset-filters');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentPage = 1;
            loadStudentsTable();
        });
    }

    if (filterCourse) {
        filterCourse.addEventListener('change', () => {
            currentPage = 1;
            loadStudentsTable();
        });
    }

    if (filterMembership) {
        filterMembership.addEventListener('change', () => {
            currentPage = 1;
            loadStudentsTable();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (filterCourse) filterCourse.value = '';
            if (filterMembership) filterMembership.value = '';
            currentPage = 1;
            loadStudentsTable();
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('students-table-body')) {
        loadStudentsTable();
        initStudentFilters();
        
        const confirmDeleteBtn = document.getElementById('confirm-delete');
        if (confirmDeleteBtn) {
            confirmDeleteBtn.addEventListener('click', deleteStudent);
        }
    }
});