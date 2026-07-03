const express = require("express");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

/*
==================================
TASK ROUTES
==================================
*/

app.use(taskRoutes);

/*
==================================
HEALTH CHECK
==================================
*/

app.get("/", (req, res) => {

    res.json({

        success: true,

        message: "SQLite Sync Server Running"

    });

});

/*
==================================
START SERVER
==================================
*/

const PORT = process.env.PORT || 3000;

app.listen(

    PORT,

    "0.0.0.0",

    () => {

        console.log(`🚀 Server running on port ${PORT}`);

    }

);