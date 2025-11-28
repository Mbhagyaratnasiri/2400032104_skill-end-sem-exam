// Main application file
console.log('Course Management System Initialized');

// Initialize modules
const courseReg = new CourseRegistration();
const eventCal = new EventCalendar();

// Application initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('Application loaded');
    // Initialize UI controls and hidden sections
    initializeUI();
});

function initializeUI() {
    const app = document.getElementById('app');

    // Create course registration section (hidden by default)
    const courseSection = document.createElement('div');
    courseSection.className = 'section hidden';
    courseSection.id = 'course-section';
    courseSection.innerHTML = `
        <h2>Course Registration</h2>
        <div id="course-info"></div>
    `;

    // Create event calendar section (hidden by default)
    const eventSection = document.createElement('div');
    eventSection.className = 'section hidden';
    eventSection.id = 'event-section';
    eventSection.innerHTML = `
        <h2>Event Calendar</h2>
        <div id="event-info"></div>
    `;

    app.appendChild(courseSection);
    app.appendChild(eventSection);

    // Wire up feature buttons
    const btnCourse = document.getElementById('btn-course');
    const btnEvent = document.getElementById('btn-event');

    if (btnCourse) {
        btnCourse.addEventListener('click', () => {
            toggleSection('course');
            if (!courseSection.dataset.initialized) {
                populateCourseInfo();
            }
        });
    }

    if (btnEvent) {
        btnEvent.addEventListener('click', () => {
            toggleSection('event');
            if (!eventSection.dataset.initialized) {
                populateEventInfo();
            }
        });
    }
}

function toggleSection(name) {
    const courseEl = document.getElementById('course-section');
    const eventEl = document.getElementById('event-section');

    if (name === 'course') {
        courseEl.classList.toggle('hidden');
    } else if (name === 'event') {
        eventEl.classList.toggle('hidden');
    }
}

function populateCourseInfo() {
    const info = document.getElementById('course-info');
    const courses = courseReg.availableCourses || [];

    const list = document.createElement('div');
    list.innerHTML = `<p>Available courses:</p><ul>${courses.map(c => `<li>${c.name} (${c.credits} credits)</li>`).join('')}</ul>`;

    const regCount = document.createElement('p');
    regCount.textContent = `Registered courses: ${courseReg.getRegisteredCourses().length} — Total credits: ${courseReg.getTotalCredits()}`;

    info.appendChild(list);
    info.appendChild(regCount);
    document.getElementById('course-section').dataset.initialized = '1';
}

function populateEventInfo() {
    const info = document.getElementById('event-info');
    const next = eventCal.getNextEvent();

    const upcoming = document.createElement('div');
    if (next) {
        upcoming.innerHTML = `<p>Next Event: ${next.title} on ${next.date.toDateString()}</p>`;
    } else {
        upcoming.innerHTML = `<p>No upcoming events.</p>`;
    }

    info.appendChild(upcoming);
    document.getElementById('event-section').dataset.initialized = '1';
}
