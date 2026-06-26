const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(express.json());

// instruction: setup cors
app.use(cors());

// connect to MongoDB using Mongoose
async function connectToMongoDB() {
  try {
    // wait for the MongoDB to connect
    await mongoose.connect("mongodb://localhost:27017/b17_cu6_pa");
    console.log("MongoDB is Connected");
  } catch (error) {
    console.log(error);
  }
}

connectToMongoDB();

// setup root route
app.get("/", (req, res) => {
  res.send("Happy coding!");
});

//  import all the route
const EventRoutes = require("./routes/course");
app.use("/courses", EventRoutes);
app.use("/enrollments", require("./routes/enrollment"));
app.use("/instructors", require("./routes/instructor"));

// Server listening
app.listen(port, () =>
  console.log(`Server started on port http://localhost:${port}`),
);
