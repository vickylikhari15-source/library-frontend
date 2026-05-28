// Complete Navbar with Dynamic Features
(function() {
    'use strict';

    const NavbarHTML = `
        <nav class="navbar navbar-expand-lg navbar-modern fixed-top">
            <div class="container">
                <a class="navbar-brand" href="index.html">
                    <i class="fas fa-book-open me-2"></i>LibraryFlow
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="mainNavbar">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Library</a>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="books.html"><i class="fas fa-book me-2"></i>All Books</a></li>
                                <li><a class="dropdown-item" href="categories.html"><i class="fas fa-tags me-2"></i>Categories</a></li>
                                <li><a class="dropdown-item" href="authors.html"><i class="fas fa-users me-2"></i>Authors</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item" href="borrowed.html"><i class="fas fa-hand-holding me-2"></i>Borrowed Books</a></li>
                            </ul>
                        </li>
                        <li class="nav-item"><a class="nav-link" href="students.html">Students</a></li>
                        <li class="nav-item"><a class="nav-link" href="dashboard.html">Dashboard</a></li>
                        <li class="nav-item"><a class="nav-link" href="membership.html">Membership</a></li>
                        <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
                        <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
                        <li class="nav-item"><a class="nav-link" href="faq.html">FAQ</a></li>
                        <li class="nav-item">
                            <button id="themeToggleBtn" class="btn btn-link nav-link">
                                <i class="fas fa-moon"></i>
                            </button>
                        </li>
                        <li class="nav-item">
                            <a class="btn-gradient" href="login.html">Login</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `;

    // Inject navbar
    document.body.insertAdjacentHTML('afterbegin', NavbarHTML);
    document.body.style.paddingTop = '76px';

    // Theme Toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
        const isDark = localStorage.getItem('theme') === 'dark';
        if (isDark) document.body.classList.add('dark');
        
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
            const icon = themeBtn.querySelector('i');
            if (document.body.classList.contains('dark')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
    }

    // Active Link Highlight
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
})();