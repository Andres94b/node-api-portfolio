const express = require("express");
// const { PrismaClient } = require("./generated/prisma_client");
const pool = require("./config/db");
const port = 3000;

const app = express();
// const prisma = new PrismaClient();

app.use(express.json());

// app.get("/", async (req, res) => {
//   try {
//     // Await the asynchronous query to create the table
//     const result = await pool.query(
//       "CREATE TABLE IF NOT EXISTS Users( id INT NOT NULL PRIMARY KEY, userName VARCHAR(100))"
//     );
//     // Send a success message after the query is complete
//     res.send("Table 'Users' created successfully (or already existed).");
//   } catch (err) {
//     // If the query fails, catch the error and send an error message
//     console.error("Error creating table:", err);
//     res.status(500).send("Error creating table.");
//   }
// });

const userRouter = require("./controllers/user");

app.use("/user", userRouter);

app.listen(port);
