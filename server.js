const express = require("express");
const app = express();

app.use(express.static(__dirname));

app.get("/projects", (req, res) => {
  res.json([
    {
      title: "Calculator App",
      description: "Simple calculator using JavaScript"
    },
    {
      title: "To Do List",
      description: "Task management application"
    },
    {
      title: "Portfolio Website",
      description: "My personal portfolio project"
    }
  ]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});