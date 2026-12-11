import express from "express";
import { cafeRouter } from "./routes/cafeRoutes";

const app = express();
app.use("/cafe", cafeRouter);
app.listen(3000, () => {
  console.log("라우터 연습");
});
