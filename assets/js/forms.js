// Form Handling Module
// Manages all form validations and submissions

class FormHandler {
    constructor(formId) {
        this.form = document.getElementById(formId);
        if (!this.form) return;
        
        this.fields = {};
        this.rules = {};
        this.errors = {};
        this.init();
    }

    init() {
        this.setupValidation();
        this.setupRealTimeValidation();
        this.setupSubmitHandler();
    }

    // Add validation rule
    addRule(fieldName, rule, message) {
        if (!this.rules[fieldName]) {
            this.rules[fieldName] = [];
        }
        this.rules[fieldName].push({ rule, message });
        this.fields[fieldName] = this.form.querySelector(`[name="${fieldName}"], #${fieldName}`);
    }

    setupValidation() {
        // Common validation rules
        this.addRule('name', 'required', 'Name is required');
        this.addRule('name', 'min:2', 'Name must be at least 2 characters');
        
        this.addRule('email', 'required', 'Email is required');
        this.addRule('email', 'email', 'Please enter a valid email address');
        
        this.addRule('phone', 'required', 'Phone number is required');
        this.addRule('phone', 'phone', 'Please enter a valid phone number');
        
        this.addRule('password', 'required', 'Password is required');
        this.addRule('password', 'min:6', 'Password must be at least 6 characters');
    }

    setupRealTimeValidation() {
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            if (field) {
                field.addEventListener('input', () => this.validateField(fieldName));
                field.addEventListener('blur', () => this.validateField(fieldName));
            }
        });
    }

    validateField(fieldName) {
        const field = this.fields[fieldName];
        if (!field) return true;
        
        const value = field.value.trim();
        const rules = this.rules[fieldName] || [];
        
        for (const { rule, message } of rules) {
            if (!this.checkRule(value, rule)) {
                this.showError(fieldName, message);
                return false;
            }
        }
        
        this.clearError(fieldName);
        return true;
    }

    checkRule(value, rule) {
        if (rule === 'required') {
            return value !== '';
        }
        if (rule === 'email') {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }
        if (rule === 'phone') {
            return /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,5}[-\s\.]?[0-9]{1,5}$/.test(value);
        }
        if (rule.startsWith('min:')) {
            const min = parseInt(rule.split(':')[1]);
            return value.length >= min;
        }
        if (rule.startsWith('max:')) {
            const max = parseInt(rule.split(':')[1]);
            return value.length <= max;
        }
        return true;
    }

    showError(fieldName, message) {
        const field = this.fields[fieldName];
        if (!field) return;
        
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        
        let feedback = field.nextElementSibling;
        if (!feedback || !feedback.classList.contains('invalid-feedback')) {
            feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            field.parentNode.insertBefore(feedback, field.nextSibling);
        }
        feedback.textContent = message;
        this.errors[fieldName] = message;
    }

    clearError(fieldName) {
        const field = this.fields[fieldName];
        if (!field) return;
        
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        
        const feedback = field.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = '';
        }
        delete this.errors[fieldName];
    }

    validateForm() {
        let isValid = true;
        Object.keys(this.fields).forEach(fieldName => {
            if (!this.validateField(fieldName)) {
                isValid = false;
            }
        });
        return isValid;
    }

    getFormData() {
        const formData = {};
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            if (field) {
                formData[fieldName] = field.value.trim();
            }
        });
        return formData;
    }

    setupSubmitHandler() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validateForm()) {
                this.onSubmit(this.getFormData());
            } else {
                Utils.showToast('Please fix the errors in the form', 'error');
            }
        });
    }

    onSubmit(data) {
        // Override this method
        console.log('Form submitted:', data);
    }

    reset() {
        this.form.reset();
        Object.keys(this.fields).forEach(fieldName => {
            this.clearError(fieldName);
            const field = this.fields[fieldName];
            if (field) {
                field.classList.remove('is-valid');
            }
        });
    }
}

