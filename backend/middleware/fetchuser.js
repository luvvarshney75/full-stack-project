const jwt = require("jsonwebtoken");
const JWT_SECRET = "luvly";
const fetchuser = (req, res, next) => {
  //get the

  try {

    const token =req.header('auth-token');
    if (!token) {
     return  res.status(401).send({ error: "please authenticate" });
    }
      const data = jwt.verify(token, JWT_SECRET);
      req.user = data.user;
    
  } catch (error) {
    res.status(401).json({
      message: "Internal Server Error",
    });
  }

  next();
};

module.exports = fetchuser;
