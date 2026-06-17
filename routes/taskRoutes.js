const express = require("express");
const fs = require("fs");
const verifyToken = require("../middleware/auth");

const router = express.Router();

router.get("/", verifyToken, (req, res) => {

  const tasks = JSON.parse(
    fs.readFileSync("./data/tasks.json")
  );

  if (req.user.role === "admin") {
    return res.json(tasks);
  }

  const userTasks = tasks.filter(
    (task) => task.assignedTo === req.user.id
  );

  res.json(userTasks);
});

module.exports = router;