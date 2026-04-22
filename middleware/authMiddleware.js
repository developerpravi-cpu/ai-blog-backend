const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  try {
    const decoded = jwt.verify(token, "secret"); // same secret as login
    req.user = decoded; // 👈 contains user id
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};