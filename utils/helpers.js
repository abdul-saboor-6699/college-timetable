/**
 * DOM Utility functions and helpers
 */

// Helper to create elements with attributes and classes
export function createElement(tag, className, attributes = {}) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    for (const key in attributes) {
        if (key === 'text') {
            el.textContent = attributes[key];
        } else if (key === 'html') {
            el.innerHTML = attributes[key];
        } else if (typeof attributes[key] === 'function' && key.startsWith('on')) {
            const event = key.substring(2).toLowerCase();
            el.addEventListener(event, attributes[key]);
        } else {
            el.setAttribute(key, attributes[key]);
        }
    }
    return el;
}

export function formatTime(timeStr) {
    if (!timeStr) return '';
    // Assuming timeStr is "HH:MM", can add PM/AM formatting here if needed
    // Current data is already formatted nicely
    return timeStr;
}

export function getUserInitials(name) {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

export function getCurrentDateFormatted() {
    return new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
