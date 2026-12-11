export const bodyCheck = (req, res, next) => {
  const { id } = req.body;
  if (!id) return res.send("ㅗㅗㅗㅗㅗㅗㅗㅗㅗㅗㅗㅗㅗㅗㅗ");
  next();
};
export const b = (req, res, next) => {
  const { id } = req.body;
  req.abc = Number(id);
  next();
};
export const c = (req, res, next) => {
  console.log("3번");
  next();
};
