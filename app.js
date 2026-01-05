import { Sidebar } from './components/Sidebar.js';
import { Navigation } from './components/Navigation.js';
import { Login } from './views/Login.js';
import { AdminDashboard } from './views/AdminDashboard.js';
import { TeacherDashboard } from './views/TeacherDashboard.js';
import { StudentDashboard } from './views/StudentDashboard.js';
import { CRDashboard } from './views/CRDashboard.js';
import { ClassesView, TeachersView, SubjectsView, RoomsView, PeriodsView } from './views/ListViews.js';
import { TimetableView } from './views/TimetableView.js';
import { LiveMonitorView } from './views/LiveMonitorView.js';
import { AnalyticsView } from './views/AnalyticsView.js';


class App {
    constructor() {
        this.appContainer = document.getElementById('app');
        this.state = {
            currentUser: null,
            currentView: 'dashboard'
        };
        this.init();
    }

    init() {
        // Check session or local storage if needed, for now start at login
        this.renderLogin();
    }

    renderLogin() {
        this.appContainer.innerHTML = ''; // Clear app
        const loginView = new Login((user) => this.handleLogin(user));
        this.appContainer.innerHTML = loginView.render();
        loginView.postRender();
    }

    handleLogin(user) {
        this.state.currentUser = user;
        this.renderMainLayout();
    }

    handleLogout() {
        this.state.currentUser = null;
        this.renderLogin();
    }

    async renderMainLayout() {
        this.appContainer.innerHTML = `
            <div class="main-wrapper">
                <div id="sidebar-container"></div>
                <div id="content-wrapper" class="content-wrapper expanded">
                    <div id="header-container"></div>
                    <main id="main-content" class="main-content bg-light"></main>
                </div>
            </div>
        `;

        // Render Sidebar
        this.sidebar = new Sidebar(
            this.state.currentUser.role,
            (viewId) => this.navigateTo(viewId),
            () => this.handleLogout()
        );
        document.getElementById('sidebar-container').innerHTML = this.sidebar.render();
        this.sidebar.postRender();

        // Render Header
        this.navigation = new Navigation(
            this.state.currentUser,
            () => this.sidebar.toggle()
        );
        document.getElementById('header-container').innerHTML = this.navigation.render();
        this.navigation.postRender();

        // Initial View
        this.navigateTo('dashboard');
    }

    async navigateTo(viewId) {
        this.state.currentView = viewId;
        const contentEl = document.getElementById('main-content');

        // Update Title
        if (this.navigation) {
            // Logic to get label from ID can be added here or inside Navigation
            const titles = {
                'dashboard': 'Dashboard',
                'classes': 'Classes & Sections',
                'teachers': 'Teachers',
                'subjects': 'Subjects',
                'rooms': 'Rooms & Labs',
                'periods': 'Bell Schedule',
                'timetable': 'Timetable Engine',
                'live-monitor': 'Live Lecture Monitor',
                'analytics': 'Reports & Analytics'
            };
            this.navigation.updateTitle(titles[viewId] || viewId.charAt(0).toUpperCase() + viewId.slice(1));
        }

        // Render View based on ID and Role
        let viewComponent;
        const role = this.state.currentUser.role;

        if (viewId === 'dashboard') {
            switch (role) {
                case 'admin': viewComponent = new AdminDashboard(); break;
                case 'teacher': viewComponent = new TeacherDashboard(); break;
                case 'cr': viewComponent = new CRDashboard(); break;
                case 'student': viewComponent = new StudentDashboard(); break;
            }
        }
        // Admin specific views
        else if (role === 'admin') {
            switch (viewId) {
                case 'classes': viewComponent = new ClassesView(); break;
                case 'teachers': viewComponent = new TeachersView(); break;
                case 'subjects': viewComponent = new SubjectsView(); break;
                case 'rooms': viewComponent = new RoomsView(); break;
                case 'periods': viewComponent = new PeriodsView(); break;
                case 'timetable': viewComponent = new TimetableView(); break;
                case 'live-monitor': viewComponent = new LiveMonitorView(); break;
                case 'analytics': viewComponent = new AnalyticsView(); break;
            }
        }

        if (viewComponent) {
            contentEl.innerHTML = viewComponent.render();
            if (viewComponent.postRender) viewComponent.postRender();
        } else {
            contentEl.innerHTML = `
                <div class="h-100 d-flex flex-column align-items-center justify-content-center text-secondary">
                    <i data-lucide="construction" style="width: 48px; height: 48px;" class="mb-3 text-secondary-emphasis"></i>
                    <h3 class="h5">Module Under Construction</h3>
                    <p>The module '${viewId}' is not yet implemented for your role.</p>
                </div>
            `;
            lucide.createIcons();
        }

        // Re-init icons for new content
        lucide.createIcons();
    }
}

// Start App
window.app = new App();
