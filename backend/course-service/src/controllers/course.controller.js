const courseService = require('../services/course.service');
const CourseDTO = require('../dto/course.dto');

exports.createCourse = async (req, res) => {
  try {
    const course = await courseService.createCourse(req.body);
    res.status(201).json(new CourseDTO(course));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    const dtos = courses.map(course => new CourseDTO(course));
    res.json(dtos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};