// Data Management Module
// Handles all LocalStorage operations and data initialization

(function() {
    'use strict';

    const STORAGE_KEYS = {
        STUDENTS: 'library_students',
        BOOKS: 'library_books',
        BORROWED: 'library_borrowed',
        CONTACT_MESSAGES: 'contact_messages',
        REGISTERED_USERS: 'registered_users'
    };

    window.DataManager = {
        // Initialize default data
        init: function() {
            this.initializeStudents();
            this.initializeBooks();
            this.initializeBorrowed();
            this.initializeContactMessages();
        },

        // Initialize sample students
        initializeStudents: function() {
            if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
                const sampleStudents = [
                    {
                        id: 'STU001',
                        name: 'John Doe',
                        email: 'john.doe@example.com',
                        phone: '+1 (555) 123-4567',
                        course: 'Computer Science',
                        department: 'Engineering',
                        address: '123 University Ave, Campus Town',
                        profileImage: 'https://randomuser.me/api/portraits/men/1.jpg',
                        membershipType: 'Premium',
                        joiningDate: '2024-01-15',
                        status: 'Active',
                        borrowedBooks: 0,
                        totalFines: 0
                    },
                    {
                        id: 'STU002',
                        name: 'Jane Smith',
                        email: 'jane.smith@example.com',
                        phone: '+1 (555) 234-5678',
                        course: 'Business Administration',
                        department: 'Management',
                        address: '456 College Blvd',
                        profileImage: 'https://randomuser.me/api/portraits/women/2.jpg',
                        membershipType: 'Standard',
                        joiningDate: '2024-02-20',
                        status: 'Active',
                        borrowedBooks: 0,
                        totalFines: 0
                    },
                    {
                        id: 'STU003',
                        name: 'Robert Johnson',
                        email: 'robert.johnson@example.com',
                        phone: '+1 (555) 345-6789',
                        course: 'Medicine',
                        department: 'Health Sciences',
                        address: '789 Medical Drive',
                        profileImage: 'https://randomuser.me/api/portraits/men/3.jpg',
                        membershipType: 'Premium',
                        joiningDate: '2024-03-10',
                        status: 'Active',
                        borrowedBooks: 0,
                        totalFines: 0
                    },
                    {
                        id: 'STU004',
                        name: 'Sarah Wilson',
                        email: 'sarah.wilson@example.com',
                        phone: '+1 (555) 456-7890',
                        course: 'Law',
                        department: 'Legal Studies',
                        address: '321 Justice Lane',
                        profileImage: 'https://randomuser.me/api/portraits/women/4.jpg',
                        membershipType: 'Basic',
                        joiningDate: '2024-01-05',
                        status: 'Active',
                        borrowedBooks: 0,
                        totalFines: 0
                    },
                    {
                        id: 'STU005',
                        name: 'Michael Brown',
                        email: 'michael.brown@example.com',
                        phone: '+1 (555) 567-8901',
                        course: 'Engineering',
                        department: 'Engineering',
                        address: '567 Tech Park',
                        profileImage: 'https://randomuser.me/api/portraits/men/5.jpg',
                        membershipType: 'Standard',
                        joiningDate: '2024-03-15',
                        status: 'Active',
                        borrowedBooks: 0,
                        totalFines: 0
                    }
                ];
                localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(sampleStudents));
            }
        },

        // Initialize sample books
        initializeBooks: function() {
            if (!localStorage.getItem(STORAGE_KEYS.BOOKS)) {
                const sampleBooks = [
                    {
                        id: 'BK001',
                        title: 'The Great Gatsby',
                        author: 'F. Scott Fitzgerald',
                        category: 'Fiction',
                        isbn: '978-0-7432-7356-5',
                        publicationYear: 1925,
                        publisher: 'Scribner',
                        pages: 180,
                        language: 'English',
                        description: 'A novel set in the Jazz Age exploring themes of decadence and idealism.',
                        cover: 'https://covers.openlibrary.org/b/id/8226591-M.jpg',
                        rating: 4.5,
                        available: true,
                        copies: 3,
                        availableCopies: 3,
                        location: 'Section A-1'
                    },
                    {
                        id: 'BK002',
                        title: 'JavaScript: The Good Parts',
                        author: 'Douglas Crockford',
                        category: 'Technology',
                        isbn: '978-0-596-51774-8',
                        publicationYear: 2008,
                        publisher: 'O\'Reilly Media',
                        pages: 176,
                        language: 'English',
                        description: 'A deep dive into the best features of JavaScript.',
                        cover: 'https://covers.openlibrary.org/b/id/7211390-M.jpg',
                        rating: 4.8,
                        available: true,
                        copies: 5,
                        availableCopies: 5,
                        location: 'Section B-2'
                    },
                    {
                        id: 'BK003',
                        title: 'Clean Code',
                        author: 'Robert C. Martin',
                        category: 'Technology',
                        isbn: '978-0-13-235088-4',
                        publicationYear: 2008,
                        publisher: 'Prentice Hall',
                        pages: 464,
                        language: 'English',
                        description: 'A handbook of agile software craftsmanship.',
                        cover: 'https://covers.openlibrary.org/b/id/8226590-M.jpg',
                        rating: 4.9,
                        available: true,
                        copies: 4,
                        availableCopies: 4,
                        location: 'Section B-3'
                    },
                    {
                        id: 'BK004',
                        title: 'To Kill a Mockingbird',
                        author: 'Harper Lee',
                        category: 'Fiction',
                        isbn: '978-0-06-112008-4',
                        publicationYear: 1960,
                        publisher: 'HarperCollins',
                        pages: 336,
                        language: 'English',
                        description: 'A classic novel of racial injustice in the American South.',
                        cover: 'https://covers.openlibrary.org/b/id/8226592-M.jpg',
                        rating: 4.8,
                        available: true,
                        copies: 3,
                        availableCopies: 3,
                        location: 'Section A-2'
                    },
                    {
                        id: 'BK005',
                        title: 'Sapiens: A Brief History of Humankind',
                        author: 'Yuval Noah Harari',
                        category: 'History',
                        isbn: '978-0-06-231609-7',
                        publicationYear: 2011,
                        publisher: 'Harper',
                        pages: 464,
                        language: 'English',
                        description: 'Exploring the history of our species from Stone Age to modern times.',
                        cover: 'https://covers.openlibrary.org/b/id/8226593-M.jpg',
                        rating: 4.7,
                        available: true,
                        copies: 2,
                        availableCopies: 2,
                        location: 'Section C-1'
                    }
                ];
                localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(sampleBooks));
            }
        },

        // Initialize borrowed records
        initializeBorrowed: function() {
            if (!localStorage.getItem(STORAGE_KEYS.BORROWED)) {
                localStorage.setItem(STORAGE_KEYS.BORROWED, JSON.stringify([]));
            }
        },

        // Initialize contact messages
        initializeContactMessages: function() {
            if (!localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES)) {
                localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify([]));
            }
        },

        // Student CRUD Operations
        getStudents: function() {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]');
        },

        getStudentById: function(id) {
            const students = this.getStudents();
            return students.find(s => s.id === id);
        },

        addStudent: function(studentData) {
            const students = this.getStudents();
            const newId = `STU${String(students.length + 1).padStart(3, '0')}`;
            const newStudent = {
                id: newId,
                ...studentData,
                status: 'Active',
                borrowedBooks: 0,
                totalFines: 0,
                joiningDate: new Date().toISOString().split('T')[0]
            };
            students.push(newStudent);
            localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
            return newStudent;
        },

        updateStudent: function(id, updatedData) {
            const students = this.getStudents();
            const index = students.findIndex(s => s.id === id);
            if (index !== -1) {
                students[index] = { ...students[index], ...updatedData };
                localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
                return true;
            }
            return false;
        },

        deleteStudent: function(id) {
            let students = this.getStudents();
            students = students.filter(s => s.id !== id);
            localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
            return true;
        },

        // Book CRUD Operations
        getBooks: function() {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKS) || '[]');
        },

        getBookById: function(id) {
            const books = this.getBooks();
            return books.find(b => b.id === id);
        },

        addBook: function(bookData) {
            const books = this.getBooks();
            const newId = `BK${String(books.length + 1).padStart(3, '0')}`;
            const newBook = {
                id: newId,
                ...bookData,
                rating: 0,
                available: true,
                availableCopies: bookData.copies || 1
            };
            books.push(newBook);
            localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
            return newBook;
        },

        updateBook: function(id, updatedData) {
            const books = this.getBooks();
            const index = books.findIndex(b => b.id === id);
            if (index !== -1) {
                books[index] = { ...books[index], ...updatedData };
                localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
                return true;
            }
            return false;
        },

        deleteBook: function(id) {
            let books = this.getBooks();
            books = books.filter(b => b.id !== id);
            localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
            return true;
        },

        // Borrowing Operations
        getBorrowed: function() {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.BORROWED) || '[]');
        },

        borrowBook: function(studentId, bookId) {
            const student = this.getStudentById(studentId);
            const book = this.getBookById(bookId);
            
            if (!student) return { success: false, message: 'Student not found' };
            if (!book) return { success: false, message: 'Book not found' };
            if (!book.available || book.availableCopies <= 0) {
                return { success: false, message: 'Book not available' };
            }
            if (student.borrowedBooks >= 3) {
                return { success: false, message: 'Student has reached borrowing limit (3 books)' };
            }

            const borrowed = this.getBorrowed();
            const borrowRecord = {
                id: `BRW${Date.now()}`,
                studentId: student.id,
                studentName: student.name,
                bookId: book.id,
                bookTitle: book.title,
                borrowDate: new Date().toISOString(),
                dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
                returnDate: null,
                status: 'Borrowed',
                fine: 0
            };
            
            borrowed.push(borrowRecord);
            localStorage.setItem(STORAGE_KEYS.BORROWED, JSON.stringify(borrowed));
            
            // Update book availability
            book.availableCopies--;
            book.available = book.availableCopies > 0;
            this.updateBook(bookId, { availableCopies: book.availableCopies, available: book.available });
            
            // Update student borrowed count
            student.borrowedBooks++;
            this.updateStudent(studentId, { borrowedBooks: student.borrowedBooks });
            
            return { success: true, message: 'Book borrowed successfully' };
        },

        returnBook: function(borrowId) {
            const borrowed = this.getBorrowed();
            const index = borrowed.findIndex(b => b.id === borrowId);
            
            if (index === -1) {
                return { success: false, message: 'Borrow record not found' };
            }
            
            const borrowRecord = borrowed[index];
            const dueDate = new Date(borrowRecord.dueDate);
            const returnDate = new Date();
            let fine = 0;
            
            if (returnDate > dueDate) {
                const daysOverdue = Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24));
                fine = daysOverdue * 1.0;
            }
            
            borrowRecord.returnDate = returnDate.toISOString();
            borrowRecord.status = 'Returned';
            borrowRecord.fine = fine;
            borrowed[index] = borrowRecord;
            localStorage.setItem(STORAGE_KEYS.BORROWED, JSON.stringify(borrowed));
            
            // Update book availability
            const book = this.getBookById(borrowRecord.bookId);
            if (book) {
                book.availableCopies++;
                book.available = true;
                this.updateBook(book.id, { availableCopies: book.availableCopies, available: book.available });
            }
            
            // Update student borrowed count and fines
            const student = this.getStudentById(borrowRecord.studentId);
            if (student) {
                student.borrowedBooks = Math.max(0, student.borrowedBooks - 1);
                if (fine > 0) {
                    student.totalFines = (student.totalFines || 0) + fine;
                }
                this.updateStudent(student.id, { borrowedBooks: student.borrowedBooks, totalFines: student.totalFines });
            }
            
            return { success: true, message: 'Book returned successfully', fine: fine };
        },

        // Dashboard Statistics
        getDashboardStats: function() {
            const students = this.getStudents();
            const books = this.getBooks();
            const borrowed = this.getBorrowed();
            const activeBorrowed = borrowed.filter(b => b.status === 'Borrowed').length;
            const activeMemberships = students.filter(s => s.status === 'Active').length;
            const totalFine = students.reduce((sum, s) => sum + (s.totalFines || 0), 0);
            
            return {
                totalStudents: students.length,
                totalBooks: books.length,
                borrowedBooks: activeBorrowed,
                activeMemberships: activeMemberships,
                availableBooks: books.filter(b => b.available).reduce((sum, b) => sum + (b.availableCopies || 0), 0),
                totalFine: totalFine
            };
        }
    };

    // Initialize data
    DataManager.init();
})();