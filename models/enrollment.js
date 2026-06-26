/*
    instruction: setup the enrollment schema according to the following requirements:
    - course: (ObjectId, ref: 'Course', required)
    - name: (String, required)
    - email: (String, required)
    - phone: (String, required)
    - enrollmentDate: (Date, default: Date.now)
*/

const { Schema, model } = require("mongoose");

const enrollmentSchema = new Schema({
  course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  enrollementDate: { type: Date, default: Date.now },
});

module.exports = model("Enrollment", enrollmentSchema);
