const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Users index");
});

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
