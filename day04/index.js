import express from "express";
import joi from "joi";

const app = express();
app.use(express.json());

const studentSchema = joi.object({
  name: joi.string().max(20).required(),
  age: joi.number().integer().min(0).max(150).required(),
  gender: joi.valid("male", "female").required(),
});

const validation = (req, res, next) => {
  const { error } = studentSchema.validate(req.body);
  if (error) return res.status(400).send({ message: error.message });
  next();
};

app.post("/student", validation, (req, res) => {
  res.send("학생 생성!");
});

app.listen(3000, () => {
  console.log("조이 킬각");
});
