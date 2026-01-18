const express = require("express");
const router = express.Router();

/**
 * Generate adaptive audio info based on user's mood.
 * For now, this is simulated. Later can be replaced with ML/AI mood detection.
 */
router.post("/get-audio", (req, res) => {
  const { mood } = req.body;

  let audioTrack = "idle.mp3";
  let message = "Relax and enjoy!";

  if (mood === "focus") {
    audioTrack = "focus.mp3";
    message = "Time to concentrate!";
  } else if (mood === "relax") {
    audioTrack = "idle.mp3";
    message = "Take it easy, relax!";
  }

  return res.json({ audioTrack, message });
});

module.exports = router;
