// Course Registration Module
class CourseRegistration {
    constructor() {
        this.registeredCourses = [];
        this.availableCourses = [
            { id: 1, name: 'Introduction to JavaScript', credits: 3 },
            { id: 2, name: 'Web Development Basics', credits: 4 },
            { id: 3, name: 'Database Design', credits: 3 },
            { id: 4, name: 'Advanced CSS', credits: 2 }
        ];
    }

    registerCourse(courseId) {
        const course = this.availableCourses.find(c => c.id === courseId);
        if (course && !this.registeredCourses.find(c => c.id === courseId)) {
            this.registeredCourses.push(course);
            return { success: true, message: `Successfully registered for ${course.name}` };
        }
        return { success: false, message: 'Course not found or already registered' };
    }

    getRegisteredCourses() {
        return this.registeredCourses;
    }

    getTotalCredits() {
        return this.registeredCourses.reduce((total, course) => total + course.credits, 0);
    }

    unregisterCourse(courseId) {
        this.registeredCourses = this.registeredCourses.filter(c => c.id !== courseId);
        return { success: true, message: 'Course unregistered' };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CourseRegistration;
}
