const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");
router.post("/:postId", async (req, res) => {
  try {

    const comment = await Comment.create({
      text: req.body.text,
      postId: req.params.postId
    });

    res.json(comment);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});
router.get("/:postId", async (req, res) => {
  try {

    const comments = await Comment.find({
      postId: req.params.postId
    });

    res.json(comments);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});
module.exports = router;