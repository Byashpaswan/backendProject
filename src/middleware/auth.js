const jwt = require("jsonwebtoken");

module.exports= (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = header.split(" ")[1]; // get part after "Bearer"
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return res.status(500).json({ message: "Server misconfigured: JWT_SECRET missing" });
    }

    // verify token
    const decoded = jwt.verify(token, secret);
    req.userId = decoded.id; // attach userId to request object

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};