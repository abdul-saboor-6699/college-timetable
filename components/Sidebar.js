import { menuItems } from '../utils/data.js';

export class Sidebar {
    constructor(role, onNavigate, onLogout) {
        this.role = role;
        this.onNavigate = onNavigate;
        this.onLogout = onLogout;
        this.isCollapsed = false;
    }

    toggle() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('mobile-overlay');

        if (window.innerWidth < 768) {
            // Mobile Toggle
            sidebar.classList.toggle('mobile-open');
            const isOpen = sidebar.classList.contains('mobile-open');
            if (overlay) overlay.style.display = isOpen ? 'block' : 'none';
        } else {
            // Desktop Collapse/Expand
            this.isCollapsed = !this.isCollapsed;
            const content = document.getElementById('content-wrapper');

            if (this.isCollapsed) {
                sidebar.classList.add('collapsed');
                content.classList.remove('expanded');
                content.classList.add('collapsed');
            } else {
                sidebar.classList.remove('collapsed');
                content.classList.remove('collapsed');
                content.classList.add('expanded');
            }
        }

        // Trigger resize event to fix any charts or grids that depend on width
        window.dispatchEvent(new Event('resize'));
    }

    render() {
        const items = menuItems[this.role] || [];

        return `
            <aside id="sidebar" class="sidebar">
                <div class="sidebar-header">
                    <div class="d-flex align-items-center">
                        <div class="bg-primary text-white rounded p-1 d-flex align-items-center justify-content-center" style="width: 32px; height: 32px;">
                            <i data-lucide="graduation-cap" style="width: 20px; height: 20px;"></i>
                        </div>
                        <span class="logo-text text-dark">Timetable</span>
                    </div>
                </div>

                <nav class="flex-grow-1 py-3 overflow-y-auto">
                    <ul class="list-unstyled mb-0">
                        ${items.map((item, index) => `
                            <li>
                                <a href="#" class="nav-link ${index === 0 ? 'active' : ''}" data-view="${item.id}">
                                    <i data-lucide="${item.icon}" style="width: 20px; height: 20px;"></i>
                                    <span class="nav-text">${item.label}</span>
                                </a>
                            </li>
                        `).join('')}
                    </ul>
                </nav>

                <div class="p-3 border-top">
                    <button id="logout-btn" class="btn btn-link nav-link text-danger w-100 justify-content-start px-0">
                        <i data-lucide="log-out" style="width: 20px; height: 20px;"></i>
                        <span class="nav-text">Logout</span>
                    </button>
                </div>
            </aside>
            <div id="mobile-overlay" class="d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark opacity-50 z-3" style="display: none;"></div>
        `;
    }

    postRender() {
        // Bind events
        const navLinks = document.querySelectorAll('.nav-link[data-view]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // Remove active from all
                navLinks.forEach(l => l.classList.remove('active'));
                // Add to current
                // Handle click on icon or span inside a
                const target = e.currentTarget;
                target.classList.add('active');

                const viewId = target.getAttribute('data-view');
                if (this.onNavigate) this.onNavigate(viewId);

                // On mobile, close sidebar after click
                if (window.innerWidth < 768) {
                    document.getElementById('sidebar').classList.remove('mobile-open');
                    document.getElementById('mobile-overlay').style.display = 'none';
                }
            });
        });

        document.getElementById('logout-btn')?.addEventListener('click', () => {
            if (this.onLogout) this.onLogout();
        });

        // Mobile overlay click
        const overlay = document.getElementById('mobile-overlay');
        overlay?.addEventListener('click', () => {
            document.getElementById('sidebar').classList.remove('mobile-open');
            overlay.style.display = 'none';
        });

        lucide.createIcons();
    }
}
