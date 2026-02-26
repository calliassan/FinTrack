const jwt = require("jsonwebtoken");

async function UserAuthorization(req, res, next) {
  const headers = req.headers;
  const authorization = headers.authorization;
  if (!authorization) {
    return res.status(401).json({ message: "No authorization" });
  }
  const bearer = authorization.split(" ")[0];
  if (!bearer || bearer !== "Bearer") {
    return res.status(401).json({ message: "missing bearer" });
  }
  const token = authorization.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Login again" });
  } else {
    jwt.verify(token, process.env.SECRET_KEY, (error, decodedpayload) => {
      if (error) {
        res.status(401).json({ message: "Login again" });
      } else {
        console.log("decodedpayload", decodedpayload);
        req.user = decodedpayload;
        next();
      }
    });
  }
}
module.exports = { UserAuthorization };
