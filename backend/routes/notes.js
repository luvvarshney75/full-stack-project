const express = require("express");
const { route } = require("../app");
const Notes = require("../models/Notes");
const fetchuser = require("../middleware/fetchuser");
const { check, validationResult } = require("express-validator");
const router = express.Router();

//route 1 : get all the notes

router.get("/fetchallnotes", fetchuser, async (req, res) => {
  const notes = await Notes.find({ user: req.user.id });
  res.json(notes);
});

//api to create a note in nwhich we have dercription , tag and title
router.post(
  "/addnotes",
  fetchuser,
  [
    check("title", "name must be at least of 3 characters").isLength({
      min: 3,
    }),
    check("description", "Password must be at least 5 characters").isLength({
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

    try {
      const post = await Notes.create({
        user: req.user.id,
        title: req.body.title,
        description: req.body.description,
        tags: req.body.tags,
      });
      return res.status(201).json({
        message: "post created succesfully",
        post,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        message: "Internal Server Error",
      });
    }
  },
);

//Route 3 :updating a note
router.patch("/updatenote/:id", fetchuser, async (req, res) => {
  try {
    const { title, description, tag } = req.body;

    const newNote = {};

    if (title) {
      newNote.title = title;
    }

    if (description) {
      newNote.description = description;
    }

    if (tag) {
      newNote.tag = tag;
    }

    let note = await Notes.findById(req.params.id);

    if (!note) {
      return res.status(404).send("Note not found");
    }
     if (note.user.toString() !== req.user.id) {
                return res.status(401).send("Not Allowed");
            }
    note = await Notes.findByIdAndUpdate(
      req.params.id,
      { $set: newNote },
      { new: true },
    );

    res.json(note);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
});

//deleting a note 
router.delete("/deletenote/:id",fetchuser,async (req, res) => {
  try {
        let note = await Notes.findById(req.params.id);

    if (!note) {
      return res.status(404).send("Note not found");
    }
     if (note.user.toString() !== req.user.id) {
                return res.status(401).send("Not Allowed");
            }
            
note =await Notes.findByIdAndDelete(req.params.id)

res.send("Note deleted successfully")

  }
  catch{
     console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
  })



module.exports = router; 
