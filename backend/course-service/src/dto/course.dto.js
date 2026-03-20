class CourseDTO {
    constructor(course) {
        this.id = course.id;
        this.title = course.title;
        this.description = course.description;
        this.teacherId = course.teacherId;
        this.createdAt = course.createdAt;
    }
}
module.exports = CourseDTO;