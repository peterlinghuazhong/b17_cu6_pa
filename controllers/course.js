/*
    Instruction: setup the course controller with the following functions:
    - getCourses - Retrieve all courses (use `populate()` to get instructor details)
    - getCourse - Retrieve a specific course (use `populate()` to get instructor details)
    - AddNewCourse - Add a new course
    - updateCourse - Update a course
    - deleteCourse - Delete a course
*/

const Course = require("../models/course");

const getCourses = async (req, res) => {
  try {
    const {
      type,
      category,
      sortBy = "startDate",
      sort = "asc",
      page = 1,
      limit = 10,
    } = req.query;

    const parsedPage = Math.max(parseInt(page) || 1, 1);
    const parsedLimit = Math.max(parseInt(limit) || 10, 1);
    const skip = (parsedPage - 1) * parsedLimit;

    const filter = {};
    if (category) {
      filter.category = category;
    }

    let sortOption = {};
    if (["title", "startDate"].includes(sortBy)) {
      sortOption[sortBy] = sort === "desc" ? -1 : 1;
    }

    const course = await Course.find(filter)
      .populate("instructor")
      .sort(sortOption)
      .skip(skip)
      .limit(parsedLimit);

    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getCourse = async (req, res) => {
  try {
    const course = await course
      .findById(req.params.id)
      .populate("instructor", "name expertise email");
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  } catch (error) {
    res.status(400).json({ message: "Invalid course ID" });
  }
};

const AddNewCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid course ID" });
  }
};

module.exports = {
  getCourses,
  getCourse,
  AddNewCourse,
  updateCourse,
  deleteCourse,
};
