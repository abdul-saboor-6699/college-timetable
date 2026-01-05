// Login View

export class Login {
    constructor(onLogin) {
        this.onLogin = onLogin;
        this.selectedRole = null;
        this.roles = [
            { id: 'admin', label: 'Administrator', icon: 'shield', color: '#3b82f6' },
            { id: 'teacher', label: 'Teacher', icon: 'graduation-cap', color: '#14b8a6' },
            { id: 'student', label: 'Student', icon: 'user', color: '#f59e0b' },
            { id: 'cr', label: 'Class Rep', icon: 'users', color: '#8b5cf6' }
        ];
    }

    render() {
        return `
            <div class="container-fluid min-vh-100 p-0">
                <div class="row h-100 g-0">
                    <!-- Left Side: Hero/Image -->
                    <div class="col-lg-7 d-none d-lg-block position-relative bg-light">
                        <div class="position-absolute top-0 start-0 w-100 h-100" style="
                            background-image: url('https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80');
                            background-size: cover;
                            background-position: center;
                            filter: brightness(0.9);
                        "></div>
                        <div class="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-40 d-flex flex-column justify-content-end p-5 text-white">
                            <h1 class="display-4 fw-bold mb-3">College Timetable<br>Management System</h1>
                            <p class="h5 fw-light text-white-50" style="max-width: 500px;">Streamline academic scheduling, track real-time attendance, and manage campus resources efficiently.</p>
                        </div>
                    </div>

                    <!-- Right Side: Login Form -->
                    <div class="col-lg-5 bg-white d-flex align-items-center justify-content-center position-relative">
                        <div class="w-100 p-5 p-lg-5" style="max-width: 500px;">
                            <div class="text-center mb-5 d-lg-none">
                                <h2 class="h4 fw-bold text-primary">Timetable System</h2>
                            </div>

                            <div class="mb-4">
                                <h3 class="h2 fw-bold text-dark mb-1">Welcome Back</h3>
                                <p class="text-secondary">Please select your role to continue</p>
                            </div>

                            <div class="d-grid gap-3 mb-4">
                                ${this.roles.map(role => `
                                    <button class="btn btn-outline-light text-start p-3 d-flex align-items-center gap-3 border transition-all role-select-btn group" 
                                            onclick="window.handleRoleSelect('${role.id}')"
                                            id="btn-${role.id}">
                                        <div class="rounded-3 p-2 d-flex align-items-center justify-content-center transition-colors group-hover-white" 
                                             style="background-color: ${role.color}15; color: ${role.color};">
                                            <i data-lucide="${role.icon}" style="width: 20px; height: 20px;"></i>
                                        </div>
                                        <div class="flex-grow-1">
                                            <h6 class="mb-0 fw-bold text-dark group-hover-primary-text transition-colors">${role.label}</h6>
                                        </div>
                                        <i data-lucide="chevron-right" class="text-secondary opacity-50 group-hover-opacity-100 transition-opacity"></i>
                                    </button>
                                `).join('')}
                            </div>

                            <div class="form-floating mb-3">
                                <input type="email" class="form-control bg-light border-0" id="email" placeholder="name@example.com" value="admin@college.edu">
                                <label for="email" class="text-secondary">Email address</label>
                            </div>
                            <div class="form-floating mb-4">
                                <input type="password" class="form-control bg-light border-0" id="password" placeholder="Password" value="password">
                                <label for="password" class="text-secondary">Password</label>
                            </div>

                            <button class="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-sm mb-4" id="login-submit">
                                Sign In to Dashboard
                            </button>
                            
                            <p class="text-center text-secondary small mb-0">
                                Need help? <a href="#" class="text-primary text-decoration-none">Contact Support</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    postRender() {
        lucide.createIcons();

        let selectedRoleId = 'admin'; // Default

        // Define global handler for inline clicks
        window.handleRoleSelect = (roleId) => {
            selectedRoleId = roleId;
            document.querySelectorAll('.role-select-btn').forEach(btn => {
                btn.classList.remove('border-primary', 'bg-primary-subtle');
                btn.classList.add('border');
            });
            const btn = document.getElementById(`btn-${roleId}`);
            if (btn) {
                btn.classList.remove('border');
                btn.classList.add('border-primary', 'bg-primary-subtle');
            }
        };

        // Select default
        window.handleRoleSelect('admin');

        document.getElementById('login-submit').addEventListener('click', () => {
            const user = {
                id: 'U1',
                name: this.roles.find(r => r.id === selectedRoleId).label + ' User',
                role: selectedRoleId,
                email: document.getElementById('email').value
            };
            this.onLogin(user);
        });
    }
}
