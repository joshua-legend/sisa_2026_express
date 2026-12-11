import express from "express";
import { checkTicket, goToAirport, goToJAGate, goToUSGate, security } from "./middleware/airport.js";

const app = express();
app.use(express.json()); //
app.use(goToAirport);
app.use(checkTicket);
app.use(security);

app.post("/japan", goToJAGate, (req, res) => {
  res.send("일본으루~");
});
app.post("/usa", goToUSGate, (req, res) => {
  res.send("미국으루~");
});

app.listen(3000, () => {
  console.log("공항 검색");
});
