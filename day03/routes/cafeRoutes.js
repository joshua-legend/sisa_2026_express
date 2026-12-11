export const cafeRouter = express.Router();

cafeRouter.get("/", (req, res) => {
  res.send({ name: "아메리카노", price: 1000 });
});

cafeRouter.get("/:id", (req, res) => {
  const { id } = req.params;
  res.send({ name: "아메리카노", price: 1000, id });
});

cafeRouter.post("/", (req, res) => {
  const { name, price } = req.body;
  res.send({ name, price });
});
