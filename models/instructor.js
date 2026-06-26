/*
    instruction: setup the instructor schema according to the following requirements:
    - name: (String, required)
    - expertise: (String) - Area of expertise or specialization
    - email: (String) - Contact email for the instructor
*/
const { Schema, model } = require("mongoose");

const instructorSchema = new Schema({
  name: { type: String, required: true },
  expertise: { type: String },
  email: { type: String },
});

module.exports = model("Instructor", instructorSchema);
