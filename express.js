const express = require("express");
const app = express();
const studentRoutes = require("./routes/studentRoutes");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
app.use(express.json());
app.use(logger);
app.use("/students", studentRoutes);
app.use(errorHandler);
app.listen(3001, function() {
    console.log("Server running on port 3001");
});