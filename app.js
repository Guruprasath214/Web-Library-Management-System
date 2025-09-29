class RoyalLibrarySystem {
    constructor() {
        this.books = [];
        this.borrowers = [];
        this.transactions = [];
        this.categories = [];
        this.currentBorrower = null;
        this.editingBookId = null;
        this.borrowingRules = {
            maxBooksPerBorrower: 5,
            loanPeriodDays: 14,
            renewalPeriodDays: 7,
            maxRenewals: 2,
            finePerDay: 0.50,
            maxFineAmount: 25.00
        };
        
        this.init();
    }

    init() {
        this.loadSampleData();
        this.bindEvents();
        this.showSection('dashboard');
        this.updateDashboard();
        this.loadCategories();
    }

    loadSampleData() {
        
        this.books = [
            {
                id: "BK001", title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0-06-112008-4",
                category: "Fiction", totalCopies: 3, availableCopies: 2, publishYear: 1960,
                description: "A classic novel about racial injustice and childhood innocence"
            },
            {
                id: "BK002", title: "1984", author: "George Orwell", isbn: "978-0-452-28423-4",
                category: "Fiction", totalCopies: 4, availableCopies: 3, publishYear: 1949,
                description: "A dystopian novel about totalitarian government"
            },
            {
                id: "BK003", title: "The Catcher in the Rye", author: "J.D. Salinger", isbn: "978-0-316-76948-0",
                category: "Fiction", totalCopies: 2, availableCopies: 1, publishYear: 1951,
                description: "A coming-of-age story following Holden Caulfield"
            },
            {
                id: "BK004", title: "Pride and Prejudice", author: "Jane Austen", isbn: "978-0-14-143951-8",
                category: "Literature", totalCopies: 3, availableCopies: 3, publishYear: 1813,
                description: "A romantic novel about Elizabeth Bennet and Mr. Darcy"
            },
            {
                id: "BK005", title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0-7432-7356-5",
                category: "Literature", totalCopies: 4, availableCopies: 2, publishYear: 1925,
                description: "A critique of the American Dream in the 1920s"
            },
            {
                id: "BK006", title: "A Brief History of Time", author: "Stephen Hawking", isbn: "978-0-553-38016-3",
                category: "Science", totalCopies: 2, availableCopies: 1, publishYear: 1988,
                description: "An exploration of cosmology and theoretical physics"
            },
            {
                id: "BK007", title: "The Origin of Species", author: "Charles Darwin", isbn: "978-0-14-043205-0",
                category: "Science", totalCopies: 2, availableCopies: 2, publishYear: 1859,
                description: "Foundation of evolutionary biology"
            },
            {
                id: "BK008", title: "Sapiens", author: "Yuval Noah Harari", isbn: "978-0-06-231609-7",
                category: "History", totalCopies: 3, availableCopies: 1, publishYear: 2011,
                description: "A brief history of humankind"
            },
            {
                id: "BK009", title: "The Guns of August", author: "Barbara Tuchman", isbn: "978-0-345-47609-8",
                category: "History", totalCopies: 2, availableCopies: 2, publishYear: 1962,
                description: "Account of the first month of World War I"
            },
            {
                id: "BK010", title: "Clean Code", author: "Robert C. Martin", isbn: "978-0-13-235088-4",
                category: "Technology", totalCopies: 4, availableCopies: 3, publishYear: 2008,
                description: "A handbook of agile software craftsmanship"
            },
            {
                id: "BK011", title: "The Pragmatic Programmer", author: "David Thomas and Andrew Hunt", isbn: "978-0-201-61622-4",
                category: "Technology", totalCopies: 3, availableCopies: 2, publishYear: 1999,
                description: "From journeyman to master programmer"
            },
            {
                id: "BK012", title: "Dune", author: "Frank Herbert", isbn: "978-0-441-01590-0",
                category: "Fiction", totalCopies: 3, availableCopies: 0, publishYear: 1965,
                description: "Epic science fiction novel about politics and ecology"
            },
            {
                id: "BK013", title: "The Art of War", author: "Sun Tzu", isbn: "978-0-486-42557-1",
                category: "Philosophy", totalCopies: 2, availableCopies: 2, publishYear: -500,
                description: "Ancient Chinese military treatise"
            },
            {
                id: "BK014", title: "Steve Jobs", author: "Walter Isaacson", isbn: "978-1-4516-4853-9",
                category: "Biography", totalCopies: 3, availableCopies: 1, publishYear: 2011,
                description: "Biography of Apple co-founder Steve Jobs"
            },
            {
                id: "BK015", title: "The Da Vinci Code", author: "Dan Brown", isbn: "978-0-307-27429-4",
                category: "Fiction", totalCopies: 4, availableCopies: 3, publishYear: 2003,
                description: "Mystery thriller about religious conspiracy"
            }
        ];

        
        this.categories = ["Fiction", "Non-Fiction", "Science", "History", "Technology", "Literature", "Reference", "Biography", "Philosophy", "Art", "Mystery", "Romance"];

        
        this.borrowers = [
            {
                id: "USR001", name: "Alexander Windsor", email: "alexander.windsor@email.com", phone: "555-0101",
                address: "123 Royal Gardens, Mayfair, London W1K 1AA", dateOfBirth: "1985-06-15",
                registrationDate: "2023-01-15", status: "active", borrowingLimit: 5,
                currentlyBorrowed: 2, totalBorrowed: 15, borrowedBooks: ["BK001", "BK012"]
            },
            {
                id: "USR002", name: "Victoria Sterling", email: "victoria.sterling@email.com", phone: "555-0102",
                address: "456 Kensington Court, London SW7 2LR", dateOfBirth: "1992-03-22",
                registrationDate: "2023-02-20", status: "active", borrowingLimit: 5,
                currentlyBorrowed: 2, totalBorrowed: 8, borrowedBooks: ["BK005", "BK008"]
            },
            {
                id: "USR003", name: "Montgomery Ashford", email: "montgomery.ashford@email.com", phone: "555-0103",
                address: "789 Belgravia Square, London SW1W 9HF", dateOfBirth: "1988-11-08",
                registrationDate: "2023-03-10", status: "active", borrowingLimit: 5,
                currentlyBorrowed: 2, totalBorrowed: 12, borrowedBooks: ["BK003", "BK006"]
            },
            {
                id: "USR004", name: "Penelope Pemberton", email: "penelope.pemberton@email.com", phone: "555-0104",
                address: "321 Chelsea Embankment, London SW3 4LR", dateOfBirth: "1990-07-12",
                registrationDate: "2023-04-05", status: "inactive", borrowingLimit: 5,
                currentlyBorrowed: 0, totalBorrowed: 5, borrowedBooks: []
            }
        ];

        
        this.transactions = [
            { id: "TXN001", borrowerId: "USR001", bookId: "BK001", borrowDate: "2024-01-15", dueDate: "2024-02-15", returnDate: null, status: "borrowed", fineAmount: 0 },
            { id: "TXN002", borrowerId: "USR001", bookId: "BK012", borrowDate: "2024-01-20", dueDate: "2024-02-20", returnDate: null, status: "borrowed", fineAmount: 0 },
            { id: "TXN003", borrowerId: "USR002", bookId: "BK005", borrowDate: "2024-01-10", dueDate: "2024-02-10", returnDate: null, status: "borrowed", fineAmount: 0 },
            { id: "TXN004", borrowerId: "USR002", bookId: "BK008", borrowDate: "2024-01-25", dueDate: "2024-02-25", returnDate: null, status: "borrowed", fineAmount: 0 },
            { id: "TXN005", borrowerId: "USR003", bookId: "BK003", borrowDate: "2024-01-12", dueDate: "2024-02-12", returnDate: null, status: "borrowed", fineAmount: 0 },
            { id: "TXN006", borrowerId: "USR003", bookId: "BK006", borrowDate: "2024-01-18", dueDate: "2024-02-18", returnDate: null, status: "borrowed", fineAmount: 0 }
        ];
    }

    bindEvents() {
        
        document.querySelectorAll('.royal-nav-btn, .floating-register-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.closest('button').dataset.section;
                this.showSection(section);
            });
        });

        
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchBooks();
        });
        document.getElementById('categoryFilter').addEventListener('change', (e) => {
            this.searchBooks();
        });
        document.getElementById('availabilityFilter').addEventListener('change', (e) => {
            this.searchBooks();
        });

        
        document.getElementById('addBookBtn').addEventListener('click', () => this.openBookModal());
        document.getElementById('closeModal').addEventListener('click', () => this.closeBookModal());
        document.getElementById('cancelBook').addEventListener('click', () => this.closeBookModal());
        document.getElementById('saveBook').addEventListener('click', () => this.saveBook());

       
        document.getElementById('userRegistrationForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.registerUser();
        });
        document.getElementById('clearRegistrationForm').addEventListener('click', () => {
            document.getElementById('userRegistrationForm').reset();
        });

        
        document.getElementById('userSearchInput').addEventListener('input', (e) => {
            this.searchUsers(e.target.value);
        });
        document.getElementById('userStatusFilter').addEventListener('change', () => this.searchUsers());
        document.getElementById('closeUserModal').addEventListener('click', () => this.closeUserModal());
        document.getElementById('closeUserModalBtn').addEventListener('click', () => this.closeUserModal());

        
        document.getElementById('borrowerSearchInput').addEventListener('input', (e) => {
            this.searchBorrowers(e.target.value);
        });
        document.getElementById('loadBorrowerBtn').addEventListener('click', () => this.loadBorrowerFromSearch());
        document.getElementById('borrowSearchInput').addEventListener('input', (e) => this.searchBorrowableBooks(e.target.value));

        
        document.getElementById('historyBorrowerSearch').addEventListener('input', (e) => {
            this.searchBorrowersForHistory(e.target.value);
        });
        document.getElementById('loadHistoryBtn').addEventListener('click', () => this.loadHistoryFromSearch());

        
        document.getElementById('addCategoryBtn').addEventListener('click', () => this.openCategoryModal());
        document.getElementById('closeCategoryModal').addEventListener('click', () => this.closeCategoryModal());
        document.getElementById('cancelCategory').addEventListener('click', () => this.closeCategoryModal());
        document.getElementById('saveCategory').addEventListener('click', () => this.saveCategory());

        
        document.getElementById('closeNotification').addEventListener('click', () => this.hideNotification());

        
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop')) {
                if (e.target.parentElement.id === 'bookModal') this.closeBookModal();
                if (e.target.parentElement.id === 'userModal') this.closeUserModal();
                if (e.target.parentElement.id === 'categoryModal') this.closeCategoryModal();
            }
        });

        
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.royal-suggestions-list') && !e.target.closest('#borrowerSearchInput')) {
                document.getElementById('borrowerSuggestions').classList.add('hidden');
            }
        });
    }

    showSection(sectionName) {
       
        document.querySelectorAll('.royal-nav-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`[data-section="${sectionName}"].royal-nav-btn`);
        if (activeBtn) activeBtn.classList.add('active');

        document.querySelectorAll('.royal-section').forEach(section => section.classList.remove('active'));
        document.getElementById(sectionName).classList.add('active');

        switch(sectionName) {
            case 'dashboard':
                this.updateDashboard();
                break;
            case 'search':
                this.loadSearchPage();
                break;
            case 'manage':
                this.loadManagePage();
                break;
            case 'user-management':
                this.loadUserManagementPage();
                break;
            case 'categories':
                this.loadCategoriesPage();
                break;
        }
    }

    updateDashboard() {
        const totalBooks = this.books.reduce((sum, book) => sum + book.totalCopies, 0);
        const availableBooks = this.books.reduce((sum, book) => sum + book.availableCopies, 0);
        const borrowedBooks = totalBooks - availableBooks;
        const totalBorrowers = this.borrowers.length;

        document.getElementById('totalBooks').textContent = totalBooks;
        document.getElementById('availableBooks').textContent = availableBooks;
        document.getElementById('borrowedBooks').textContent = borrowedBooks;
        document.getElementById('totalBorrowers').textContent = totalBorrowers;

        this.loadRecentTransactions();
        this.loadRecentRegistrations();
    }

    loadRecentTransactions() {
        const recentTransactions = this.transactions
            .filter(t => t.status === 'borrowed')
            .slice(0, 5)
            .map(transaction => {
                const book = this.books.find(b => b.id === transaction.bookId);
                const borrower = this.borrowers.find(b => b.id === transaction.borrowerId);
                return { ...transaction, bookTitle: book?.title || 'Unknown', borrowerName: borrower?.name || 'Unknown' };
            });

        const container = document.getElementById('recentTransactions');
        if (recentTransactions.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📝</div><p>No recent transactions</p></div>';
            return;
        }

        container.innerHTML = recentTransactions.map(transaction => `
            <div class="royal-transaction-card">
                <div class="transaction-header">
                    <span class="transaction-book">${transaction.bookTitle}</span>
                    <span class="transaction-status ${transaction.status}">${transaction.status}</span>
                </div>
                <div class="transaction-info">
                    Borrower: ${transaction.borrowerName} | Due: ${transaction.dueDate}
                </div>
            </div>
        `).join('');
    }

    loadRecentRegistrations() {
        const recentRegistrations = this.borrowers
            .sort((a, b) => new Date(b.registrationDate) - new Date(a.registrationDate))
            .slice(0, 5);

        const container = document.getElementById('recentRegistrations');
        if (recentRegistrations.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">👥</div><p>No recent registrations</p></div>';
            return;
        }

        container.innerHTML = recentRegistrations.map(borrower => `
            <div class="royal-transaction-card">
                <div class="transaction-header">
                    <span class="transaction-book">${borrower.name}</span>
                    <span class="user-status ${borrower.status}">${borrower.status}</span>
                </div>
                <div class="transaction-info">
                    ID: ${borrower.id} | Registered: ${borrower.registrationDate}
                </div>
            </div>
        `).join('');
    }

    registerUser() {
        const name = document.getElementById('userName').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const phone = document.getElementById('userPhone').value.trim();
        const dateOfBirth = document.getElementById('userDob').value;
        const address = document.getElementById('userAddress').value.trim();

        
        if (!name || !email || !phone) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showNotification('Please enter a valid email address', 'error');
            return;
        }

        if (!this.validatePhone(phone)) {
            this.showNotification('Please enter a valid phone number', 'error');
            return;
        }

       
        if (this.borrowers.find(b => b.email === email)) {
            this.showNotification('A user with this email already exists', 'error');
            return;
        }

        const newId = 'USR' + String(this.borrowers.length + 1).padStart(3, '0');
        
        
        const newBorrower = {
            id: newId,
            name: name,
            email: email,
            phone: phone,
            address: address || '',
            dateOfBirth: dateOfBirth || '',
            registrationDate: new Date().toISOString().split('T')[0],
            status: 'active',
            borrowingLimit: this.borrowingRules.maxBooksPerBorrower,
            currentlyBorrowed: 0,
            totalBorrowed: 0,
            borrowedBooks: []
        };

        this.borrowers.push(newBorrower);
        document.getElementById('userRegistrationForm').reset();
        this.updateDashboard();
        
        this.showNotification(`User registered successfully! Borrower ID: ${newId}`, 'success');
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePhone(phone) {
        const phoneRegex = /^[\d\s\-\(\)\+]+$/;
        return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
    }

    loadUserManagementPage() {
        this.updateUserStats();
        this.searchUsers();
    }

    updateUserStats() {
        const activeUsers = this.borrowers.filter(b => b.status === 'active').length;
        const totalUsers = this.borrowers.length;
        
        document.getElementById('activeUsersCount').textContent = activeUsers;
        document.getElementById('totalUsersCount').textContent = totalUsers;
    }

    searchUsers(query = '') {
        const searchInput = document.getElementById('userSearchInput');
        const statusFilter = document.getElementById('userStatusFilter').value;
        
        const searchQuery = query !== undefined ? query : searchInput.value;
        
        let filteredUsers = this.borrowers.filter(user => {
            const matchesQuery = !searchQuery || 
                user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.id.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesStatus = !statusFilter || user.status === statusFilter;
            
            return matchesQuery && matchesStatus;
        });

        this.renderUsers(filteredUsers);
    }

    renderUsers(users) {
        const container = document.getElementById('usersList');
        
        if (users.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">👥</div><p>No users found</p></div>';
            return;
        }

        container.innerHTML = users.map(user => `
            <div class="royal-user-card">
                <div class="user-header">
                    <div>
                        <h3 class="user-name">${user.name}</h3>
                        <p class="user-id">ID: ${user.id}</p>
                    </div>
                    <span class="user-status ${user.status}">${user.status}</span>
                </div>
                <div class="user-info">
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Phone:</strong> ${user.phone}</p>
                    <p><strong>Currently Borrowed:</strong> ${user.currentlyBorrowed}/${user.borrowingLimit}</p>
                    <p><strong>Registered:</strong> ${user.registrationDate}</p>
                </div>
                <div class="user-actions">
                    <button class="royal-btn royal-btn-sm royal-btn-primary" onclick="library.viewUserDetails('${user.id}')">View Details</button>
                    <button class="royal-btn royal-btn-sm royal-btn-secondary" onclick="library.toggleUserStatus('${user.id}')">${user.status === 'active' ? 'Deactivate' : 'Activate'}</button>
                </div>
            </div>
        `).join('');
    }

    viewUserDetails(userId) {
        const user = this.borrowers.find(u => u.id === userId);
        if (!user) return;

        const borrowedBooks = this.books.filter(book => user.borrowedBooks.includes(book.id));
        const userTransactions = this.transactions.filter(t => t.borrowerId === userId);

        const modalBody = document.getElementById('userModalBody');
        modalBody.innerHTML = `
            <div class="user-detail-section">
                <h4>Personal Information</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <div class="detail-label">Full Name</div>
                        <div class="detail-value">${user.name}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Borrower ID</div>
                        <div class="detail-value">${user.id}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Email</div>
                        <div class="detail-value">${user.email}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Phone</div>
                        <div class="detail-value">${user.phone}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Date of Birth</div>
                        <div class="detail-value">${user.dateOfBirth || 'Not provided'}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Registration Date</div>
                        <div class="detail-value">${user.registrationDate}</div>
                    </div>
                </div>
                ${user.address ? `
                    <div class="detail-item">
                        <div class="detail-label">Address</div>
                        <div class="detail-value">${user.address}</div>
                    </div>
                ` : ''}
            </div>
            
            <div class="user-detail-section">
                <h4>Borrowing Statistics</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <div class="detail-label">Currently Borrowed</div>
                        <div class="detail-value">${user.currentlyBorrowed}/${user.borrowingLimit} books</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Total Borrowed</div>
                        <div class="detail-value">${user.totalBorrowed} books</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Account Status</div>
                        <div class="detail-value">
                            <span class="user-status ${user.status}">${user.status}</span>
                        </div>
                    </div>
                </div>
            </div>

            ${borrowedBooks.length > 0 ? `
                <div class="user-detail-section">
                    <h4>Currently Borrowed Books</h4>
                    ${borrowedBooks.map(book => `
                        <div class="royal-transaction-card">
                            <div class="transaction-header">
                                <span class="transaction-book">${book.title}</span>
                            </div>
                            <div class="transaction-info">
                                Author: ${book.author} | Category: ${book.category}
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            ${userTransactions.length > 0 ? `
                <div class="user-detail-section">
                    <h4>Recent Transaction History</h4>
                    ${userTransactions.slice(0, 5).map(transaction => {
                        const book = this.books.find(b => b.id === transaction.bookId);
                        return `
                            <div class="royal-transaction-card">
                                <div class="transaction-header">
                                    <span class="transaction-book">${book?.title || 'Unknown'}</span>
                                    <span class="transaction-status ${transaction.status}">${transaction.status}</span>
                                </div>
                                <div class="transaction-info">
                                    Borrowed: ${transaction.borrowDate} | Due: ${transaction.dueDate}
                                    ${transaction.returnDate ? ` | Returned: ${transaction.returnDate}` : ''}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            ` : ''}
        `;

        document.getElementById('userModal').classList.remove('hidden');
    }

    closeUserModal() {
        document.getElementById('userModal').classList.add('hidden');
    }

    toggleUserStatus(userId) {
        const user = this.borrowers.find(u => u.id === userId);
        if (!user) return;

        if (user.status === 'active' && user.currentlyBorrowed > 0) {
            this.showNotification('Cannot deactivate user with borrowed books', 'error');
            return;
        }

        user.status = user.status === 'active' ? 'inactive' : 'active';
        this.loadUserManagementPage();
        this.showNotification(`User ${user.status === 'active' ? 'activated' : 'deactivated'} successfully`, 'success');
    }

    
    searchBorrowers(query) {
        if (!query.trim()) {
            document.getElementById('borrowerSuggestions').classList.add('hidden');
            return;
        }

        const suggestions = this.borrowers.filter(borrower =>
            borrower.name.toLowerCase().includes(query.toLowerCase()) ||
            borrower.email.toLowerCase().includes(query.toLowerCase()) ||
            borrower.id.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5);

        this.renderBorrowerSuggestions(suggestions);
    }

    renderBorrowerSuggestions(suggestions) {
        const container = document.getElementById('borrowerSuggestions');
        
        if (suggestions.length === 0) {
            container.classList.add('hidden');
            return;
        }

        container.innerHTML = suggestions.map(borrower => `
            <div class="suggestion-item" onclick="library.selectBorrower('${borrower.id}')">
                <div class="suggestion-name">${borrower.name}</div>
                <div class="suggestion-details">ID: ${borrower.id} | Email: ${borrower.email}</div>
            </div>
        `).join('');

        container.classList.remove('hidden');
        container.className = 'royal-suggestions-list';
    }

    selectBorrower(borrowerId) {
        document.getElementById('borrowerSearchInput').value = borrowerId;
        document.getElementById('borrowerSuggestions').classList.add('hidden');
        this.loadBorrower(borrowerId);
    }

    loadBorrowerFromSearch() {
        const searchValue = document.getElementById('borrowerSearchInput').value.trim();
        this.loadBorrower(searchValue);
    }

    loadBorrower(searchValue = null) {
        const borrowerInput = searchValue || document.getElementById('borrowerSearchInput').value.trim();
        if (!borrowerInput) {
            this.showNotification('Please enter a borrower search term', 'error');
            return;
        }

        
        const borrower = this.borrowers.find(b => 
            b.id.toLowerCase() === borrowerInput.toLowerCase() ||
            b.name.toLowerCase().includes(borrowerInput.toLowerCase()) ||
            b.email.toLowerCase() === borrowerInput.toLowerCase()
        );

        if (!borrower) {
            this.showNotification('Borrower not found', 'error');
            return;
        }

        if (borrower.status !== 'active') {
            this.showNotification('Borrower account is inactive', 'error');
            return;
        }

        this.currentBorrower = borrower;
        this.displayBorrowerInfo();
        this.loadBorrowableBooks();
        this.loadReturnableBooks();
    }

    displayBorrowerInfo() {
        const container = document.getElementById('borrowerDetails');
        const canBorrow = this.currentBorrower.currentlyBorrowed < this.currentBorrower.borrowingLimit;
        
        container.innerHTML = `
            <div class="borrower-details">
                <h4>${this.currentBorrower.name}</h4>
                <p><strong>ID:</strong> ${this.currentBorrower.id}</p>
                <p><strong>Email:</strong> ${this.currentBorrower.email}</p>
                <p><strong>Phone:</strong> ${this.currentBorrower.phone}</p>
                <p><strong>Currently Borrowed:</strong> ${this.currentBorrower.currentlyBorrowed}/${this.currentBorrower.borrowingLimit} books</p>
                <p><strong>Status:</strong> <span class="user-status ${this.currentBorrower.status}">${this.currentBorrower.status}</span></p>
                ${!canBorrow ? '<p style="color: var(--royal-burgundy); font-weight: bold;">⚠️ Borrowing limit reached</p>' : ''}
            </div>
        `;
        
        document.getElementById('borrowerInfo').classList.remove('hidden');
        document.getElementById('borrowSection').classList.remove('hidden');
        document.getElementById('returnSection').classList.remove('hidden');
    }

    loadBorrowableBooks() {
        const availableBooks = this.books.filter(book => book.availableCopies > 0);
        this.renderBorrowableBooks(availableBooks);
    }

    searchBorrowableBooks(query) {
        const availableBooks = this.books.filter(book => 
            book.availableCopies > 0 && 
            (book.title.toLowerCase().includes(query.toLowerCase()) ||
             book.author.toLowerCase().includes(query.toLowerCase()))
        );
        this.renderBorrowableBooks(availableBooks);
    }

    renderBorrowableBooks(books) {
        const container = document.getElementById('borrowableBooks');
        const canBorrow = this.currentBorrower && this.currentBorrower.currentlyBorrowed < this.currentBorrower.borrowingLimit;
        
        if (books.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📚</div><p>No available books found</p></div>';
            return;
        }

        container.innerHTML = books.map(book => `
            <div class="royal-book-card">
                <div class="book-header">
                    <div>
                        <h3 class="book-title">${book.title}</h3>
                        <p class="book-author">by ${book.author}</p>
                    </div>
                    <span class="book-status available">${book.availableCopies} Available</span>
                </div>
                <div class="book-info">
                    <p><strong>Category:</strong> ${book.category}</p>
                    <p><strong>Year:</strong> ${book.publishYear}</p>
                </div>
                <p class="book-description">${book.description}</p>
                <div class="book-actions">
                    <button class="royal-btn royal-btn-sm royal-btn-primary" onclick="library.borrowBook('${book.id}')" ${!canBorrow ? 'disabled' : ''}>
                        ${canBorrow ? 'Borrow' : 'Limit Reached'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    borrowBook(bookId) {
        if (!this.currentBorrower) {
            this.showNotification('Please load a borrower first', 'error');
            return;
        }

        if (this.currentBorrower.status !== 'active') {
            this.showNotification('Borrower account is inactive', 'error');
            return;
        }

        if (this.currentBorrower.currentlyBorrowed >= this.currentBorrower.borrowingLimit) {
            this.showNotification('Borrowing limit reached', 'error');
            return;
        }

        const book = this.books.find(b => b.id === bookId);
        if (!book || book.availableCopies === 0) {
            this.showNotification('Book is not available', 'error');
            return;
        }

        
        const transaction = {
            id: 'TXN' + String(this.transactions.length + 1).padStart(3, '0'),
            borrowerId: this.currentBorrower.id,
            bookId: bookId,
            borrowDate: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + this.borrowingRules.loanPeriodDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            returnDate: null,
            status: 'borrowed',
            fineAmount: 0
        };

        this.transactions.push(transaction);
        book.availableCopies--;
        this.currentBorrower.borrowedBooks.push(bookId);
        this.currentBorrower.currentlyBorrowed++;
        this.currentBorrower.totalBorrowed++;

        this.displayBorrowerInfo();
        this.loadBorrowableBooks();
        this.loadReturnableBooks();
        this.updateDashboard();
        this.showNotification('Book borrowed successfully', 'success');
    }

    loadReturnableBooks() {
        const borrowedBookIds = this.currentBorrower.borrowedBooks;
        const borrowedBooks = this.books.filter(book => borrowedBookIds.includes(book.id));
        
        const container = document.getElementById('returnableBooks');
        
        if (borrowedBooks.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📖</div><p>No books to return</p></div>';
            return;
        }

        container.innerHTML = borrowedBooks.map(book => {
            const transaction = this.transactions.find(t => 
                t.borrowerId === this.currentBorrower.id && 
                t.bookId === book.id && 
                t.status === 'borrowed'
            );
            
            return `
                <div class="royal-book-card">
                    <div class="book-header">
                        <div>
                            <h3 class="book-title">${book.title}</h3>
                            <p class="book-author">by ${book.author}</p>
                        </div>
                        <span class="book-status borrowed">Borrowed</span>
                    </div>
                    <div class="book-info">
                        <p><strong>Borrowed:</strong> ${transaction?.borrowDate || 'Unknown'}</p>
                        <p><strong>Due:</strong> ${transaction?.dueDate || 'Unknown'}</p>
                    </div>
                    <div class="book-actions">
                        <button class="royal-btn royal-btn-sm royal-btn-secondary" onclick="library.returnBook('${book.id}')">Return</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    returnBook(bookId) {
        if (!this.currentBorrower) {
            this.showNotification('Please load a borrower first', 'error');
            return;
        }

        const book = this.books.find(b => b.id === bookId);
        const transaction = this.transactions.find(t => 
            t.borrowerId === this.currentBorrower.id && 
            t.bookId === bookId && 
            t.status === 'borrowed'
        );

        if (!transaction) {
            this.showNotification('Transaction not found', 'error');
            return;
        }

        transaction.returnDate = new Date().toISOString().split('T')[0];
        transaction.status = 'returned';
        book.availableCopies++;
        this.currentBorrower.borrowedBooks = this.currentBorrower.borrowedBooks.filter(id => id !== bookId);
        this.currentBorrower.currentlyBorrowed--;

        this.displayBorrowerInfo();
        this.loadBorrowableBooks();
        this.loadReturnableBooks();
        this.updateDashboard();
        this.showNotification('Book returned successfully', 'success');
    }

    searchBorrowersForHistory(query) { 
        if (!query.trim()) {
            return;
        }
    }

    loadHistoryFromSearch() {
        const searchValue = document.getElementById('historyBorrowerSearch').value.trim();
        this.loadHistory(searchValue);
    }

    loadHistory(searchValue = null) {
        const borrowerInput = searchValue || document.getElementById('historyBorrowerSearch').value.trim();
        if (!borrowerInput) {
            this.showNotification('Please enter a borrower search term', 'error');
            return;
        }

        const borrower = this.borrowers.find(b =>
            b.id.toLowerCase() === borrowerInput.toLowerCase() ||
            b.name.toLowerCase().includes(borrowerInput.toLowerCase()) ||
            b.email.toLowerCase() === borrowerInput.toLowerCase()
        );

        if (!borrower) {
            this.showNotification('Borrower not found', 'error');
            return;
        }

        const borrowerTransactions = this.transactions.filter(t => t.borrowerId === borrower.id);
        this.displayHistory(borrower, borrowerTransactions);
    }

    displayHistory(borrower, transactions) {
        const container = document.getElementById('historyResults');
        
        const borrowerInfo = `
            <div class="royal-card">
                <div class="card-body">
                    <div class="borrower-details">
                        <h4>${borrower.name}</h4>
                        <p><strong>ID:</strong> ${borrower.id}</p>
                        <p><strong>Email:</strong> ${borrower.email}</p>
                        <p><strong>Status:</strong> <span class="user-status ${borrower.status}">${borrower.status}</span></p>
                        <p><strong>Currently Borrowed:</strong> ${borrower.currentlyBorrowed} books</p>
                        <p><strong>Total Borrowed:</strong> ${borrower.totalBorrowed} books</p>
                    </div>
                </div>
            </div>
        `;

        if (transactions.length === 0) {
            container.innerHTML = borrowerInfo + '<div class="empty-state"><div class="empty-state-icon">📝</div><p>No transaction history</p></div>';
            return;
        }

        const transactionsList = transactions.map(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            return `
                <div class="royal-transaction-card">
                    <div class="transaction-header">
                        <span class="transaction-book">${book?.title || 'Unknown Book'}</span>
                        <span class="transaction-status ${transaction.status}">${transaction.status}</span>
                    </div>
                    <div class="transaction-info">
                        Borrowed: ${transaction.borrowDate} | Due: ${transaction.dueDate}
                        ${transaction.returnDate ? ` | Returned: ${transaction.returnDate}` : ''}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = borrowerInfo + '<h3 class="card-title">Transaction History</h3>' + transactionsList;
    }

    
    loadSearchPage() {
        this.loadCategoryFilter();
        this.searchBooks();
    }

    loadCategoryFilter() {
        const filter = document.getElementById('categoryFilter');
        const currentValue = filter.value;
        filter.innerHTML = '<option value="">All Categories</option>' + 
            this.categories.map(cat => `<option value="${cat}"${currentValue === cat ? ' selected' : ''}>${cat}</option>`).join('');
    }

    
    searchBooks() {
        const searchInput = document.getElementById('searchInput').value.toLowerCase();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const availabilityFilter = document.getElementById('availabilityFilter').value;
        
        let filteredBooks = this.books.filter(book => {
            
            const matchesQuery = !searchInput || 
                book.title.toLowerCase().includes(searchInput) ||
                book.author.toLowerCase().includes(searchInput) ||
                book.isbn.toLowerCase().includes(searchInput);
            
            
            const matchesCategory = !categoryFilter || book.category === categoryFilter;
            
            
            const matchesAvailability = !availabilityFilter || 
                (availabilityFilter === 'available' && book.availableCopies > 0) ||
                (availabilityFilter === 'borrowed' && book.availableCopies === 0);
            
            return matchesQuery && matchesCategory && matchesAvailability;
        });

        this.renderBooks(filteredBooks, 'searchResults');
    }

    renderBooks(books, containerId, showActions = false) {
        const container = document.getElementById(containerId);
        
        if (books.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📚</div><p>No books found</p></div>';
            return;
        }

        container.innerHTML = books.map(book => `
            <div class="royal-book-card">
                <div class="book-header">
                    <div>
                        <h3 class="book-title">${book.title}</h3>
                        <p class="book-author">by ${book.author}</p>
                    </div>
                    <span class="book-status ${book.availableCopies > 0 ? 'available' : 'borrowed'}">
                        ${book.availableCopies}/${book.totalCopies} Available
                    </span>
                </div>
                <div class="book-info">
                    <p><strong>ISBN:</strong> ${book.isbn}</p>
                    <p><strong>Category:</strong> ${book.category}</p>
                    <p><strong>Year:</strong> ${book.publishYear}</p>
                </div>
                <p class="book-description">${book.description}</p>
                ${showActions ? `
                    <div class="book-actions">
                        <button class="royal-btn royal-btn-sm royal-btn-secondary" onclick="library.editBook('${book.id}')">Edit</button>
                        <button class="royal-btn royal-btn-sm royal-btn-danger" onclick="library.deleteBook('${book.id}')">Delete</button>
                    </div>
                ` : ''}
            </div>
        `).join('');
    }

    loadManagePage() {
        this.renderBooks(this.books, 'manageResults', true);
        this.loadBookCategories();
    }

    loadBookCategories() {
        const select = document.getElementById('bookCategory');
        const currentValue = select.value;
        select.innerHTML = '<option value="">Select Category</option>' + 
            this.categories.map(cat => `<option value="${cat}"${currentValue === cat ? ' selected' : ''}>${cat}</option>`).join('');
    }

    openBookModal(bookId = null) {
        this.editingBookId = bookId;
        const modal = document.getElementById('bookModal');
        const title = document.getElementById('modalTitle');
        
        this.loadBookCategories();
        
        if (bookId) {
            const book = this.books.find(b => b.id === bookId);
            title.textContent = 'Edit Book';
            document.getElementById('bookTitle').value = book.title;
            document.getElementById('bookAuthor').value = book.author;
            document.getElementById('bookIsbn').value = book.isbn;
            document.getElementById('bookYear').value = book.publishYear;
            document.getElementById('bookCopies').value = book.totalCopies;
            document.getElementById('bookDescription').value = book.description;
            
            setTimeout(() => {
                document.getElementById('bookCategory').value = book.category;
            }, 10);
        } else {
            title.textContent = 'Add New Book';
            document.getElementById('bookForm').reset();
            setTimeout(() => {
                this.loadBookCategories();
            }, 10);
        }
        
        modal.classList.remove('hidden');
    }

    closeBookModal() {
        document.getElementById('bookModal').classList.add('hidden');
        document.getElementById('bookForm').reset();
        this.editingBookId = null;
    }

    saveBook() {
        const title = document.getElementById('bookTitle').value.trim();
        const author = document.getElementById('bookAuthor').value.trim();
        const isbn = document.getElementById('bookIsbn').value.trim();
        const category = document.getElementById('bookCategory').value;
        const year = parseInt(document.getElementById('bookYear').value) || null;
        const copies = parseInt(document.getElementById('bookCopies').value);
        const description = document.getElementById('bookDescription').value.trim();

        if (!title || !author || !isbn || !category || !copies) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        if (copies < 1) {
            this.showNotification('Total copies must be at least 1', 'error');
            return;
        }

        if (this.editingBookId) {
            const book = this.books.find(b => b.id === this.editingBookId);
            const borrowedCopies = book.totalCopies - book.availableCopies;
            
            if (copies < borrowedCopies) {
                this.showNotification(`Cannot reduce copies below ${borrowedCopies} (currently borrowed)`, 'error');
                return;
            }
            
            book.title = title;
            book.author = author;
            book.isbn = isbn;
            book.category = category;
            book.publishYear = year;
            book.totalCopies = copies;
            book.availableCopies = copies - borrowedCopies;
            book.description = description;
            
            this.showNotification('Book updated successfully', 'success');
        } else {
            if (this.books.find(b => b.isbn === isbn)) {
                this.showNotification('A book with this ISBN already exists', 'error');
                return;
            }
            
            const newBook = {
                id: 'BK' + String(this.books.length + 1).padStart(3, '0'),
                title, author, isbn, category,
                publishYear: year,
                totalCopies: copies,
                availableCopies: copies,
                description
            };
            this.books.push(newBook);
            this.showNotification('Book added successfully', 'success');
        }

        this.closeBookModal();
        this.loadManagePage();
        this.updateDashboard();
    }

    editBook(bookId) {
        this.openBookModal(bookId);
    }

    deleteBook(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (book.availableCopies < book.totalCopies) {
            this.showNotification('Cannot delete book with borrowed copies', 'error');
            return;
        }
        
        if (confirm('Are you sure you want to delete this book?')) {
            this.books = this.books.filter(b => b.id !== bookId);
            this.loadManagePage();
            this.updateDashboard();
            this.showNotification('Book deleted successfully', 'success');
        }
    }

    loadCategoriesPage() {
        const categoryCounts = this.categories.map(category => ({
            name: category,
            count: this.books.filter(book => book.category === category).length
        }));

        const container = document.getElementById('categoriesList');
        container.innerHTML = categoryCounts.map(category => `
            <div class="royal-category-card">
                <h3 class="category-name">${category.name}</h3>
                <div class="category-count">${category.count} books</div>
                <button class="royal-btn royal-btn-sm royal-btn-danger" onclick="library.deleteCategory('${category.name}')">Delete</button>
            </div>
        `).join('');
    }

    openCategoryModal() {
        document.getElementById('categoryModal').classList.remove('hidden');
    }

    closeCategoryModal() {
        document.getElementById('categoryModal').classList.add('hidden');
        document.getElementById('categoryForm').reset();
    }

    saveCategory() {
        const name = document.getElementById('categoryName').value.trim();
        if (!name) {
            this.showNotification('Please enter a category name', 'error');
            return;
        }

        if (this.categories.includes(name)) {
            this.showNotification('Category already exists', 'error');
            return;
        }

        this.categories.push(name);
        this.closeCategoryModal();
        this.loadCategoriesPage();
        this.loadCategories();
        this.showNotification('Category added successfully', 'success');
    }

    deleteCategory(categoryName) {
        const booksInCategory = this.books.filter(book => book.category === categoryName).length;
        if (booksInCategory > 0) {
            this.showNotification('Cannot delete category with existing books', 'error');
            return;
        }

        if (confirm(`Are you sure you want to delete the "${categoryName}" category?`)) {
            this.categories = this.categories.filter(cat => cat !== categoryName);
            this.loadCategoriesPage();
            this.loadCategories();
            this.showNotification('Category deleted successfully', 'success');
        }
    }

    loadCategories() {
        this.loadCategoryFilter();
        this.loadBookCategories();
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const messageEl = document.getElementById('notificationMessage');
        
        messageEl.textContent = message;
        notification.className = `royal-notification ${type}`;
        notification.classList.remove('hidden');
        
        setTimeout(() => {
            this.hideNotification();
        }, 5000);
    }

    hideNotification() {
        document.getElementById('notification').classList.add('hidden');
    }
}

const library = new RoyalLibrarySystem();