// Student Form Handler
class StudentFormHandler extends FormHandler {
    constructor() {
        super('student-form');
        if (!this.form) return;
        
        this.isEdit = !!Utils.getQueryParam('id');
        this.studentId = Utils.getQueryParam('id');
        
        if (this.isEdit) {
            this.loadStudentData();
        }
    }

    loadStudentData() {
        const students = JSON.parse(localStorage.getItem('library_students') || '[]');
        const student = students.find(s => s.id === this.studentId);
        
        if (student) {
            Object.keys(this.fields).forEach(fieldName => {
                const field = this.fields[fieldName];
                if (field && student[fieldName]) {
                    field.value = student[fieldName];
                }
            });
        }
    }

    onSubmit(data) {
        let students = JSON.parse(localStorage.getItem('library_students') || '[]');
        
        if (this.isEdit) {
            const index = students.findIndex(s => s.id === this.studentId);
            if (index !== -1) {
                students[index] = { ...students[index], ...data };
                Utils.showToast('Student updated successfully!', 'success');
            }
        } else {
            const newStudent = {
                id: `STU${String(students.length + 1).padStart(3, '0')}`,
                ...data,
                status: 'Active',
                borrowedBooks: 0,
                totalFines: 0,
                joiningDate: new Date().toISOString().split('T')[0],
                profileImage: data.profileImage || 'https://via.placeholder.com/150'
            };
            students.push(newStudent);
            Utils.showToast('Student added successfully!', 'success');
        }
        
        localStorage.setItem('library_students', JSON.stringify(students));
        setTimeout(() => {
            window.location.href = 'students.html';
        }, 1000);
    }
}

// Book Form Handler
class BookFormHandler extends FormHandler {
    constructor() {
        super('book-form');
        if (!this.form) return;
        
        this.isEdit = !!Utils.getQueryParam('id');
        this.bookId = Utils.getQueryParam('id');
        
        if (this.isEdit) {
            this.loadBookData();
        }
    }

    loadBookData() {
        const books = JSON.parse(localStorage.getItem('library_books') || '[]');
        const book = books.find(b => b.id === this.bookId);
        
        if (book) {
            Object.keys(this.fields).forEach(fieldName => {
                const field = this.fields[fieldName];
                if (field && book[fieldName]) {
                    field.value = book[fieldName];
                }
            });
        }
    }

    onSubmit(data) {
        let books = JSON.parse(localStorage.getItem('library_books') || '[]');
        
        if (this.isEdit) {
            const index = books.findIndex(b => b.id === this.bookId);
            if (index !== -1) {
                books[index] = { ...books[index], ...data };
                Utils.showToast('Book updated successfully!', 'success');
            }
        } else {
            const newBook = {
                id: `BK${String(books.length + 1).padStart(3, '0')}`,
                ...data,
                rating: 0,
                available: true,
                availableCopies: data.copies || 1,
                cover: data.cover || 'https://via.placeholder.com/300x250?text=Book+Cover'
            };
            books.push(newBook);
            Utils.showToast('Book added successfully!', 'success');
        }
        
        localStorage.setItem('library_books', JSON.stringify(books));
        setTimeout(() => {
            window.location.href = 'books.html';
        }, 1000);
    }
}

// Contact Form Handler
class ContactFormHandler extends FormHandler {
    constructor() {
        super('contact-form');
        if (!this.form) return;
    }

    onSubmit(data) {
        const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        const newMessage = {
            id: Date.now(),
            ...data,
            date: new Date().toISOString(),
            status: 'unread'
        };
        messages.push(newMessage);
        localStorage.setItem('contact_messages', JSON.stringify(messages));
        
        Utils.showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        this.reset();
    }
}

// Initialize forms based on page
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('student-form')) {
        new StudentFormHandler();
    }
    if (document.getElementById('book-form')) {
        new BookFormHandler();
    }
    if (document.getElementById('contact-form')) {
        new ContactFormHandler();
    }
});