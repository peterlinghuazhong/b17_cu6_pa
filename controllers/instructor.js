/*
    instruction: setup the instructor controller with the following functions:
    - getInstructors - Retrieve all instructors
    - getInstructor - Retrieve a specific instructor
    - AddNewInstructor - Add a new instructor
    - updateInstructor - Update an instructor
    - deleteInstructor - Delete an instructor
*/

const Instructor = require("../models/instructor");

const getInstructors = async (req, res) => {
  try {
    const instructor = await Instructor.find().sort({ _id: -1 });
    res.json(instructor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.findById(req.params.id);
    if (!instructor)
      return res.status(404).json({ error: "Instructor not found" });
    res.json(instructor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addInstructor = async (req, res) => {
  try {
    const { name, expertise, email } = req.body;
    const newInstructor = new Instructor({ name, expertise, email });
    await newInstructor.save();
    res.status(201).json(newInstructor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const updateInstructor = async (req, res) => {
  try {
    const { name, expertise, email } = req.body;
    const updated = await Instructor.findByIdAndUpdate(
      req.params.id,
      { name, expertise, email },
      { new: true, runValidators: true },
    );
    if (!updated)
      return res.status(404).json({ error: "Instructor not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteInstructor = async (req, res) => {
  try {
    const deleted = await Instructor.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ error: "Instructor not found" });
    res.json({ message: "Instructor deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getInstructors,
  getInstructor,
  addInstructor,
  updateInstructor,
  deleteInstructor,
};
