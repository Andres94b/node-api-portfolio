const express = require("express");
const app = express();
const port = 3000;

const userRouter = require("./controllers/user");
app.use("/user", userRouter);

app.listen(port);
