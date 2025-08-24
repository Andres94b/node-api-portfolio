const express = require("express");
const router = express.Router();
// const pool = require("../config/db");

router.get("/", async (req, res) => {
  // res.send("Users index");
  const user = await pool.query("select * from Users");
  res.send(user);
});

// router.post("/", async (req, res) => {
//   const { id, name } = req.body;
//   try {
//     // Use a parameterized query with $1 and $2 placeholders
//     const result = await pool.query(
//       `INSERT INTO Users (id, username) VALUES ($1, $2) RETURNING *`,
//       [id, name]
//     );

//     // Send a success response with the inserted data
//     res.status(201).send(result.rows[0]);
//   } catch (err) {
//     // Catch any errors and send an appropriate error response
//     console.error("Error inserting data:", err);
//     res.status(500).send("An error occurred while inserting data.");
//   }
// });

router
  .route("/:id")
  .get((req, res) => {
    res.send(`getting user with id ${req.params.id}`);
  })
  .put((req, res) => {
    res.send(`Updating user with id ${req.params.id}`);
  })
  .delete((req, res) => {
    res.send(`Deleting user with id ${req.params.id}`);
  });

router.param("id", (req, res, next, id) => {
  console.log(`User with id ${id} is being accessed`);
  next(); // Neccesary for continuing after this middleware function
});
module.exports = router;
