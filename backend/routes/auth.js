const { check, validationResult } = require("express-validator");
const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const router = express.Router();
const jwt = require("jsonwebtoken");
const JWT_SECRET = "luvly";
const fetchuser =require("../middleware/fetchuser")
//route 1
router.post(
  "/createuser",
  [
    check("name", "name must be at least of 3 characters").isLength({ min: 3 }),
    check("email", "Invalid Email").isEmail(),
    check("password", "Password must be at least 5 characters").isLength({
      min: 5,
    }),
  ],

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    let user = await User.findOne({
      email: req.body.email,
    });
    if (user) {
      return res
        .status(400)
        .json({ error: "sorry a user with same email is already registered " });
    }

    try {
      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(req.body.password, salt);
      const user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: hash,
      });

      const data = {
        user: {
          id: user.id,
        },
      };

      const token = jwt.sign(data, JWT_SECRET);
      // console.log(token)
      // res.status(201).json(user);
      res.json({ token });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        message: "Internal Server Error",
      });
    }
  },
);

//authenticate  a user log in page now "/login"
// route 2
router.post(
  "/login",
  [
    check("email", "Invalid Email").isEmail(),
    check("password", "Password must be at least 5 characters").isLength({
      min: 5,
    }),
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }
    const { email, password } = req.body;

    try { 
      let user =  await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ error: "Sorry user does not exist" });
      }
      const passwordCompare = await bcrypt.compare(password, user.password);

      if (!passwordCompare) {
        return res.status(400).json({ error: "Sorry user does not exist" });
      }
      const data = {
        user: {
          id: user.id,
        },
      };

      const token = jwt.sign(data, JWT_SECRET);
   
      res.json({ token });
    } catch (error) {

   console.log(error);

      res.status(500).json({
        message: "Internal Server Error",
      });


    }
  },
);

//route 3 get logged in user Details :using Post ""



router.post(
  "/authenticate",
fetchuser,
  async (req, res) => {



try {
  userId=req.user.id;
  const user =await User.findById(userId).select("-password")
  

  res.send(user)



} catch (error) {  
 console.log(error);

      res.status(500).json({
        message: "Internal Server Error",
      }); 
    }}
)







module.exports = router;
