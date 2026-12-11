import express from "express";
import mysql from "mysql2/promise";

const app = express();
app.use(express.json()); // body(JSON)을 읽을려면 필수

const db = await mysql.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  database: "studycafe",
  password: "1234",
});

app.get("/", (req, res) => {
  res.send("<h1>스터디 카페!</h1>");
});

// 입력검증 만들기
// 모든 좌석 db 가져오기
// GET /seats?alphabet=[a/b/c/d/e]&isActived=[true/false]
// alphabet,isActived 유효성 검증
app.get("/seats", async (req, res) => {
  const { alphabet, isActived } = req.query;

  if (alphabet && !["a", "b", "c", "d", "e"].includes(alphabet)) {
    return res.status(400).send("alphabet은 a~e만 가능합니다.");
  }
  if (isActived && !["true", "false"].includes(isActived)) {
    return res.status(400).send("isActived은 true 또는 false만 가능합니다.");
  }

  const seatPrefix = alphabet ? alphabet + "%" : null;
  const active = isActived ? isActived === "true" : null;

  const sql = `
    select * from seats
    where (? is null or seat_number like ?)
      and (? is null or is_active = ?)
  `;

  const [rows] = await db.query(sql, [seatPrefix, seatPrefix, active, active]);
  return res.send(rows);
});

// GET /seats/id
// 해당 좌석 가져오기
// id 유효성 검증
app.get("/seats/:id", async (req, res) => {
  const id = +req.params.id;
  if (Number.isNaN(id)) {
    return res.status(404).send("id는 숫자여야 합니다.");
  }
  if (Number.isInteger(id)) {
    return res.status(404).send("id는 정수여야 합니다.");
  }
  if (id < 1) {
    return res.status(404).send("id는 1이상 정수여야 합니다.");
  }
  const [rows] = await db.query("select * from seats where id = ?", [id]);
  res.send(rows[0]);
});

// 사용자: get 전체 가져오기/ get 상세 가져오기
app.get("/users", async (req, res) => {
  const sql = `
    select * from users
  `;
  const [rows] = await db.query(sql);
  return res.send(rows);
});

app.get("/users/:id", async (req, res) => {
  const id = +req.params.id;
  if (Number.isNaN(id)) {
    return res.status(404).send("id는 숫자여야 합니다.");
  }
  if (Number.isInteger(id)) {
    return res.status(404).send("id는 정수여야 합니다.");
  }
  if (id < 1) {
    return res.status(404).send("id는 1이상 정수여야 합니다.");
  }
  const [rows] = await db.query("select * from users where id = ?", [id]);
  res.send(rows[0]);
});

app.post("/users", async (req, res) => {
  const { name, phone } = req.body;
  //1. name,phone 존재함? 없으면 둘이 필수라는 메세지 필요!
  if (!name || !phone) {
    return res.status(400).send({ message: "name과 phone은 필수입니다." });
  }
  //2. 이름이 20글자 이하임? 아니면 이름은 20자 이하여야함 메세지 필요!
  if (name.length > 20) {
    return res.status(400).send({ message: "name의 길이가 20글자 이하여야 합니다." });
  }
  //3. 전화번호 0104글자4글자 임? 아니면 전화번호형식에 맞춰주세요 메시지 필요!
  if (!/^010\d{8}$/.test(phone)) {
    return res.status(400).send({ message: "전화번호 형식에 맞춰주세요." });
  }
  const [rows] = await db.query(`insert into users (name, phone) values (?, ?)`, [name, phone]);
  return res.status(201).send("사용자 생성!");
});

app.delete("/users", async (req, res) => {
  const { id } = req.body;
  if (Number.isNaN(id) || !Number.isInteger(id) || Number(id) < 1) {
    return res.status(400).send({ message: "id는 1 이상의 정수여야 합니다." });
  }
  const [rows] = await db.query("delete from users where id = ?", [id]);
  if (rows.affectedRows == 0) {
    return res.status(400).send({ message: "해당 id의 회원은 존재 하지 않습니다." });
  }
  return res.status(200).send({ message: "회원이 삭제되었습니다." });
});

// GET /usages
app.get("/usages", async (req, res) => {
  const [rows] = await db.query("select * from usages");
  return res.send(rows);
});

// POST /usages
app.post("/usages", async (req, res) => {
  // startTime: YYYY-MM-DD HH:MM:SS
  // endTime: YYYY-MM-DD HH:MM:SS
  const { userId, seatId, startTime, endTime } = req.body;
  await db.query("insert into usages (user_id, seat_id, start_time, end_time) values (?,?,?,?)", [userId, seatId, startTime, endTime]);
  res.send({ message: "사용 내역이 추가 되었습니다." });
});

app.listen(3000, () => {});
