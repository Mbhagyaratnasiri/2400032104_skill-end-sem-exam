// Event Calendar Module
class EventCalendar {
    constructor() {
        this.events = [];
        this.currentMonth = new Date().getMonth();
        this.currentYear = new Date().getFullYear();
    }

    addEvent(date, title, description) {
        const event = {
            id: Date.now(),
            date: new Date(date),
            title: title,
            description: description
        };
        this.events.push(event);
        return { success: true, message: `Event "${title}" added successfully` };
    }

    getEventsForDate(date) {
        return this.events.filter(event => 
            event.date.toDateString() === new Date(date).toDateString()
        );
    }

    getEventsForMonth(month, year) {
        return this.events.filter(event =>
            event.date.getMonth() === month && event.date.getFullYear() === year
        );
    }

    deleteEvent(eventId) {
        this.events = this.events.filter(e => e.id !== eventId);
        return { success: true, message: 'Event deleted' };
    }

    getAllEvents() {
        return this.events.sort((a, b) => a.date - b.date);
    }

    getNextEvent() {
        const now = new Date();
        return this.events.find(event => event.date > now);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EventCalendar;
}
