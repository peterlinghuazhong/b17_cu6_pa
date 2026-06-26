/*
    instruction: setup the controller functions to handle course enrollments
    - getEnrollmentsByCourse - Retrieve all enrollments for a specific course (use `populate()` to get course details)
    - createEnrollment - Create a new enrollment for a course (ensure no duplicate enrollments for the same email and course)
*/

const Enrollment = require("../models/enrollment");

const getEnrollmentsByCourse = async (req, res) => {
  try {
    const { course } = req.query;
    const filter = {};
    if (course) filter.course = course;
    const enrollment = await Enrollment.find(filter).populate("course");
    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createEnrollment = async (req, res) => {
  try {
    const { course, name, email, phone, enrollementDate } = req.body;
    const existing = await Enrollment.findOne({ course, email });
    if (existing) {
      return res
        .status(409)
        .json({ error: "This email is already registered for this course" });
    }
    const newEnrollment = new Enrollment({
      course,
      name,
      email,
      phone,
      enrollementDate,
    });
    await newEnrollment.save();
    res.status(201).json(newEnrollment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { getEnrollmentsByCourse, createEnrollment };
