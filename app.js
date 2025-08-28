import express from "express";
import employees from "#api/employees";

const app = express();

app.use(express.json());

app.use("/employees", employees)

app.use((err, req, res, next) => {
  res.status(500).send("Something went wrong")
})

export default app;