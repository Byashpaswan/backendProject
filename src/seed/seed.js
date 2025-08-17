
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const dbConnect=require('../../src/db/connection.')

const User = require("../db/user/user");
const Project = require("../db/project/project");
const Task = require("../db/task/task");

dotenv.config({ path: '.env'});

const seed = async () => {
  try {
     await dbConnect()
    console.log(" DB Connected for seeding");

    // Clear existing data
    await User.deleteAll();
    await Project.deleteAll();
    await Task.deleteAll();

    // Create test user
    const hashedPassword = await bcrypt.hash("Test@123", 10);
    const user = await User.create({
      email: "test@example.com",
      password: hashedPassword,
    });

    console.log("👤 User created:", user.email);

    // Create 2 projects
    const projects = await Project.insertMany([
      { title: "Project Alpha", description: "First demo project", user: user._id },
      { title: "Project Beta", description: "Second demo project", user: user._id },
    ]);

    console.log("📁 Projects created:", projects.map((p) => p.title).join(", "));

    // Create 3 tasks for each project
    for (const project of projects) {
      await Task.insertMany([
        { title: "Task 1", description: "Do something", status: "todo", project: project._id },
        { title: "Task 2", description: "Work in progress", status: "in-progress", project: project._id },
        { title: "Task 3", description: "Finish up", status: "done", project: project._id },
      ]);
    }

    console.log(" Tasks created");

    console.log(" Seeding completed!");
    process.exit(0);
  } catch (err) {
    console.error(" Seeding failed", err);
    process.exit(1);
  }
};

seed();
