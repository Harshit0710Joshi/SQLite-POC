const express = require("express");

const router = express.Router();

const taskController =
require("../controllers/taskController");

router.get(
    "/tasks",
    taskController.getTasks
);

router.post(
    "/sync",
    taskController.syncTasks
);

router.delete(
    "/clear",
    taskController.clearServer
);

module.exports = router;