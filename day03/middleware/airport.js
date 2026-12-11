export const goToAirport = (req, res, next) => {
  console.log("공항으로 가기");
  next();
};

// 티켓팅:sisa-airport
// request에서 body - airportCode = "SISA"
export const checkTicket = (req, res, next) => {
  const { airportCode } = req.body;
  if (!airportCode || airportCode != "SISA") {
    console.log("항공코드가 없거나 SISA가 아닙니다.");
    return res.status(400).send(messages.fail.airportCode);
  }
  console.log("티켓팅 확인 및 짐 붙히기");
  next();
};

// req.body.passportId = "" [4글자이면서 0000 ~ 9999]
export const security = (req, res, next) => {
  const { passportId } = req.body;
  const isValidRegex = /^\d{4}$/.test(passportId);
  if (!passportId || !isValidRegex) {
    return res.status(400).send(messages.fail.passport);
  }
  console.log("보안검색");
  next();
};

//GATE - JA1~JA9
//GATE - US1~US9
export const goToJAGate = (req, res, next) => {
  const { gate } = req.body;
  const isValidregex = /JA[1-9]/.test(gate);
  if (!gate || !isValidregex) return res.status(400).send(messages.fail.gate.ja);
  console.log("해당 게이트 확인");
  next();
};

export const goToUSGate = (req, res, next) => {
  const { gate } = req.body;
  const isValidregex = /US[1-9]/.test(gate);
  if (!gate || !isValidregex) return res.status(400).send(messages.fail.gate.us);
  console.log("해당 게이트 확인");
  next();
};
