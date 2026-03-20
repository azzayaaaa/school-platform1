const prisma = require('../lib/prisma');

class CourseService {
    async create(data) {
        return await prisma.course.create({
            data: {
                title: data.title,
                description: data.description,
                teacherId: parseInt(data.teacherId)
            }
        });
    }

    async getAll() {
        return await prisma.course.findMany();
    }
}
module.exports = new CourseService();