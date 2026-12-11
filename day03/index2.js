import express from "express";
import { a, b, bodyCheck, c } from "./middleware/func";

const app = express();

// 전역 미들웨어
app.use(bodyCheck);
app.use(b);
app.use(c);

app.get("/", (req, res) => {
  console.log("4번");
  res.send("끝!");
});

app.listen(3000, () => {
  console.log("미들웨어 서버");
});
