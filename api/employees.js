import express from "express";
import employees, { addEmployee } from "#db/employees";

const router = express.Router(); 

router.route("/").get((req, res) => {
  res.send("Hello employees!");
});

router.route("/employees").get((req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.route("/employees/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.route("/employees/:id").get((req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

router.route("/").post((req, res,  next) => {
    if (!req.body)res.status(400).send("body required");

    const {name} = req.body;
    if (!name)res.status(400).send("name required");

    res.status(201).send(addEmployee(name))
});

export default router;