import { classes, teachers, subjects, rooms, periods } from '../utils/data.js';

class BaseListView {
    constructor(title, description, icon) {
        this.title = title;
        this.description = description;
        this.icon = icon;
    }

    renderShell(content) {
        return `
            <div class="container-fluid p-0">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 class="h4 fw-bold text-dark mb-1">${this.title}</h2>
                        <p class="text-secondary mb-0">${this.description}</p>
                    </div>
                    <button class="btn btn-primary d-flex align-items-center gap-2 rounded-3 shadow-sm">
                        <i data-lucide="plus" style="width: 18px; height: 18px;"></i>
                        <span class="d-none d-sm-inline">Add New</span>
                    </button>
                </div>
                
                <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div class="card-body p-0">
                        <div class="table-responsive">
                            ${content}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    postRender() {
        lucide.createIcons();
    }
}

export class ClassesView extends BaseListView {
    constructor() {
        super('Classes & Sections', 'Manage all academic classes', 'graduation-cap');
    }

    render() {
        const tableLines = classes.map(c => `
            <tr>
                <td class="ps-4 py-3 fw-bold text-dark">${c.name}</td>
                <td class="py-3">${c.department}</td>
                <td class="py-3">${c.year}</td>
                <td class="py-3">${c.section}</td>
                <td class="py-3"><span class="badge bg-light text-secondary border">${c.strength} Students</span></td>
                <td class="pe-4 py-3 text-end">
                    <button class="btn btn-sm btn-light border p-2 rounded-3 text-secondary hover-primary"><i data-lucide="edit-2" style="width: 16px;"></i></button>
                    <button class="btn btn-sm btn-light border p-2 rounded-3 text-danger hover-danger ms-1"><i data-lucide="trash-2" style="width: 16px;"></i></button>
                </td>
            </tr>
        `).join('');

        const content = `
            <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                    <tr>
                        <th class="ps-4 py-3 text-secondary small fw-bold text-uppercase">Class Name</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Department</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Year</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Section</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Strength</th>
                        <th class="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>${tableLines}</tbody>
            </table>
        `;
        return this.renderShell(content);
    }
}

export class TeachersView extends BaseListView {
    constructor() {
        super('Teachers', 'Faculty directory and management', 'users');
    }

    render() {
        const tableLines = teachers.map(t => `
            <tr>
                <td class="ps-4 py-3">
                    <div class="d-flex align-items-center gap-3">
                        <div class="rounded-circle bg-primary-subtle text-primary fw-bold d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                            ${t.name.charAt(0)}
                        </div>
                        <div>
                            <div class="fw-bold text-dark">${t.name}</div>
                            <div class="small text-secondary">${t.email}</div>
                        </div>
                    </div>
                </td>
                <td class="py-3"><span class="badge bg-info-subtle text-info border border-info-subtle">${t.subject}</span></td>
                <td class="py-3 text-secondary font-monospace small">${t.id}</td>
                <td class="pe-4 py-3 text-end">
                    <button class="btn btn-sm btn-light border p-2 rounded-3 text-secondary hover-primary"><i data-lucide="edit-2" style="width: 16px;"></i></button>
                    <button class="btn btn-sm btn-light border p-2 rounded-3 text-danger hover-danger ms-1"><i data-lucide="trash-2" style="width: 16px;"></i></button>
                </td>
            </tr>
        `).join('');

        const content = `
            <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                    <tr>
                        <th class="ps-4 py-3 text-secondary small fw-bold text-uppercase">Teacher</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Specialization</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">ID</th>
                        <th class="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>${tableLines}</tbody>
            </table>
        `;
        return this.renderShell(content);
    }
}

export class SubjectsView extends BaseListView {
    constructor() {
        super('Subjects', 'Course catalog and codes', 'book-open');
    }

    render() {
        const tableLines = subjects.map(s => `
            <tr>
                <td class="ps-4 py-3">
                    <span class="badge bg-light text-dark border font-monospace">${s.code}</span>
                </td>
                <td class="py-3 fw-bold text-dark">${s.name}</td>
                <td class="po-4 py-3 text-end">
                    <button class="btn btn-sm btn-light border p-2 rounded-3 text-secondary hover-primary"><i data-lucide="edit-2" style="width: 16px;"></i></button>
                </td>
            </tr>
        `).join('');

        const content = `
             <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                    <tr>
                        <th class="ps-4 py-3 text-secondary small fw-bold text-uppercase">Code</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Subject Name</th>
                        <th class="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>${tableLines}</tbody>
            </table>
        `;
        return this.renderShell(content);
    }
}

export class RoomsView extends BaseListView {
    constructor() {
        super('Rooms & Labs', 'Manage physical spaces', 'door-open');
    }

    render() {
        const tableLines = rooms.map(r => {
            const isLab = r.name.toLowerCase().includes('lab');
            return `
            <tr>
                <td class="ps-4 py-3">
                    <div class="d-flex align-items-center gap-2">
                        <i data-lucide="${isLab ? 'flask-conical' : 'square'}" class="${isLab ? 'text-indigo' : 'text-secondary'}" style="width: 18px;"></i>
                        <span class="fw-bold text-dark">${r.name}</span>
                    </div>
                </td>
                <td class="py-3"><span class="badge ${isLab ? 'bg-indigo-subtle text-indigo' : 'bg-secondary-subtle text-secondary'} rounded-pill text-uppercase" style="font-size: 0.7rem;">${isLab ? 'Laboratory' : 'Classroom'}</span></td>
                <td class="pe-4 py-3 text-end">
                    <button class="btn btn-sm btn-light border p-2 rounded-3 text-secondary hover-primary"><i data-lucide="settings" style="width: 16px;"></i></button>
                </td>
            </tr>
            `;
        }).join('');

        const content = `
             <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                    <tr>
                        <th class="ps-4 py-3 text-secondary small fw-bold text-uppercase">Room Name</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Type</th>
                        <th class="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>${tableLines}</tbody>
            </table>
        `;
        return this.renderShell(content);
    }
}

export class PeriodsView extends BaseListView {
    constructor() {
        super('Bell Schedule', 'Configure class timings', 'clock');
    }

    render() {
        const tableLines = periods.map(p => `
            <tr class="${p.isBreak ? 'bg-warning-subtle' : ''}">
                <td class="ps-4 py-3 fw-bold text-dark">${p.name}</td>
                <td class="py-3">
                    <span class="badge bg-white border text-dark font-monospace">${p.startTime} - ${p.endTime}</span>
                </td>
                <td class="py-3">
                    ${p.isBreak ? '<span class="badge bg-warning text-dark">Break</span>' : '<span class="badge bg-success-subtle text-success">Academic</span>'}
                </td>
                 <td class="pe-4 py-3 text-end">
                    <button class="btn btn-sm btn-light border p-2 rounded-3 text-secondary hover-primary"><i data-lucide="edit-2" style="width: 16px;"></i></button>
                </td>
            </tr>
        `).join('');

        const content = `
             <table class="table table-hover align-middle mb-0">
                <thead class="bg-light">
                    <tr>
                        <th class="ps-4 py-3 text-secondary small fw-bold text-uppercase">Period</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Timing</th>
                        <th class="py-3 text-secondary small fw-bold text-uppercase">Type</th>
                        <th class="pe-4 py-3 text-secondary small fw-bold text-uppercase text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>${tableLines}</tbody>
            </table>
        `;
        return this.renderShell(content);
    }
}
