/*
    instruction: This file defines the routes for managing course enrollments.
    - `GET /enrollments?course=xxx`: Get all enrollments for a specific course
    - `POST /enrollments`: Create a new enrollment for a course
*/

const express = require("express");
const router = express.Router();

const enrollmentController = require("../controllers/enrollment");

router.get("/", enrollmentController.getEnrollmentsByCourse);

router.post("/", enrollmentController.createEnrollment);

module.exports = router;
